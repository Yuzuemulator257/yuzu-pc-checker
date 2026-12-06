<div align="center">

<img src="extension/icons/icon128.png" alt="Yuzu PC Checker icon" width="96" height="96">

# Yuzu PC Checker & Fix Guide

**A free, lightweight browser extension that estimates whether your PC meets the archived Yuzu emulator requirements and gives quick fixes for common errors.**

[![Website](https://img.shields.io/badge/Website-yuzu--emulator.org-16a34a?style=for-the-badge)](https://yuzu-emulator.org/?utm_source=github&utm_medium=readme&utm_campaign=badge)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-orange?style=for-the-badge)](extension/manifest.json)
![No data collected](https://img.shields.io/badge/Data%20collected-none-success?style=for-the-badge)

[Website](https://yuzu-emulator.org/?utm_source=github&utm_medium=readme&utm_campaign=top) ·
[Windows Guide](https://yuzu-emulator.org/yuzu-emulator-for-windows/?utm_source=github&utm_medium=readme&utm_campaign=top) ·
[Linux Guide](https://yuzu-emulator.org/yuzu-emulator-on-linux/?utm_source=github&utm_medium=readme&utm_campaign=top) ·
[Android Guide](https://yuzu-emulator.org/yuzu-emulator-for-android/?utm_source=github&utm_medium=readme&utm_campaign=top) ·
[Report a Bug](../../issues/new?template=bug_report.yml)

</div>

---

## Overview

Yuzu PC Checker is an unofficial helper tool built by the team behind [yuzu-emulator.org](https://yuzu-emulator.org/?utm_source=github&utm_medium=readme&utm_campaign=overview). It reads standard values your browser already exposes and compares them against the archived Yuzu system requirements, so you can see at a glance whether your PC is likely to cope.

> **Note:** The original Yuzu project was discontinued in March 2024. This tool is purely informational and is **not affiliated with Nintendo or the original Yuzu developers.**

## Features

| Feature | What it does |
| --- | --- |
| **PC Check** | Estimates CPU threads, RAM, GPU, OS and graphics support, then gives a verdict (below minimum / minimum / recommended). |
| **Fix Errors** | Step-by-step fixes for the launching screen hang, games missing from the library, black screen and low FPS. |
| **Guides** | One-click links to Windows, Linux and Android setup guides on [yuzu-emulator.org](https://yuzu-emulator.org/?utm_source=github&utm_medium=readme&utm_campaign=features). |
| **Privacy first** | No permissions, no network requests, no tracking. Everything runs locally in the popup. |

## Archived requirements used for the check

| Part | Minimum | Recommended |
| --- | --- | --- |
| CPU | Intel Core i5-4430 / AMD Ryzen 3 1200 | Intel Core i5-11400 / AMD Ryzen 5 3600 |
| GPU | GTX 1050 4 GB / RX 550 4 GB | GTX 1660 6 GB / RX 5500 8 GB |
| RAM | 8 GB (12 GB with integrated graphics) | 16 GB |
| OS | Updated Windows 10 or Linux | Windows 11 or a current Linux distro |
| Graphics API | OpenGL 4.6 or Vulkan 1.1 | OpenGL 4.6 or Vulkan 1.1 or newer |

Full details: [yuzu-emulator.org](https://yuzu-emulator.org/?utm_source=github&utm_medium=readme&utm_campaign=requirements)

## Installation

### From the Chrome Web Store
Coming soon. The listing link will be added here once it is published.

### Manual install (Chrome, Edge, Brave and other Chromium browsers)

1. Download the latest `yuzu-pc-checker.zip` from the [Releases](../../releases) page, or clone this repo.
2. Extract the zip. If you cloned the repo, use the `extension` folder.
3. Open `chrome://extensions` (or `edge://extensions`) and enable **Developer mode**.
4. Click **Load unpacked** and select the folder that directly contains `manifest.json`.
5. Pin the extension and click its icon.

## How it works

The popup uses only standard browser APIs:

- `navigator.hardwareConcurrency` for logical CPU threads
- `navigator.deviceMemory` for a RAM hint (browsers cap this at 8 GB, so a dropdown lets you set your real RAM)
- The WebGL renderer string for GPU detection
- `navigator.userAgentData` / `navigator.platform` for the operating system

GPU matching is heuristic and covers common NVIDIA, AMD and Intel names. Unrecognized GPUs show **Unknown** rather than a misleading verdict. Results are estimates, not guarantees.

## Privacy

The extension requests **no permissions**, makes **no network requests**, and collects **no personal data**. See [PRIVACY.md](PRIVACY.md).

## Project structure

```
yuzu-pc-checker/
├── extension/          # The browser extension (load this folder)
│   ├── manifest.json
│   ├── popup.html
│   ├── popup.css
│   ├── popup.js
│   └── icons/
├── docs/               # Store listing text and extra docs
├── .github/            # Issue templates and release workflow
├── CHANGELOG.md
├── CONTRIBUTING.md
├── PRIVACY.md
├── SECURITY.md
└── LICENSE
```

## Contributing

Contributions are welcome, especially GPU/CPU detection improvements and new troubleshooting entries. Read [CONTRIBUTING.md](CONTRIBUTING.md) to get started.

## Roadmap

- [ ] Chrome Web Store release
- [ ] Microsoft Edge Add-ons and Firefox Add-ons releases
- [ ] Settings suggestions (Vulkan vs OpenGL) based on GPU
- [ ] Larger GPU/CPU database
- [ ] Localization

## Legal

This project is an independent, informational tool. It does not provide games, ROMs, keys or firmware, and it does not link to them. Use only game files you legally own and follow your local copyright laws. Nintendo and Yuzu are trademarks of their respective owners.

## License

Released under the [MIT License](LICENSE).

---

<div align="center">

Made for the community by **[yuzu-emulator.org](https://yuzu-emulator.org/?utm_source=github&utm_medium=readme&utm_campaign=footer)**
· Star the repo if it helped you.

</div>
