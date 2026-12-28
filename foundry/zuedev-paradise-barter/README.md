# Paradise Barter for Foundry VTT

There's no money in Paradise. This module replaces gold in the D&D 5e system with the grades from the [Barter](https://zuedev.github.io/dnd5e-player-primer/paradise/barter/) rule.

Requires Foundry VTT v14 and version 6.1.2 or newer of the D&D 5e system. It works on its own, without the Player Primer module.

## Install

1. Copy this `zuedev-paradise-barter` folder into `Data/modules` in your Foundry user data folder. Keep the folder name as it is.
2. Restart Foundry.
3. In your Paradise world, open **Manage Modules** and turn on **Paradise Barter**.

There are no settings. It's active in any world where it's turned on, so leave it off in worlds that use gold.

## Grades

| Grade     | Price                 | Magic items are at least this if they're |
| --------- | --------------------- | ---------------------------------------- |
| Common    | Under 10 gp           |                                          |
| Useful    | 10 gp to under 100 gp | Common                                   |
| Rare      | 100 gp to under 1,000 gp | Uncommon                              |
| Priceless | 1,000 gp or more      | Rare or above                            |

- Coin boxes are hidden on character, group and container sheets.
- Item sheets, inventories, tooltips and chat cards show the grade instead of the price. The GM can still see prices, by hovering over the grade.
- To choose a grade yourself, open the item as GM, turn on edit mode, and use the **Auto grade** menu next to the price.

Prices and coins are only hidden, never changed, so turning the module off restores them. Bastion orders and the Award window still use gold.

If a D&D 5e system update changes something this relies on, that part shows normal prices and a warning appears in the console.
