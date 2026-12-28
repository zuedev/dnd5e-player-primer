const ID = "zuedev-player-primer";
const TITLE = "Player Primer";
const ICON = "fa-solid fa-book-open";
const BASE_URL = "https://zuedev.github.io/dnd5e-player-primer/";

/** The page each setting opens on, relative to BASE_URL. */
const PAGES = { fantasy: "", paradise: "paradise/" };

class PlayerPrimer extends foundry.applications.api.ApplicationV2 {
  static DEFAULT_OPTIONS = {
    id: ID,
    window: { title: TITLE, icon: ICON, resizable: true },
    position: { width: 720, height: 800 },
  };

  async _renderHTML() {
    const iframe = document.createElement("iframe");
    iframe.src = BASE_URL + PAGES[game.settings.get(ID, "setting")];
    iframe.title = TITLE;
    // lets players embedded in the primer, such as Spotify, work
    iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    return iframe;
  }

  _replaceHTML(iframe, content) {
    content.replaceChildren(iframe);
  }
}

/** Open the primer, or close it if it's already open. */
function togglePrimer() {
  const existing = foundry.applications.instances.get(ID);
  if (existing) existing.close();
  else new PlayerPrimer().render({ force: true });
}

Hooks.once("init", () => {
  game.settings.register(ID, "setting", {
    name: "Primer Setting",
    hint: "Which version of the Player Primer opens for everyone in this world.",
    scope: "world",
    config: true,
    type: String,
    choices: { fantasy: "Fantasy", paradise: "Paradise" },
    default: "fantasy",
  });

  game.keybindings.register(ID, "toggle", {
    name: "Open/Close Player Primer",
    editable: [{ key: "KeyP", modifiers: ["Alt"] }],
    onDown: () => {
      togglePrimer();
      return true;
    },
  });

  const dragging = (active) => () =>
    document.body.classList.toggle(`${ID}-dragging`, active);
  window.addEventListener("pointerdown", dragging(true), true);
  window.addEventListener("pointerup", dragging(false), true);
  window.addEventListener("pointercancel", dragging(false), true);
});

Hooks.on("getSceneControlButtons", (controls) => {
  controls.tokens.tools[ID] = {
    name: ID,
    title: TITLE,
    icon: ICON,
    order: Object.keys(controls.tokens.tools).length,
    button: true,
    onChange: togglePrimer,
  };
});
