# 脆皮捏捏 · 3D 蜡壳版

在浏览器里按破小番茄、捏开开心果脆巧、压扁桂花酿，或者捏一颗透明糖纸里的猫猫、水果、蔬菜、甜点、花草和小物件。**外皮是脆蜡壳，内里是塑性黏土**：按下会留下永久凹痕，蜡壳会裂成多边形碎片；松手不会像弹力球一样弹回来。

当前内置 **300 款**：参考项目原版 6 款 + 294 款原创 Q 版。

## 来源与授权

这个模板以 [AhoStudio/cuipi-nienie](https://github.com/AhoStudio/cuipi-nienie) 的 3D 蜡壳/黏土引擎为基础（MIT License，Copyright (c) 2026 AhoStudio）。原项目的六款 3D 玩具（袋装小番茄、开心果脆巧、红苹果切片、爆浆鸡蛋、小海豹奶糖、桂花酿）与 3D 物理、蜡壳、黏土、相机手势、声音反馈都保留。

Q 版共有 294 款：早期 18 款在 `src/toys/chibi.js`，本次新增 276 款配方在 `src/toys/chibi-library-data.js`，由 `src/toys/chibi-library.js` 的工厂生成。所有 Q 版角色都是原创设计，使用同一套共享蜡壳 + 黏土求解器；没有使用或复刻任何受版权保护的 IP 角色、标志或官方美术。只使用了原项目 MIT 许可下的代码和运行资源，没有引入它仓库中的参考图、建模源文件或 GLB 素材。第三方说明见 `THIRD_PARTY_NOTICES.md`。

Q 版采用透明扭结糖纸或透明袋包装，脸是珠眼高光 + 软腮红 + 小嘴；每款软芯都有馅料纹理和小表情，压破后会露出对应夹心。水果按果肉配色，蔬菜是奶油底 + 菜丁色点，甜点、饮品、花草、奇幻和日常物件也各有主题馅料。

## 快速开始

需要支持 WebGL 的现代浏览器。推荐在项目目录启动一个本地静态服务器，而不是直接双击 `index.html`（ES 模块、摄像头和 3D 运行时都更稳定）：

```powershell
python -m http.server 8000
```

然后打开 <http://127.0.0.1:8000/>。默认标题和 300 款样本都可以用 `config.js` 修改；不是必须运行构建命令。

- 选样本：点右上角「选一种」打开面板，用分类标签和搜索框筛选；点某个名字即可切换。
- 重置当前样本：右上角「换一颗」/「重新叠放」等按钮。
- 鼠标 / 触屏：按住捏捏，按住越久压得越深；蜡壳破开后会露出带馅料纹理的黏土软芯。松手后压痕会保留。
- 红苹果切片：底部可以切换 1–5 片；两根手指按住左右两侧往外拉，或在电脑上按住 Shift 用鼠标拖一侧。松手后每片保留拉长和压痕。
- 摄像头：点「打开摄像头」并允许访问。先握拳再张开把捏捏拿起来，拇指对准目标慢慢握紧。苹果要用两只手各自握拳再张开，然后往两边拉。运行库、wasm 和手部模型都在 `vendor/`，不需要外部网络。
- 右上角可以开关声音、显示/关闭手部骨架；手机支持时还会出现震动开关。
- 切换样本后，地址栏里的 `toy` 参数和本地收藏位置会更新，可以直接把某个款式的链接发给别人。

## 手机 / 局域网 / 发布

- **电脑和手机都能玩触屏部分**：手机和电脑连同一个 Wi-Fi，在电脑上以 `0.0.0.0` 启动本地服务：
  ```powershell
  python -m http.server 8787 --bind 0.0.0.0
  ```
  手机打开 `http://<电脑局域网 IP>:8787/`。手机浏览器需要支持 WebGL。
- 触屏：按住 / 拖动软芯；苹果切片支持双指左右拉；窄屏下顶部按钮会换行，选款面板会铺满屏幕，分类标签横向滚动。
- **摄像头手势在手机上需要 HTTPS**。HTTP 局域网只能玩触屏；部署到 GitHub Pages / Netlify 等 HTTPS 静态托管，或使用本地证书（mkcert）后，手机摄像头手势才能使用。
- 站点是纯静态的，带 `.nojekyll`，不用构建。可以拖到 Netlify Drop，或把目录内容提交到 GitHub 仓库并启用 Pages，得到长期 HTTPS 地址。示例部署可见 <https://mrt1123.github.io/crispy-squish/>。

## 300 款样本

- 原版经典 6 款：袋装小番茄、开心果脆巧、红苹果切片、爆浆鸡蛋、小海豹奶糖、桂花酿。
- 人气萌宠 62 款、动物世界 54 款、水果 50 款、蔬菜菌菇 35 款、甜点烘焙 39 款、美食饮品 24 款、花草植物 10 款、奇幻潮玩 10 款、日常万物 10 款。
- 完整样本顺序在 `config.js` 的 `order`；筛选后按 `config.js` 的顺序显示，并受 `levelCount` 限制。
- 代表样本预览（宠物、动物、水果、蔬菜、甜点、美食、花草、奇幻、日常物件）：

![300 款原创 Q 版精选](preview-v040.jpg)

按压后的蜡壳和内芯（西瓜与甜甜圈）：

![按压后的内芯](preview-v040-fill.jpg)

## 为什么这个版本不是弹力球

- **蜡壳**：每个样本的蜡壳按三角网格切成约一百块真实网格片段，裂缝是片与片的边，不是画上去的细线。碎片会沿接缝分开、倾斜、压进软芯，并带着各自那一块表面贴图。
- **黏土**：软芯使用塑性记忆的黏土求解器，按压会留下永久凹痕；松手后会保留形状，阻尼只负责收敛，不会把整颗球弹回原状。
- **不同样本**：小番茄在袋子里被压扁/压破，开心果脆巧有模具分格，鸡蛋有蜡壳和蛋黄，海豹奶糖带糖纸，桂花酿是袋中圆子，苹果切片可以层叠拉伸。Q 版样本沿用相同的蜡壳 + 黏土物理，只是增加了更多耳朵、鳍、翅膀、花纹和馅料。

## 文件结构

```text
index.html                 主页面、选款面板
config.js                  标题、启用数量和 300 个样本顺序
src/
  main.js                  启动、分类/搜索选款、重置与主循环
  feedback.js              声音与震动
  framing.js               镜头取景
  input/                   鼠标、触屏、摄像头手势
  physics/                 黏土、蜡壳、软体与材质
  toys/
    catalog.js             原版六款 + 合并 Q 版
    chibi.js               早期 18 款 Q 版
    chibi-library-data.js  本次 276 款 Q 版配方
    chibi-library.js       批量 Q 版工厂
    tomato.js / chocolate/ / apple/ / egg.js / seal.js / osmanthus/
vendor/                    Three.js、MediaPipe Tasks Vision、手部模型（各自带许可证）
previews/                  桂花酿的独立模型预览页
```

## 加样本 / 改样式

1. 单款 Q 版：在 `src/toys/chibi.js` 的 `createChibiCatalog()` 里加一条，通常用 `chibiBuildToy({...})`。
2. 批量 Q 版：在 `src/toys/chibi-library-data.js` 的相应 `qlGroup` 里加 `[key, name, spec]`；id 自动为 `${family}-${key}`，key 和 name 必须唯一。常用字段有 `palette`/`colors`、`form`、`face`、`ears`、`marks`、`top`、`fill`/`fillColors`、`finish`、`shape`、`bumps`。
3. Q 版至少要有 `name`、`label`、`shape`、`draw`、`shell`、`core`、`chip`、`crumb`；透明糖纸可用 `bag: true, twistWrap: true`，透明袋用 `bag: true`；内芯用 `coreStyle`（`chibiCores`）或 `drawCore: chibiFillingCore({...})`，不要只给一个 `core` 颜色。
4. 把新样本的 id 加入 `config.js` 的 `order`，并把 `levelCount` 调到启用数量（当前默认 300）。新分类要同步加入 `src/main.js` 的 `preferredCategoryOrder`。
5. 想改碎裂手感，看 `src/physics/wax-shell.js`、`soft-body.js`、`clay-pressure.js`；想改黏土保留凹痕的方式，看 `src/physics/clay-solver.js`。

更详细的手感、摄像头、音效、质检和批量配方扩展说明在插件的 `squish-game-dev` 技能里。

## 已验证

- 本地用无头浏览器逐一切换 300 个样本，没有控制台错误；分类面板显示 10 个分类，搜索可过滤。
- 抽查了萌宠、动物、水果、蔬菜、甜点、美食、花草、奇幻、日常物件和按压内芯；蜡壳碎裂、内芯纹理与模型切换正常。
- 真实手机性能和摄像头手势需要在真机上再做确认。

## 许可

- AhoStudio/cuipi-nienie：MIT License，Copyright (c) 2026 AhoStudio。完整许可证见 `LICENSE-AhoStudio.txt`。
- Three.js r160：MIT，见 `vendor/three-r160/LICENSE`。
- MediaPipe Tasks Vision 0.10.14 与 Hand Landmarker：Apache-2.0，见 `vendor/tasks-vision/LICENSE`、`vendor/hand-landmarker/LICENSE`。
- 本模板新增的 Q 版样本代码及插件其他部分：MIT。
