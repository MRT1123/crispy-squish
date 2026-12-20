# 脆皮捏捏 · 3D 蜡壳版

在浏览器里按破小番茄、捏开开心果脆巧、压扁桂花酿，或者捏一颗透明糖纸里的草莓麻薯兔。**外皮是脆蜡壳，内里是塑性黏土**：按下会留下永久凹痕，蜡壳会裂成多边形碎片；松手不会像弹力球一样弹回来。

## 来源与授权

这个模板以 [AhoStudio/cuipi-nienie](https://github.com/AhoStudio/cuipi-nienie) 的 3D 蜡壳/黏土引擎为基础（MIT License，Copyright (c) 2026 AhoStudio）。原项目的六款 3D 玩具（袋装小番茄、开心果脆巧、红苹果切片、爆浆鸡蛋、小海豹奶糖、桂花酿）与 3D 物理、蜡壳、黏土、相机手势、声音反馈都保留；另外 **18 款 Q 版样本**使用同一套共享求解器，在 `src/toys/chibi.js` 中用原创造型和贴图扩展。

只使用了原项目 MIT 许可下的代码和运行资源；没有引入它仓库中的参考图、建模源文件或 GLB 素材。第三方说明见 `THIRD_PARTY_NOTICES.md`。

Q 版 18 款现在统一用透明扭结糖纸或透明袋包装，脸是珠眼高光 + 软腮红 + 小嘴，不是贴纸式白块；每款的软芯还有一张馅料纹理和小表情，压破后会露出草莓奶油、红豆、黑芝麻、抹茶、奶酪等对应夹心。

## 快速开始

需要支持 WebGL 的现代浏览器。推荐在项目目录启动一个本地静态服务器，而不是直接双击 `index.html`（ES 模块、摄像头和 3D 运行时都更稳定）：

```powershell
python -m http.server 8000
```

然后打开 <http://127.0.0.1:8000/>。默认标题和 24 款样本都可以用 `config.js` 修改；不是必须运行构建命令。

- 换样本：右上角的款式下拉框。
- 重置当前样本：右上角「换一颗」/「重新叠放」等按钮。
- 鼠标 / 触屏：按住捏捏，按住越久压得越深；蜡壳破开后会露出带馅料纹理的黏土软芯。松手后压痕会保留。
- 红苹果切片：底部可以切换 1–5 片；两根手指按住左右两侧往外拉，或在电脑上按住 Shift 用鼠标拖一侧。松手后每片保留拉长和压痕。
- 摄像头：点「打开摄像头」并允许访问。先握拳再张开把捏捏拿起来，拇指对准目标慢慢握紧。苹果要用两只手各自握拳再张开，然后往两边拉。运行库、wasm 和手部模型都在 `vendor/`，不需要外部网络。
- 右上角可以开关声音、显示/关闭手部骨架；手机支持时还会出现震动开关。

## 手机 / 局域网

- **电脑和手机都能玩触屏部分**：手机和电脑连同一个 Wi-Fi，在电脑上以 `0.0.0.0` 启动本地服务：
  ```powershell
  python -m http.server 8787 --bind 0.0.0.0
  ```
  手机打开 `http://<电脑局域网 IP>:8787/`。手机浏览器需要支持 WebGL。
- 触屏：按住 / 拖动软芯；红苹果切片支持双指左右拉；窄屏下顶部按钮和 24 款下拉会换行。
- **摄像头手势在手机上需要 HTTPS**。HTTP 局域网只能用触屏；部署到 GitHub Pages / Netlify 等 HTTPS 静态托管，或使用本地证书（mkcert）后，手机摄像头手势才能使用。

## 发布给朋友（长期 HTTPS）

站点是纯静态的，带 `.nojekyll`，不用构建：

- **Netlify Drop**：登录 <https://app.netlify.com/drop>，把本目录或打包后的 zip 拖进 Drop 区，几秒后得到 `https://xxx.netlify.app`；确认站点可见性为公开。
- **GitHub Pages**：新建公开仓库，把本目录内容提交到 `main`；仓库 Settings → Pages → Deploy from branch → `main` / `(root)`，等一两分钟得到 `https://<用户名>.github.io/<仓库名>/`。
- 两种方式都提供 HTTPS，手机摄像头可直接使用。公网页面发布后不要放私人内容。

## 24 款样本

**原版 3D 六款（引擎与模型来自参考项目）**

袋装小番茄、开心果脆巧、红苹果切片、爆浆鸡蛋、小海豹奶糖、桂花酿。

**Q 版 18 款（同一套软体、蜡壳和黏土求解器）**

水豚黄油曲奇、垂耳兔草莓麻薯、柴犬铜锣烧、熊猫黑芝麻团、草莓大福、企鹅巧克力、蜜桃果冻、小猫焦糖布丁、芒果糯米饭团、仓鼠奶酪球、牛油果、小鸭蛋黄酥、焦糖布丁、小狐狸焦糖曲奇、马卡龙、小青蛙抹茶麻薯、可颂、小鲸鱼蓝莓果冻。

样本顺序、显示数量和标题在 `config.js`；Q 版样本的造型与贴图在 `src/toys/chibi.js`；原版样本的实现分布在 `src/toys/` 及其子目录。

![Q 版 18 款](preview-chibi.jpg)

Q 版透明糖纸 / 袋包装和内芯馅料纹理：

![Q 版内芯馅料纹理](preview-chibi-cores.jpg)

## 为什么这个版本不是弹力球

- **蜡壳**：每个样本的蜡壳按三角网格切成约一百块真实网格片段，裂缝是片与片的边，不是画上去的细线。碎片会沿接缝分开、倾斜、压进软芯，并带着各自那一块表面贴图。
- **黏土**：软芯使用塑性记忆的黏土求解器，按压会留下永久凹痕；松手后会保留形状，阻尼只负责收敛，不会把整颗球弹回原状。
- **不同样本**：小番茄在袋子里被压扁/压破，开心果脆巧有模具分格，鸡蛋有蜡壳和蛋黄，海豹奶糖带糖纸，桂花酿是袋中圆子，苹果切片可以层叠拉伸。Q 版样本沿用相同的蜡壳 + 黏土物理。

## 文件结构

```text
index.html                 主页面
config.js                  标题、启用数量和样本顺序
src/
  main.js                  启动、选款、重置与主循环
  feedback.js              声音与震动
  framing.js               镜头取景
  input/                   鼠标、触屏、摄像头手势
  physics/                 黏土、蜡壳、软体与材质
  toys/                    六款原版 + chibi.js 的 Q 版扩展
vendor/                    Three.js、MediaPipe Tasks Vision、手部模型（各自带许可证）
previews/                  桂花酿的独立模型预览页
```

## 加样本 / 改样式

1. 在 `src/toys/catalog.js` 里登记一个新的 toy 对象，或在 `src/toys/chibi.js` 的 `createChibiCatalog()` 里加一条。
2. Q 版样本至少提供 `name`、`label`、`shape`、`draw`、`shell`、`core`、`chip`、`crumb`；`shape` 是对单位球顶点的映射函数，`draw` 在蜡壳贴图上画画。透明糖纸可用 `bag: true, twistWrap: true`，透明袋标签用 `bag: true`；内芯用 `coreStyle`（`chibiCores`）或 `drawCore: chibiFillingCore({...})`，不要只给一个 `core` 颜色。
3. 把新样本的 id 加入 `config.js` 的 `order`，并把 `levelCount` 调到启用数量。24 是当前模板的默认值。
4. 想改碎裂手感，看 `src/physics/wax-shell.js`、`soft-body.js`、`clay-pressure.js`；想改黏土保留凹痕的方式，看 `src/physics/clay-solver.js`。

更详细的手感、摄像头、音效和验收说明在插件的 `squish-game-dev` 技能里。

## 许可

- AhoStudio/cuipi-nienie：MIT License，Copyright (c) 2026 AhoStudio。完整许可证见 `LICENSE-AhoStudio.txt`。
- Three.js r160：MIT，见 `vendor/three-r160/LICENSE`。
- MediaPipe Tasks Vision 0.10.14 与 Hand Landmarker：Apache-2.0，见 `vendor/tasks-vision/LICENSE`、`vendor/hand-landmarker/LICENSE`。
- 本模板新增的 Q 版样本代码及插件其他部分：MIT。
