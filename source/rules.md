---
# shared page: built once for each setting in _data/settings.json
shared: true
pagination:
  data: settings
  size: 1
  alias: setting
permalink: "{{ setting.base }}/{{ page.fileSlug }}/"
---

# 📜 Rules

## Character Creation

Please follow these guidelines when creating your character:

- **Content:** All official and partnered content is allowed
- **Optional Features**
  - **Optional Class Features:** Allowed
  - **Customize Your Origin:** Allowed
- **Advancement:** Milestone
- **Hit Points:** Fixed, or rolled by the DM
- **Prerequisites**
  - **Feats:** Prerequisites required
  - **Multiclassing:** Ability score prerequisites required
- **Encumbrance:** Variant Encumbrance rules apply; coin weight is not ignored
- **Class:** No restrictions
- **Background:** No restrictions; make sure to fill out your character details, physical characteristics, personal characteristics, and backstory
- **Species:** No restrictions
- **Abilities:** Point Buy is recommended, but Standard Array or Manual (rolled by DM) are also allowed; don't forget to include Honour and Sanity scores!
- **Equipment:** Starting equipment or starting gold is allowed; starting gold is determined by the DM depending on the campaign setting and starting level.
  - Levelled characters usually start with gold calculated as `GP = 25,000 / (1 + e^(-0.5 * (L - 10)))`, where L is the starting level, rounded to the nearest 50gp.

## Homebrew Rules

### Popcorn Initiative

At the start of combat, everyone rolls initiative as normal to determine who goes first.

After a creature takes its turn, it chooses who acts next from among creatures that have not yet taken a turn this round.

Between turns, any participant may use their **Reaction** to challenge the chosen order. All challengers roll initiative against the chosen creature; the highest result acts next.

At the end of the round, the last creature to act chooses who opens the next round, including themselves. This choice counts as the first selection of the new round and may be challenged as normal.

### Critical Initiative

Getting a critical success on initiative rolls grants an additional action on your first turn and allows you to act first in the first round. Roll with advantage if you are challenged for initiative, and if you roll a critical success again, you may take another action on your first turn resulting in a total of 3 actions on your first turn.

Getting a critical failure on initiative rolls means you must act last in the first round. This cannot be challenged, and you must wait until all other creatures have acted before taking your turn. If multiple creatures roll critical failures, they act in regular initiative order after all other creatures have acted.

### Last Stand

When a character is the only conscious member of their party, they gain temporary hit points equal to their level at the start of each of their turns. These expire when another party member regains consciousness.

### A Hero's End

When a character dies, they can choose to have a hero's end. This allows them to make a final special action before they die. This action cannot be used to heal themselves or save themselves from death. It can be used to save another character, deal a final blow to an enemy, or any other heroic action they wish to take. When they take this action, they waive rolling death saving throws and die at the end of their action.

### Flashback

Once per session, a player may declare a flashback to establish that their character prepared something in advance. They briefly narrate the preparation scene, then make a relevant ability check. On a success, the preparation pays off; on a failure, it went wrong in some way the DM decides.

### Called Shots

Before making an attack roll, a creature may declare a called shot targeting a specific body part. Called shots are made at disadvantage unless the attacker has a feature that negates this. On a hit, the attack deals normal damage and the target must make a saving throw or suffer an additional effect.

The following effects apply to typical humanoids. The DM may adapt them for creatures with unusual anatomy.

| Target | Save         | DC  | Effect on Failure                                                                  |
| ------ | ------------ | --- | ---------------------------------------------------------------------------------- |
| Head   | Constitution | 15  | Stunned until the end of its next turn                                             |
| Eyes   | Constitution | 13  | Blinded until the end of its next turn                                             |
| Throat | Constitution | 13  | Cannot speak or cast spells with a verbal component until the end of its next turn |
| Arm    | Strength     | 13  | Drops one held item of the attacker's choice                                       |
| Leg    | Dexterity    | 13  | Speed is halved until the end of its next turn                                     |
| Foot   | Strength     | 13  | Knocked prone                                                                      |

### Named Weapons

A weapon that has dealt the killing blow to a significant enemy or been carried through a pivotal moment may be named by its wielder. Named weapons gain one minor property chosen from the list below. A character may only have one named weapon at a time.

- **Returning** — when thrown, the weapon returns to the wielder's hand immediately after the attack
- **Luminous** — sheds dim light in a 5-foot radius on command (no action required)
- **Ever-Clean** — never rusts, dulls, chips, or becomes dirty; always appears in perfect condition
- **Unbreakable** — cannot be broken, sundered, or destroyed by non-magical means
- **Bonded** — if lost or stolen, the wielder always knows the general direction of the weapon
- **Warm** — radiates gentle heat; the wielder cannot suffer the effects of extreme cold while holding it
- **Resonant** — hums faintly when a specific creature type (chosen when named) is within 60 feet
- **Storied** — creatures that have heard of the weapon's deeds are aware of its name and history upon seeing it

## Allowed Additional, Optional, & Variant Rules

The following optional and variant rules are allowed in this campaign. Please consult the DM for any questions regarding these rules.

- [🐉 Action Options](https://www.dndbeyond.com/sources/dmg/dungeon-masters-workshop#ActionOptions)
- [🐉 Adamantine Weapons](https://www.dndbeyond.com/sources/xgte/dungeon-masters-tools#AdamantineWeapons)
- [🐉 Alien Technology](https://www.dndbeyond.com/sources/dmg/dungeon-masters-workshop#AlienTechnology)
- [🐉 Alternatives to Epic Boons](https://www.dndbeyond.com/sources/dmg/other-rewards#_idContainer056)
- [🐉 Cleaving through Creatures](https://www.dndbeyond.com/sources/dmg/dungeon-masters-workshop#CleavingthroughCreatures)
- [🐉 Customizing Your Origin](https://www.dndbeyond.com/sources/tcoe/character-options#CustomizingYourOrigin)
- [🐉 Downtime Revisited](https://www.dndbeyond.com/sources/xgte/downtime-revisited)
- [🐉 Variant Encumbrance](https://www.dndbeyond.com/sources/phb/using-ability-scores#VariantEncumbrance)
- [🐉 Explosives](https://www.dndbeyond.com/sources/dmg/dungeon-masters-workshop#Explosives)
- [🐉 Fear and Horror](https://www.dndbeyond.com/sources/dmg/dungeon-masters-workshop#FearandHorror)
- [🐉 Firearms](https://www.dndbeyond.com/sources/dmg/dungeon-masters-workshop#Firearms)
- [🐉 Hitting Cover](https://www.dndbeyond.com/sources/dmg/dungeon-masters-workshop#HittingCover)
- [🐉 Injuries](https://www.dndbeyond.com/sources/dmg/dungeon-masters-workshop#Injuries)
- [🐉 Loyalty](https://www.dndbeyond.com/sources/dmg/creating-nonplayer-characters#OptionalRuleLoyalty)
- [🐉 Milestones](https://www.dndbeyond.com/sources/dmg/running-the-game#Milestones)
- [🐉 Mixing Potions](https://www.dndbeyond.com/sources/dmg/treasure#_idContainer012)
- [🐉 Morale](https://www.dndbeyond.com/sources/dmg/dungeon-masters-workshop#Morale)
- [🐉 New Ability Scores: Honor and Sanity](https://www.dndbeyond.com/sources/dmg/dungeon-masters-workshop#NewAbilityScoresHonorandSanity)
- [🐉 Optional Class Features](https://5e.tools/variantrules.html#optional%20class%20features_tce)
- [🐉 Planar Effects](https://5e.tools/variantrules.html#planar%20effects_dmg)
- [🐉 Renown](https://www.dndbeyond.com/sources/dmg/a-world-of-your-own#Renown)
- [🐉 Scroll Mishaps](https://www.dndbeyond.com/magic-items/spell-scroll#ScrollMishap)
- [🐉 Simultaneous Effects](https://www.dndbeyond.com/sources/xgte/dungeon-masters-tools#SimultaneousEffects)
- [🐉 Skills with Different Abilities](https://www.dndbeyond.com/sources/phb/using-ability-scores#VariantSkillswithDifferentAbilities)
- [🐉 Sleep](https://www.dndbeyond.com/sources/xgte/dungeon-masters-tools#Sleep)
- [🐉 Spell Points](https://www.dndbeyond.com/sources/dmg/dungeon-masters-workshop#VariantSpellPoints)
- [🐉 Spellcasting](https://www.dndbeyond.com/sources/xgte/dungeon-masters-tools#Spellcasting)
- [🐉 Tool Proficiencies](https://www.dndbeyond.com/sources/xgte/dungeon-masters-tools#ToolProficiencies)
- [🐉 Tying Knots](https://www.dndbeyond.com/sources/xgte/dungeon-masters-tools#TyingKnots)
