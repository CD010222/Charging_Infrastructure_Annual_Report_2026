# Global Public Electric Vehicle Charging Infrastructure Annual Report (2026)

本年度报告涵盖 54 个国家或地区的公共充电基础设施、空间可达性、可再生能源与用户体验。网站采用 VitePress，页面结构与 GitHub Pages 发布流程参考 [GlobalEVData/USCharger](https://github.com/GlobalEVData/USCharger)。

![年报首页预览](preview.png)

## 本地开发

使用 Node.js 22 或 24。在项目根目录运行以下命令，按终端显示的地址访问。

```sh
npm ci
npm run docs:dev
```

预览生产版本时，先运行 `npm run docs:build`，再运行 `npm run docs:preview`。原有的 `npm run dev`、`npm run build`、`npm run preview` 也可继续使用。

## 发布到 GitHub Pages

1. 为年报创建独立的 GitHub 仓库，例如 `GlobalEVData/Charging_Infrastructure_Annual_Report_2026`，使用 `main` 分支。
2. 在仓库的 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。如果空仓库暂时没有该选项，可以先推送源码，完成设置后再手动运行工作流。
3. 将项目源码推送到 `main`。仓库根目录应包含 `.github/workflows/deploy.yml`、`docs/`、`package.json` 和 `package-lock.json`。使用源码压缩包时先解压，保留 `.github` 和 `docs/.vitepress` 两个隐藏目录。无需提交 PPT、`node_modules`、`dist` 或压缩包。
4. 在 **Actions → Deploy VitePress site to Pages** 查看构建和发布结果。后续向 `main` 推送会自动更新，也可以选择 **Run workflow** 手动发布。

按上面的仓库名，默认站点地址为 `https://globalevdata.github.io/Charging_Infrastructure_Annual_Report_2026/`。最终以 GitHub Actions 部署任务返回的地址为准。

[发布工作流](.github/workflows/deploy.yml) 使用 Node.js 22，运行 `npm ci` 和 `npm run docs:build`，只将项目根目录下的 `dist` 发布为网站。GitHub Pages 提供的路径会传入 [VitePress 配置](docs/.vitepress/config.mjs)，仓库更名后重新运行工作流即可。可参考 [GitHub Pages 工作流说明](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。

## 本地阅读

本地构建后，在浏览器中打开 `dist/index.html`。如果使用静态网站压缩包，先完整解压，再打开其中的 `index.html`。正文、字体、四张图和放大功能均可离线使用。

## 更新页面

- 在 [resources.js](docs/.vitepress/theme/resources.js) 中维护三份报告的 ResearchGate 链接（`href`）和 DOI（`doi`）。`Code` 指向 [年报代码仓库](https://github.com/GlobalEVData/Global-EVCS-Annual-Report)。请保留 `home` 作为站点标志和项目署名的地址。
- 在 [index.md](docs/index.md) 修改正文、政策建议和图注。页首和导航位于 [Layout.vue](docs/.vitepress/theme/Layout.vue)。
- [images](docs/public/images) 中同名的 WebP 和 PNG 文件分别用于正文预览和高清查看。四张 PNG 文件按顺序对应第 6、7、8、9 页。

## 素材

- 标志取自 [USCharger 的 Global EV Data 标志](https://github.com/GlobalEVData/USCharger/blob/main/docs/src/home/assets/logo.png)。
- Inter 来自 VitePress，字体许可保存在 [Inter-OFL.txt](docs/public/Inter-OFL.txt)。
- 页首插画使用内置 ImageGen 生成，网页文件为 [landscape.webp](docs/public/images/landscape.webp)。

<details>
<summary>页首插画生成提示词</summary>

Create a beautiful extra-wide 3:1 panoramic editorial vector landscape background illustration for a public EV charging research report website. Full bleed. This is background art only, absolutely zero text, no letters, no numbers, no UI, no branding, no watermark.
Composition is crucial. The central 60 percent of the frame must be empty pale ice-blue sky fading toward white for later typesetting, even quite low in the frame. Frame that empty center with two detailed vignettes entirely at the extreme lower left and lower right edges. Keep the middle horizon very low, at 90 percent down.
On the far RIGHT, in the outermost 22 percent of the image, show a stylish modern white electric crossover car parked, front three-quarter view pointing to the left, windows and details in cool dark blue, plugged into a taller upright white and cobalt-blue public fast charging pedestal just behind the car on the far right; a neat looping navy cable visibly connects them. A small white lightning symbol on the bright blue panel. All of the car and charger comfortably visible. A few green trees and delicate pale blue distant modern city highrises behind, only on the outer right. On the far LEFT edge, show a lovely detailed cluster of blue-glass modern city skyscrapers among green trees, tiny sloping blue solar panel arrays in front and two slender graceful white wind turbines on a rolling turquoise hillside. A distant low range of misty pale sky-blue mountain silhouettes recedes away from each edge and fades to near-white towards the center, a light reflective waterfront below. Very thin wispy clouds near the outside edges. The foreground at the bottom edge is very pale, softly shaded blue-white. Bright clear morning, airy and optimistic.
Style: sophisticated clean contemporary editorial flat vector art for a scientific journal, crisp fine precise lines and layered silhouettes, exquisite small architectural details, subtle restrained gradients and dimensional shading in a limited cool palette of luminous blues, white, accents of mint and emerald greens. Not childish. No texture or noise. No people. No border. No centered objects. Ultra wide landscape 3:1 aspect ratio.

</details>
