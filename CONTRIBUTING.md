# Contributing

Thanks for helping improve Yuzu PC Checker!

## Quick start
1. Fork and clone the repository.
2. Open `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and select the `extension` folder.
3. Edit files in `extension/`, then click the reload icon on the extension card to test.

## Good first contributions
- Add GPU models or families to `gpuTier()` in `extension/popup.js`
- Add or improve troubleshooting entries in `extension/popup.html`
- Fix typos or improve wording
- Suggest localization

## Guidelines
- Keep the extension permission-free and offline. No analytics, no remote code.
- Keep claims accurate. Hardware detection is an estimate.
- Do not add links to or instructions for obtaining games, ROMs, prod.keys or firmware.
- Run `node --check extension/popup.js` before opening a pull request.
- Use clear commit messages, for example `feat: add RTX 40 series detection`.

## Pull requests
Describe what changed and why, and include a screenshot of the popup if the UI changed.
