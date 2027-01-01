![RIDGELINE — 适用于 Prosperous Universe 的 APEX 浏览器扩展](docs/images/ridgeline.png)

[English](README.md) · [Русский](README.ru.md) · **简体中文**

**RIDGELINE** 是一款适用于桌面浏览器的非官方 [Prosperous Universe](https://apex.prosperousuniverse.com/) 扩展。高对比度的面板、利落的几何造型和鲜明的强调色，灵感来自《明日方舟》（Arknights）的界面设计。插图和图标均为 RIDGELINE 原创。

你可以在三种 APEX 主题之间切换，无需重新排列窗口。交易时使用深色面板，管理生产时切换到浅色界面，还可以在本地保存最多四套自定义方案。

[![从 Chrome 应用商店安装 RIDGELINE](docs/images/chrome-web-store.png)][chrome-store] [![从 Firefox 附加组件商店安装 RIDGELINE](docs/images/firefox-addons.png)][firefox-addons]

[chrome-store]: https://chromewebstore.google.com/detail/ifcgmfgemggnecplcndnmngkmcpbnbjg
[firefox-addons]: https://addons.mozilla.org/zh-CN/firefox/addon/ridgeline-apex-theme/

**[下载用于手动安装的 ZIP 文件](https://github.com/ShikiDayo/ridgeline/releases/latest)** · Firefox 140+ · Chrome / Edge / Chromium 120+

![同一张价格卡片分别采用 Ridgeline、战术和工业风格](docs/images/panels.png)

*同一张价格卡片的三种风格：深石墨灰、冷白和暖色纸张。图中价格仅为示例。*

## 安装

**Chrome：**[从 Chrome 应用商店安装 RIDGELINE][chrome-store]，然后刷新 APEX 标签页。无需开启开发者模式。

**Firefox：**[从 Firefox 附加组件商店安装 RIDGELINE][firefox-addons]。如果浏览器提示需要访问 APEX 网站，请允许访问，然后刷新游戏标签页。

如需手动安装，请在最新版本的 **Assets** 中选择与你的浏览器对应的 ZIP 文件，不要下载 **Source code** 源码压缩包。

### Firefox（从 ZIP 文件临时安装）

1. 下载 `RIDGELINE-Firefox.zip`，无需解压。
2. 打开 `about:debugging#/runtime/this-firefox`，点击 **临时载入附加组件…**，选择下载的 ZIP 文件。
3. 如果 Firefox 提示需要访问 APEX 网站，请允许访问。刷新游戏标签页。

**从 GitHub 下载的 ZIP 文件未经签名。** 重启 Firefox 后，临时附加组件会被移除。如需再次从 ZIP 文件安装，请重复步骤 2–3。

### Chrome、Edge 和 Chromium（手动安装）

1. 将 `RIDGELINE-Chromium.zip` 解压到一个可以长期保留的文件夹中。
2. 打开 `chrome://extensions` 或 `edge://extensions`，开启 **开发者模式**。
3. 点击 **加载已解压的扩展程序**，选择包含 `manifest.json` 的文件夹，然后刷新游戏标签页。安装后请勿移动或删除该文件夹。

## 自定义工作区

从浏览器的扩展菜单打开 RIDGELINE。设置会立即生效。关闭 **APEX 主题** 即可恢复原版界面，同时保留现有设置。

| 选项卡 | 功能 |
| --- | --- |
| **风格** | 选择 Ridgeline、战术或工业风格并设置强调色。可单独为 `CXPC` 启用浅色 K 线图，不受面板风格影响。 |
| **图层** | 分别调整背景图和网格，也可根据生产、仓储、舰队或交易所等窗口类型自动匹配背景图。 |
| **地图** | 更换 3D 地图背景，添加战术标线，或在 `MU` 和 `MS` 中使用轮廓图标。 |
| **提醒** | 在已打开的窗口中高亮显示闲置工位、消耗品不足和仓储空间不足。各项提醒可以单独开关。 |
| **方案** | 输入名称并点击 **保存**，点击已保存的方案名称即可切换。**重置** 不会删除方案或更改语言。 |

点击地球图标旁的语言菜单，可选择简体中文、英语或俄语。**自动** 模式会跟随浏览器的界面语言；若该语言暂不受支持，则使用英语。此设置只改变扩展菜单的语言，不影响游戏语言。

![RIDGELINE 的英语、简体中文和俄语设置界面](docs/images/settings.png)

### 可选功能

- 更换 **物资图标** 需要安装 [Refined PrUn](https://github.com/refined-prun/refined-prun)。每种风格都可以单独选择基础版（70 种物资）或完整版（370 种物资）。主题本身不依赖 Refined PrUn。
- **消耗品库存**：在 `WF` 和 `XIT BURN` 中，库存仅够 3 天或更少时发出警告，仅够 1 天或更少时告急。**仓储占用率**：在 `INV` 和 `SHPI` 中，重量或体积达到上限的 90% 时发出警告，满载时告急。
- **地图滤镜** 可能会降低帧率。实验性的青蓝色三角标记滤镜也可能改变其他灰色元素的颜色。若要恢复原来的画面，请选择 APEX 背景并关闭 **MS 青蓝色三角标记**。

## 隐私与权限

RIDGELINE 仅在 `https://apex.prosperousuniverse.com/*` 上运行。扩展读取已打开窗口中显示的数值来提供状态提醒，并使用 `storage.local` 在本地保存设置和方案。扩展不发送游戏指令，不发起网络请求，也不收集使用统计数据。方案不会跨浏览器同步。

## 从源码构建

需要 Node.js 18+ 和 Python 3.9+，无需安装第三方依赖。在仓库根目录运行：

```sh
node tools/settings.test.mjs
python3 tools/package.py
```

测试会检查设置、方案和翻译。构建脚本会验证资源文件，并在仓库根目录生成适用于两类浏览器的 ZIP 文件。

## 许可证

RIDGELINE 的代码、文档和原创美术素材采用 [MIT 许可证](LICENSE) 授权，© 2026 ShikiDayo。此许可证不涵盖第三方商标或截图中的游戏内容。

## 界面截图

<details>
<summary><strong>Ridgeline</strong> · 深色面板搭配冰蓝色</summary>

![Ridgeline 深色面板中的 Montem 行星、铁矿石、冶炼厂配方和铁价走势图](docs/images/apex-ridgeline.png)

</details>

<details>
<summary><strong>战术风格</strong> · 浅色面板与浅色图表</summary>

![战术风格下的相同布局：Montem 行星、铁矿石、冶炼厂和浅色 K 线图](docs/images/apex-tactical.png)

</details>

<details>
<summary><strong>工业风格</strong> · 暖色纸张面板与深色图表</summary>

![工业风格的暖色面板中显示 Montem 行星、铁矿石和冶炼厂配方，右下方是深色铁价 K 线图](docs/images/apex-industrial.png)

</details>
