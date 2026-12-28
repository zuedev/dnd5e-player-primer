# zuedev's Player Primer for Foundry VTT

Opens the live [Player Primer](https://zuedev.github.io/dnd5e-player-primer/) in a window inside Foundry, so players can check the rules without leaving the game.

Requires Foundry VTT v13 or newer, and an internet connection.

## Install

1. Copy this `zuedev-player-primer` folder into `Data/modules` in your Foundry user data folder. Keep the folder name as it is.
2. Restart Foundry.
3. In your world, open **Manage Modules** and turn on **zuedev's Player Primer**.

## Use

Click the book icon in the Token controls, or press **Alt+P**, to open or close the primer. Each player can change the key under **Configure Controls**.

## Settings

| Setting        | Who can change it | What it does                                                                       |
| -------------- | ----------------- | ---------------------------------------------------------------------------------- |
| Primer Setting | GM                | Chooses whether the primer opens on Fantasy (default) or Paradise for everyone in the world |

Changes apply the next time the primer is opened. Players can still switch setting from the bar at the top of the primer.

## Development

The window loads the published site, so changes to the primer appear once they're deployed, with no module update needed.

To use a different site, change `BASE_URL` in `module.js`. To add a setting, add it to both `PAGES` and the `choices` list in the same file.
