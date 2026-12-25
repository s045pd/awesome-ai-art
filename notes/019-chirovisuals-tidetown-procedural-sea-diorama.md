# Tidetown：Townscaper 式低多边形海上微缩城市 × 图形化纯色背景圆 × 21 种程序化建筑风格

> ✅ **状态：已完成（含动态复核）**。本档案基于视频封面帧、8 张原尺寸抽帧（1s / 5s / 12s / 15s / 16s / 18s / 24s / 27s）、1fps 逐秒拼图，以及对源片的逐段观看写成。

## 1. 基本信息

| 项目 | 内容 |
|---|---|
| 风格名称 | Townscaper 式低多边形海上微缩城市 × 图形化纯色背景圆 × 21 种程序化建筑风格（Townscaper-like Low-Poly Sea Diorama × Graphic Flat Backdrop Circle × 21 Procedural Architecture Styles） |
| 来源链接 | https://x.com/chirovisuals/status/2136167495530840419 |
| 帖子作者 | Chiro Visuals（@chirovisuals） |
| 发帖时间 | 2026-12-25 03:29（UTC+9） |
| 帖子全文 | 「Pick any capital on Earth and watch it build itself on the sea.」换行「Tidetown is a little city toy I made with Opus 5.6. Click to drop a house, hold to grow a tower.」换行「21 architecture styles, all built by code in three.js.」 + 视频 |
| 站长转发 | https://x.com/i/status/2136286819050516885 |
| 媒介类型 | 横版视频（1280×720，16:9，34.45 秒，60fps，H.264，含 AAC 音轨） |
| 互动（2026-12-24 快照） | 8,279 浏览、195 赞、166 收藏、18 转发、17 回复、1 引用 |
| 收录日期 | 2026-12-24 |
| 收录依据 | 站长在 X 上转发并要求收录拆解；作品为 Three.js 纯代码生成的 3D 海上城市玩具，代码可复刻 |

### 本地素材
- ./assets/019-chirovisuals-tidetown-1280x720.mp4 — 视频原片（34.45s，60fps，含音轨）
- ./assets/019-chirovisuals-tidetown-preview.jpg — 视频封面帧
- ./assets/019-chirovisuals-tidetown-frame-1s.png — 抽帧 1s：六边形地块拼成的 3D 地球选城界面，低多边形云朵、红色图钉、Paris / Brazil 等地标模型
- ./assets/019-chirovisuals-tidetown-frame-5s.png — 抽帧 5s：Venice 开局，芥末黄背景 + 大圆「太阳」，小岛上几栋房子、石桥与贡多拉，教程卡「Hold to grow a tower」
- ./assets/019-chirovisuals-tidetown-frame-12s.png — 抽帧 12s：Venice「Open sea」模式，城市漂在一整片开阔海面上，浅滩与深海分层，教程卡「New city, every click」
- ./assets/019-chirovisuals-tidetown-frame-15s.png — 抽帧 15s：Santorini 展示镜头，珊瑚红背景 + 浅珊瑚圆，白色房屋与蓝色圆顶
- ./assets/019-chirovisuals-tidetown-frame-16s.png — 抽帧 16s：Cusco 展示镜头，深紫背景 + 浅紫圆，灰石墙与土黄屋顶
- ./assets/019-chirovisuals-tidetown-frame-18s.png — 抽帧 18s：城市切换转场，珊瑚橙背景被巨大的芥末黄圆铺满
- ./assets/019-chirovisuals-tidetown-frame-24s.png — 抽帧 24s：Tokyo 密集现代楼群，珊瑚色背景 + 橙色圆，右侧调色板，教程卡「Recolour everything」
- ./assets/019-chirovisuals-tidetown-frame-27s.png — 抽帧 27s：Tokyo 夜景「Lights on」，深紫背景 + 粉紫圆，窗户暖光亮起
- ./assets/019-chirovisuals-tidetown-contact-1fps.jpg — 1fps 逐秒缩略图拼版（7×5）

## 2. 视觉特征拆解（静态画面）

### 2.1 整体风格定性
- **题材**：一个「在海上建城」的小玩具。玩家在六边形地球上任选一座城市，然后在海面上点击放下房子、长按长成高塔；帖子说明共有 **21 种建筑风格，全部由 Three.js 代码生成**。
- **风格归类**：**Townscaper 式低多边形微缩海岛模型（diorama）**。建筑是圆润、略带不规则感的低多边形体块，**没有描边**（不是赛璐璐描边风），材质为柔和的哑光 PBR，只有水面有反光；体块之间靠明显的环境光遮蔽（AO）分开。
- **情绪**：治愈、玩具感、微缩模型感；每个城市像摆在彩色摄影棚背景前的一座小沙盘。

### 2.2 构图：漂浮的海岛沙盘 + 图形化背景
- 城市建在一块**不规则的海岛平台**上：平台顶面是半透明的青绿色浅水，边缘有一圈**厚实的浅色泡沫边**，平台侧面是沙色 / 土色的「地层」切面，像一块被切下来的海岛模型。
- 背景**不是 3D 天空盒**，而是一块**纯色平面背景**，中央放一个**更大、颜色更亮的纯色圆**（图形化的太阳 / 月亮），整体像平面设计海报。背景色与圆的颜色随城市 / 主题切换：芥末黄（Venice）、珊瑚红（Santorini）、深紫（Cusco）、珊瑚橙（Tokyo 白天）、深紫 + 粉紫圆（Tokyo 夜景）。
- 海面上散布细小的白色波纹 / 反光线条和白色海鸟剪影；小船（贡多拉等）拖出白色尾迹。
- 「Open sea」模式（12s）：去掉背景圆，镜头拉远，城市直接漂在开阔海面上，城市周围是浅色浅滩，远处是更深的蓝绿色海水，并有大片柔和的深浅斑块。
- 选城界面（1s）：六边形地块拼成的低多边形地球，海洋为青绿色，陆地为绿色与沙黄色，配蓬松的低多边形云朵和红色图钉。

### 2.3 配色（从抽帧采样）

| 用途 | HEX | 说明 |
|---|---|---|
| Venice 背景（芥末黄） | `#E9A523` | 5s 画面四周纯色底 |
| Venice 背景圆 | `#EDC25A` ～ `#FCC441` | 中央大圆，比底色更亮 |
| Santorini 背景（珊瑚红） | `#D84C34` / `#DB4E36` | 15s 纯色底 |
| Santorini 背景圆 | `#E3704D` ～ `#F27250` | 中央大圆 |
| Cusco 背景（深紫） | `#382978` | 16s 纯色底 |
| Cusco 背景圆 | `#5D4DAA` ～ `#5D4DAC` | 中央大圆 |
| Tokyo 白天背景（珊瑚橙） | `#E26338` / `#E2643E` | 24s 纯色底 |
| Tokyo 白天背景圆 | `#FD9A56` ～ `#FF9956` | 中央大圆 |
| 转场背景 / 转场圆 | `#E16539` / `#EFA625` | 18s 切换城市时的满屏圆 |
| Tokyo 夜景背景（深紫） | `#302678` / `#312779` | 27s「Lights on」 |
| Tokyo 夜景背景圆（粉紫） | `#AB5C98` ～ `#AD5B9A` | 夜景中央圆 |
| 浅水 / 潟湖水面 | `#82BBBC` ～ `#95D8D2` | 5s 岛上浅水 |
| 开阔海面（深） | `#008FA5` ～ `#2E8DA4` | 12s Open sea 远处海水 |
| 开阔海面浅滩 | `#56C3B9` ～ `#9FE2DB` | 12s 城市周围浅色浅滩 |
| 夜景水面 | `#3D5473` / `#414C66` | 27s 夜景潟湖，偏暗蓝紫 |
| 泡沫边 | `#D5DFE5` ～ `#E6E0E9`（白天）/ `#A6C9D4`（夜景） | 海岛平台边缘的厚白边 |
| 平台侧面地层 | `#C4A86F` / `#C5905C`（5s）、`#BF9776`（15s） | 沙色 / 土色切面 |
| Venice 屋顶（青绿） | `#53A5A8` | 5s 小屋顶 |
| Venice 墙面（陶土粉） | `#C38D71` | 5s 墙面 |
| Santorini 白墙 | `#E4DFDA` | 15s 白色房屋 |
| Santorini 蓝圆顶 | `#4D9AD0`、灰蓝 `#AEBCC1` | 15s 圆顶 |
| Cusco 屋顶（土黄 / 灰绿） | `#C3AD61` / `#77B8A5` | 16s 屋顶 |
| Tokyo 楼体（浅灰白） | `#DADFDE` / `#B6CACD` | 24s 白天楼群 |
| Tokyo 蓝色玻璃穹顶 | `#2E6E8E` | 24s 左侧穹顶 |
| 夜景窗光（暖色） | `#E1C89D` ～ `#F0DBBC` | 27s 亮起的窗户 |
| 教程卡 / 搜索框（米色） | `#FBF2DF` / `#FCF3DC` | 左下教程卡、底部搜索框 |
| 地球海洋 | `#2A887A` / `#2B9D8A` | 1s 选城地球 |
| 地球陆地（绿 / 沙漠） | `#6AA256` / `#DEB762` | 1s 选城地球 |
| 地球云朵 | `#F9F4D6` | 1s 低多边形云 |

- **配色逻辑**：背景用**高饱和的纯色 + 同色系更亮的圆**做「摄影棚底」，城市本身则用**低饱和的粉彩与大地色**（白、米、陶土、青绿、灰蓝），两者形成对比；水面统一为青绿色系，把不同城市风格串在一起。夜景把背景换成深紫 + 粉紫圆，建筑压暗，只留暖色窗光。

### 2.4 建筑风格与道具
- 逐秒拼图中可见的城市标题包括 Paris、Venice、Kyoto、Miami、Tenochtitlan、Babylon、Chang'an、Singapore、Tokyo，以及展示镜头中的 Santorini、Cusco；帖子说明共 21 种建筑风格。
- 各风格的识别点：Paris 为灰蓝坡屋顶与白色立面；Venice 为陶土色屋顶、彩色灰泥墙面、石桥与钟楼；Kyoto 为深色弧形大屋顶与木构立面；Miami 为粉 / 青色的平顶中层建筑；Tenochtitlan 为阶梯金字塔；Babylon 为沙色土坯与蓝色屋顶；Chang'an 为红色墙柱与青绿弧形屋顶；Singapore 为白色 / 玻璃高层与穹顶；Tokyo 为密集的现代楼群、尖顶与屋顶绿植。
- 道具：蓬松的低多边形绿树、小桥、小船、旗帜、码头。
- 相邻建筑会按规则合并 / 变形（教程提示「Fill the gap, get a dome」：填上空隙会出现圆顶），类似 Townscaper 的邻接规则。

### 2.5 UI 与字体
- 字体为**圆润的无衬线粗体**，整体是干净的玩具界面。
- 左上：Tidetown 小标志、城市大标题、国家名与统计（如「149 houses, 1 tower, 1 monument」）、深棕色「Change city」胶囊按钮。
- 顶部中间：3 个圆形光照 / 配色切换按钮 + 1 个深色圆。
- 右上：6 个深色圆形工具按钮（撤销、重做、删除、截图、分享、声音）。
- 右侧：竖排圆形调色板色块（每块由上下两色组成），底部「Mix」按钮，可一键给整座城市重新上色。
- 底部中间：「Build / Carve / Canal」工具条 + 「Open sea」开关；右下：「New city」按钮；左下：教程卡与「0 of 8 secrets」计数。
- 教程卡为米色圆角卡片 + 深色粗体大字（「Click any city on Earth」「Hold to grow a tower」「New city, every click」「Recolour everything」「Lights on」）。
- 展示镜头（15s / 16s / 27s）会隐藏大部分 UI，只保留城市名大字或教程卡。

## 3. 动态部分
- **流程**（约 34.45s）：六边形地球选城 → Venice 开局（点击放房子、长按长塔）→ 城市逐渐长满 → Open sea 开阔海面 → Santorini / Cusco 等城市展示镜头 → 圆形转场切换城市 → Tokyo 密集楼群与调色板换色 → Tokyo 夜景「Lights on」→ 结尾统计画面与 Tidetown 标志。
- **放置动画**：点击水面放下房子时，建筑以**挤压拉伸（squash-and-stretch）的弹性过冲**弹出，同时水面扩散出一圈白色涟漪。
- **长按长塔**：按住时楼层逐层向上堆叠，每层带弹性回弹。
- **镜头**：3D 沙盘相机平滑环绕与缩放。
- **换色**：点击右侧调色板后整座城市即时重新上色。
- **昼夜**：夜景模式背景变为深紫，环境光降低，窗户亮起暖色光。
- **转场**：切换城市时用背景色大圆放大铺满画面。
- **声音**：有音轨。

## 4. 复刻方案（Three.js 代码实现）
1. **背景**：不用天空盒。用 CSS 或全屏正交平面铺纯色底 `bgColor`，再在中央画一个半径约为画面高度 0.45 的圆 `circleColor`；每个城市主题配置一组 `{bgColor, circleColor}`，切换时对颜色做插值，并用圆的缩放做转场。
2. **海岛平台**：在网格（建议六边形或不规则网格）上记录哪些格子有陆地；用格子外轮廓生成平滑的平台多边形，挤出成带厚度的平台，侧面用沙色 `#C4A86F`；顶面铺半透明浅水材质，沿边缘向外扩一圈浅色泡沫带（`#E3DBE6`）。
3. **水面**：片元着色器做两层滚动噪声或 Voronoi 生成细小白色波纹，浅水区偏亮（`#95D8D2`），Open sea 模式远处渐变为 `#0094AB`；小船尾迹用沿航迹拉伸的白色半透明条带。
4. **程序化建筑**：每种城市风格定义一组「语法」：墙色、屋顶类型（坡顶 / 平顶 / 弧形大屋顶 / 圆顶 / 阶梯金字塔）、层高、窗格排列、装饰件。按格子生成楼层体块，墙体略微不规则，边缘做倒角；材质用 `MeshStandardMaterial`，`roughness` 接近 1，`metalness` 为 0。
5. **邻接规则**：根据相邻格子的占用情况选择建筑变体（合并成大屋、转角、圆顶、塔），可用类似 Wave Function Collapse 的邻接约束实现「Fill the gap, get a dome」这类效果。
6. **光照**：一盏暖色方向光 + 半球环境光，开启阴影贴图并柔化；用 SSAO（或烘焙顶点 AO）强化体块之间的暗缝。
7. **交互**：射线检测点击格子 → 新建建筑，缩放曲线用弹性缓动（如 `easeOutElastic` 或弹簧积分），同时生成扩散的白色涟漪环；长按则按时间间隔逐层加高，每层同样弹性弹出。
8. **调色板**：每套配色是一组颜色映射；切换时遍历城市网格的材质颜色并插值到新配色。
9. **夜景**：降低环境光与方向光强度，背景切到 `#302678` / `#AB5C98`；窗户材质开启 `emissive`（`#F0DBBC`），可加 Bloom 让窗光微微发光。
10. **选城地球**：用六边形地块拼出球面，按经纬度给海洋 / 陆地 / 沙漠上色，放低多边形云与地标模型。
11. **UI**：HTML/CSS 覆盖层，圆润粗体无衬线，深棕胶囊按钮、圆形图标按钮、右侧圆形双色色块、米色教程卡。
- 适合：Three.js 互动小游戏、城市 / 旅游主题互动页、品牌互动玩具、作品集 Hero、生成式城市展示。

### AI 生图 Prompt（静态画面参考）
```
cozy Townscaper-like low-poly miniature city diorama floating on the sea, a small irregular island platform with translucent aquamarine shallow water, a thick pale foam rim and a sandy cutaway side, pastel and earthy buildings with rounded slightly irregular low-poly shapes, no outlines, soft matte materials, strong ambient occlusion between blocks, soft directional sunlight and gentle blurred shadows, tiny boats and white birds, flat graphic background: solid mustard yellow (#E9A523) with a large lighter yellow circle (#FCC441) in the center like a sun, minimal toy UI with rounded bold sans-serif text, isometric-ish high angle view, three.js render
```

## 5. 适用场景与复刻注意事项
- 适用：Three.js 互动小玩具、旅游 / 城市主题互动页、品牌互动页、作品集 Hero、生成艺术展示。
- 注意：
  - 背景必须是平面纯色 + 大圆，不要加天空盒或渐变天空，这是「海报感」的来源。
  - 建筑不要加描边；体块分离靠 AO 和柔和阴影。
  - 海岛平台的厚泡沫边和沙色侧面切面是「微缩模型」感的关键。
  - 放置与生长动画要有弹性过冲，否则会失去玩具手感。
  - 作品版权归原作者 @chirovisuals，复刻仅作风格参考。
