/**
 * Paradise has no currency. This shows a barter grade in place of an item's price in the D&D 5e system.
 * It only changes what's displayed: the real prices stay on the items.
 */

const ID = "zuedev-player-primer";
const TEMPLATE = `modules/${ID}/templates/grade.hbs`;

const GRADES = ["Common", "Useful", "Rare", "Priceless"];

/** The lowest price in gp of each grade. */
const GRADE_PRICES = [0, 10, 100, 1000];

/** The lowest grade a magic item can have, as many have no price. */
const RARITY_GRADES = {
  common: "Useful",
  uncommon: "Rare",
  rare: "Priceless",
  veryRare: "Priceless",
  legendary: "Priceless",
  artifact: "Priceless",
};

/** An item's price in gp, or 0 if it doesn't have one. */
function getPrice(item) {
  const price = item?.system?.price;
  return Number(price?.valueInGP ?? price?.value) || 0;
}

/** An item's grade: the DM's choice if there is one, otherwise worked out from its price and rarity. */
export function getGrade(item) {
  const chosen = item?.flags?.[ID]?.grade;
  if (GRADES.includes(chosen)) return chosen;

  const price = getPrice(item);
  const byPrice = price > 0 ? GRADE_PRICES.findLastIndex((p) => price >= p) : -1;
  const byRarity = GRADES.indexOf(RARITY_GRADES[item?.system?.rarity]);
  return GRADES[Math.max(byPrice, byRarity)] ?? "";
}

/** The real price as text, for the DM only. */
function getPriceLabel(item) {
  const price = getPrice(item);
  return game.user.isGM && price ? `${price} gp` : "";
}

/** Run one change, so that if a system update breaks it the others still work. */
function attempt(name, change) {
  try {
    change();
  } catch (error) {
    console.warn(`${ID} | Couldn't change ${name}, so it will show normal prices.`, error);
  }
}

/** Call during init. */
export function enableBarter() {
  if (game.system.id !== "dnd5e") return;

  attempt("the inventory", () => {
    const column = dnd5e.applications.components.InventoryElement.COLUMNS.price;
    Handlebars.registerHelper("zuedevGrade", getGrade);
    Handlebars.registerHelper("zuedevPrice", getPriceLabel);
    foundry.applications.handlebars.loadTemplates([TEMPLATE]).then(
      () => Object.assign(column, { label: "Grade", template: TEMPLATE }),
      (error) => console.warn(`${ID} | Couldn't load the grade column.`, error)
    );
  });

  attempt("item tooltips", () => {
    const proto = dnd5e.dataModels.abstract.ItemDataModel.prototype;
    const original = proto.getTooltipData;
    proto.getTooltipData = async function (...args) {
      const context = await original.apply(this, args);
      // the system leaves the price out when a player hasn't identified the item
      if (context.price) {
        const grade = getGrade(this.parent);
        if (grade) context.subtitle = [context.subtitle, grade].filter(Boolean).join(" • ");
        if (!game.user.isGM) context.price = null;
      }
      return context;
    };
  });

  for (const type of ["LootData", "ConsumableData"])
    attempt(`${type} chat cards`, () => {
      const proto = dnd5e.dataModels.item[type].prototype;
      const { get } = Object.getOwnPropertyDescriptor(proto, "chatProperties");
      Object.defineProperty(proto, "chatProperties", {
        configurable: true,
        get() {
          return get
            .call(this)
            .map((p) => (p.type === "price" ? { type: "text", text: getGrade(this.parent) } : p))
            .filter((p) => p.type !== "text" || p.text);
        },
      });
    });

  Hooks.on("renderItemSheet5e", (sheet, element) => {
    const price = element.querySelector(".sheet-header .common-fields .price");
    if (!price || price.dataset.barter) return;
    price.dataset.barter = "true";

    // edit mode: the DM gets the real price and a way to override the grade
    if (price.querySelector("input")) {
      if (game.user.isGM) price.after(createGradeSelect(sheet.item));
      else price.hidden = true;
      return;
    }

    const grade = document.createElement("span");
    grade.className = "value";
    grade.textContent = getGrade(sheet.item) || "—";
    const label = getPriceLabel(sheet.item);
    if (label) grade.dataset.tooltip = label;
    price.replaceChildren(grade);
  });

  // coin boxes are hidden in module.css
  Hooks.once("ready", () => {
    document.body.classList.add(`${ID}-barter`);
    document.body.classList.toggle(`${ID}-player`, !game.user.isGM);
  });
}

/** Saved with the rest of the item sheet, as its name is the path to the flag. */
function createGradeSelect(item) {
  const select = document.createElement("select");
  select.name = `flags.${ID}.grade`;
  select.className = `${ID}-grade`;
  select.dataset.tooltip = "Barter Grade";
  select.add(new Option("Auto grade", ""));
  for (const grade of GRADES) select.add(new Option(grade, grade));
  select.value = item.flags?.[ID]?.grade ?? "";
  return select;
}
