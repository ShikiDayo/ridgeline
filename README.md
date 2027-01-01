![RIDGELINE — APEX browser extension for Prosperous Universe](docs/images/ridgeline.png)

**English** · [Русский](README.ru.md) · [简体中文](README.zh-CN.md)

**RIDGELINE** is an unofficial desktop browser extension for [Prosperous Universe](https://apex.prosperousuniverse.com/). Its high-contrast panels, angular shapes and bold accents are inspired by the interface of *Arknights*. The illustrations and icons were created specifically for RIDGELINE.

Switch between three APEX themes without rearranging your buffers. Use dark panels for trading, a light workspace for production, or save your own combinations in four local profiles.

[![Install RIDGELINE from the Chrome Web Store](docs/images/chrome-web-store.png)][chrome-store] [![Install RIDGELINE from Firefox Add-ons](docs/images/firefox-addons.png)][firefox-addons]

[chrome-store]: https://chromewebstore.google.com/detail/ifcgmfgemggnecplcndnmngkmcpbnbjg
[firefox-addons]: https://addons.mozilla.org/en-US/firefox/addon/ridgeline-apex-theme/

**[Download ZIPs for manual installation](https://github.com/ShikiDayo/ridgeline/releases/latest)** · Firefox 140+ · Chrome / Edge / Chromium 120+

![The same sample price panel in Ridgeline, Tactical and Industrial](docs/images/panels.png)

*One price panel, three styles: dark graphite, cool white and warm paper. The prices are sample data.*

## Installation

**Chrome:** [Install RIDGELINE from the Chrome Web Store][chrome-store], then reload your APEX tab. No developer mode is needed.

**Firefox:** [Install RIDGELINE from Firefox Add-ons][firefox-addons]. Allow access to APEX if prompted, then reload your game tab.

For manual installation, choose the ZIP for your browser under **Assets** in the latest release, not GitHub’s **Source code** archive.

### Firefox (temporary installation from ZIP)

1. Download `RIDGELINE-Firefox.zip` and leave it zipped.
2. Open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on…** and select the ZIP.
3. If prompted, allow access to the APEX site. Reload your game tab.

**The ZIP from GitHub is unsigned.** Firefox removes temporary add-ons when it restarts. To use the ZIP again, repeat steps 2–3.

### Chrome, Edge and Chromium (manual installation)

1. Extract `RIDGELINE-Chromium.zip` into a folder you can keep.
2. Open `chrome://extensions` or `edge://extensions` and enable **Developer mode**.
3. Click **Load unpacked**, select the folder containing `manifest.json` and reload your game tab. Keep the folder in place.

## Set up your workspace

Open RIDGELINE from the browser’s extensions menu. Changes apply immediately. Turn off **APEX theme** to return to the original interface without losing your settings.

| Tab | What you can do |
| --- | --- |
| **Style** | Pick Ridgeline, Tactical or Industrial and an accent color. Use a light candlestick chart in `CXPC` independently of the panel style. |
| **Layers** | Adjust the artwork and grid separately, or match the artwork to each buffer’s purpose: production, inventory, fleet or market. |
| **Maps** | Change the 3D background, add a tactical overlay or use outlined markers on `MU` and `MS`. |
| **Alerts** | Highlight idle production slots, low supplies and nearly full stores in open buffers. Each indicator is optional. |
| **Profiles** | Enter a name and click **Save**. Click a saved name to switch profiles. **Reset** keeps your profiles and language. |

The globe menu switches between English, Russian and Simplified Chinese. **Auto** follows the browser language and falls back to English. It changes the extension menu, not the game language.

![RIDGELINE settings in English, Simplified Chinese and Russian](docs/images/settings.png)

### Optional features

- **Material icons** require [Refined PrUn](https://github.com/refined-prun/refined-prun). Choose Basic (70 materials) or Full (370) for each style. The main themes work without it.
- **Supply alerts** in `WF` and `XIT BURN` warn at 3 days or less and turn critical at 1 day or less. **Storage alerts** in `INV` and `SHPI` warn at 90% of mass or volume capacity and turn critical at 100%.
- **Map filters** can reduce frame rate. The experimental cyan triangle filter may also tint other gray elements. To restore the original rendering, select the APEX background and turn off **Cyan triangles on MS**.

## Privacy and permissions

RIDGELINE runs only on `https://apex.prosperousuniverse.com/*`. It reads values displayed in open buffers for the indicators and uses `storage.local` for settings and profiles. It sends no game commands, makes no network requests and collects no analytics. Profiles do not sync across browsers.

## Build from source

Run these commands from the repository root with Node.js 18+ and Python 3.9+. No third-party packages are required.

```sh
node tools/settings.test.mjs
python3 tools/package.py
```

The test checks settings, profiles and translations. The build validates the assets and writes both browser ZIPs to the repository root.

## License

RIDGELINE’s code, documentation and original artwork are licensed under the [MIT License](LICENSE) © 2026 ShikiDayo. This license does not cover third-party trademarks or game content shown in screenshots.

## Screenshots

<details>
<summary><strong>Ridgeline</strong> · Dark panels with the Ice accent</summary>

![Montem, iron ore, smelter recipes and the iron price chart in dark Ridgeline panels](docs/images/apex-ridgeline.png)

</details>

<details>
<summary><strong>Tactical</strong> · Light panels and a light chart</summary>

![The same workspace in Tactical with Montem, iron ore, the smelter and a light candlestick chart](docs/images/apex-tactical.png)

</details>

<details>
<summary><strong>Industrial</strong> · Warm paper panels and a dark chart</summary>

![Montem, iron ore and smelter recipes on warm Industrial panels with a dark iron price chart](docs/images/apex-industrial.png)

</details>
