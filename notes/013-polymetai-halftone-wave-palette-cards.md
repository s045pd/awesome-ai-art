# Case 013 — Polymet「10 palettes to theme your next app」：半调网点波浪 × 星点装饰的 App 配色卡系列

> ✅ **状态：静态档案（完整）**。本帖为 10 张静态长图，无视频，无需视频复核。

## 1. 基本信息

| 项目 | 内容 |
|---|---|
| 编号 | 013 |
| 风格名称 | Polymet 半调网点波浪 App 配色卡（Halftone Wave Palette Cards）：纯色底 + 半调圆点构成的流动波浪带 + 散落圆点 / 四芒星点装饰 + 超大几何无衬线配色名 + 底部 5 条通栏色板（Background / Surface / Primary / Accent / Text，附 HEX 与 RGB） |
| 来源链接 | https://x.com/polymetai/status/2133610446536011896 |
| 帖子作者 | Polymet (YC S24)（@polymetai），旧金山，简介 "AI designer at your service"（官网 polymet.ai） |
| 发帖时间 | 2026-12-18 01:09（UTC+8） |
| 帖子全文 | "10 palettes to theme your next app" + 10 张图片 |
| 引用 / 原帖 | 无（非引用、非转帖） |
| 回复 | 帖子 public_metrics 显示 reply_count 为 0；会话搜索仅见一条他人回复 "@polymetai I like Tide"，无作者补充资料或外链 |
| 外链 | 无（正文只有图片链接 pic.x.com/E39sSIoTLv） |
| 媒介类型 | 静态图片 10 张，每张 1536×8192（竖长条，比例 3:16），平面设计 / 配色展示卡 |
| 互动（抓取时） | 约 9.5k 浏览、365 赞、308 收藏、32 转发 |
| 收录日期 | 2026-12-18 |

### 本地素材
- ./assets/013-polymetai-palette-01.jpg — 01/10 Ember（深棕黑底，橙 + 琥珀）
- ./assets/013-polymetai-palette-02.jpg — 02/10 Tide（浅冰蓝底，蓝 + 青绿）
- ./assets/013-polymetai-palette-03.jpg — 03/10 Moss（深绿黑底，嫩绿 + 黄）
- ./assets/013-polymetai-palette-04.jpg — 04/10 Clay（暖米底，砖红 + 墨绿）
- ./assets/013-polymetai-palette-05.jpg — 05/10 Dusk（深紫底，紫 + 粉）
- ./assets/013-polymetai-palette-06.jpg — 06/10 Fern（浅薄荷底，深绿 + 薄荷绿）
- ./assets/013-polymetai-palette-07.jpg — 07/10 Cherry（深酒红底，玫红 + 浅粉）
- ./assets/013-polymetai-palette-08.jpg — 08/10 Saffron（奶油黄底，姜黄 + 靛蓝）
- ./assets/013-polymetai-palette-09.jpg — 09/10 Abyss（深海蓝底，青蓝 + 珊瑚）
- ./assets/013-polymetai-palette-10.jpg — 10/10 Bloom（浅粉底，洋红 + 橙）
- ./assets/013-polymetai-palettes-contact-sheet.jpg — 10 张并排总览拼图（2488×1296）

## 2. 视觉特征拆解

### 2.1 整体风格定性
- **一套模板、十组配色**：10 张卡共用完全相同的版式与装饰语言，只替换配色、配色名和一句适用场景，是典型的「系列化配色卡 / 主题色推荐」社媒长图。
- **核心视觉母题**：**半调网点（halftone）波浪**。画面中段是 2–4 条相互交叠、起伏的宽波浪带，波浪由规则网格上的圆点组成：波峰中心是实心色块，越靠近边缘圆点越小、越稀疏，最终散成细点消失在底色里，形成印刷网点 / 孔版（Risograph）式的渐隐边缘。不同波浪分别用 Primary、Accent 及其浅色调，交叠处产生色彩层次。
- **点缀**：波浪上下的留白里散落少量「圆点」和「四芒星点」（中心大圆 + 上下左右四个小圆点），颜色取 Accent 或 Primary 的亮色，像星空 / 气泡。
- **气质**：现代、轻快、有手作印刷感，同时信息部分极度理性（通栏色块 + 等宽风格 HEX/RGB 标注），「感性图形 × 理性色板」的对照。
- 背景为纯平色，无可见网格或纸纹（像素检测为纯色）。

### 2.2 单张版式结构（1536×8192 原图实测像素）

| 区域 | 位置（y，px） | 内容与规格 |
|---|---|---|
| 品牌栏 | 约 136–276 | 左：橙色圆角方块 Polymet 图标（约 140×140，橙色约 `#FF6600`，内有白色点阵箭头）+「Polymet」白色/深色粗体字标 + 下方小字「polymet.ai」；右上：「01 / 10」序号（等宽感数字，灰色调） |
| 配色名 | 约 620–1050 | 超大几何无衬线粗体（如 Ember），左对齐，左边距约 102px，字高约 420px，颜色 = Text 色 |
| 适用场景 | 约 1090–1190 | 一行灰色小字，如「For dashboards and dev tools」，字号约为标题的 1/4 |
| 星点装饰区（上） | 约 1250–2000 | 散落圆点与四芒星点 |
| 半调波浪主视觉 | 约 1800–4700 | 多条交叠的半调圆点波浪带，横向出血到左右边缘 |
| 星点装饰区（下） | 约 4700–5600 | 散落圆点与四芒星点 |
| 分隔线 | 5628 | 一条极细横线，颜色略区别于底色 |
| 色板区 | 5632–8192 | 5 条通栏色块，每条高 512px：Background → Surface → Primary → Accent → Text；每条左侧为角色名（大号），右侧为 HEX（大号）+ 下方「RGB r g b」（小号灰色） |

### 2.3 半调网点与装饰参数
- **网点间距**：约 48px（1536 宽画布，约为宽度的 1/32），10 张一致，规则正方形网格排列。
- **网点大小**：实心区圆点直径接近或超过间距（相邻圆点相触，呈十字 / 菱形负形孔洞）；过渡区圆点逐渐缩小至 2–4px 细点。
- **波浪形态**：平缓的正弦式起伏，2–4 条波浪错位相叠，部分波浪从左下向右上倾斜（如 Ember、Tide），部分形成拱形（如 Clay、Abyss）。
- **星点**：普通圆点直径约 20–45px；四芒星点由中心圆（约 40px）+ 四个方向小圆点（约 12–16px）组成。

### 2.4 十组配色（图中标注原值）

| # | 名称 | 适用场景 | Background | Surface | Primary | Accent | Text |
|---|---|---|---|---|---|---|---|
| 01 | Ember | For dashboards and dev tools | `#140E0B` | `#221813` | `#FF6A1A` | `#FFC46B` | `#FBF1E8` |
| 02 | Tide | For finance and travel apps | `#EEF5F7` | `#FFFFFF` | `#1F5BD8` | `#2EC4B6` | `#0D1B2A` |
| 03 | Moss | For climate and fitness apps | `#0F1511` | `#1A231C` | `#A3E35E` | `#F2D366` | `#EEF4EA` |
| 04 | Clay | For shops and editorial sites | `#F7F1E8` | `#FFFCF7` | `#C2410C` | `#2F6E5E` | `#1E1A16` |
| 05 | Dusk | For music and creator apps | `#16112A` | `#231B3F` | `#9277FF` | `#FF7EB8` | `#F4EFFF` |
| 06 | Fern | For health and wellness apps | `#EDF6EF` | `#FBFEFB` | `#0B7A52` | `#93E9C0` | `#0D1F16` |
| 07 | Cherry | For games and sports apps | `#170B0F` | `#27141B` | `#FF3355` | `#FFB3BF` | `#FFF0F3` |
| 08 | Saffron | For food and recipe apps | `#FFF8E5` | `#FFFDF7` | `#ECA400` | `#2B3990` | `#221B0E` |
| 09 | Abyss | For AI and data tools | `#06111B` | `#0E1D2B` | `#22C7EE` | `#FF8A78` | `#E7F7FB` |
| 10 | Bloom | For social and dating apps | `#FFF1F6` | `#FFFFFF` | `#D92A75` | `#FF9B42` | `#2B0F1E` |

> 色值读取自各图色板区的 HEX 标注。

**配色规律**
- 5 个深色主题（Ember、Moss、Dusk、Cherry、Abyss）+ 5 个浅色主题（Tide、Clay、Fern、Saffron、Bloom），深浅交替排列。
- 深色主题的 Background 是带色相倾向的近黑（棕黑、绿黑、紫黑、酒红黑、蓝黑），不是纯黑；Surface 比 Background 略亮一档，用于卡片层级。
- 浅色主题的 Background 是带色相的近白（冰蓝、暖米、薄荷、奶油、浅粉），Surface 接近纯白。
- Text 始终与 Background 形成高对比，并带同色系微染色（深色主题用暖白 / 冷白，浅色主题用近黑带色）。
- Primary 为高饱和主色，Accent 为互补或邻近的第二色（如 Abyss 青蓝 × 珊瑚、Saffron 姜黄 × 靛蓝、Clay 砖红 × 墨绿），用于点缀与星点。

### 2.5 字体
- 配色名：几何 / 新怪诞无衬线粗体，字腔开阔，接近 Inter Display SemiBold/Bold、Geist 或 Manrope ExtraBold。
- 色板角色名与 HEX：同一无衬线家族，中粗；RGB 行更小、灰色。
- 序号「01 / 10」与 RGB 数字带轻微等宽感。

## 3. 复刻方案

### 3.1 设计 / 前端复刻步骤
1. 画布 1536×8192（或按比例缩小，如 768×4096）；背景填 Background 色。
2. 顶部品牌栏：左上放品牌图标 + 名称 + 网址，右上放「NN / 10」。
3. 配色名：左边距约 6.6%（102/1536），字号约为画布宽的 27%（字高约 420/1536），粗体，颜色用 Text。
4. 适用场景小字：灰色，字号约为标题 1/4。
5. 半调波浪：
   - 用 SVG / Canvas 画 2–4 条正弦波浪带（可用多段三次贝塞尔曲线），填充 Primary、Accent 及其浅色调。
   - 对每条波浪做半调处理：建立间距 48px（按 1536 宽）的网格，每个网格点的圆点半径由「到波浪边缘的距离」决定——内部最大（半径 ≥ 间距 / 2，圆点相触），边缘按距离线性或 smoothstep 缩小到 0，外部散落少量小点。
   - Canvas 实现思路：先把波浪形状画到离屏画布作为遮罩，遍历网格点，采样该点周围的遮罩覆盖率或距离场，按覆盖率决定半径并画圆。
   - CSS 近似：`radial-gradient(circle, color 0 40%, transparent 42%)` 平铺 + `mask-image` 渐变，但难以表现「边缘点变小」，推荐 Canvas/SVG。
6. 星点装饰：在波浪上下留白随机撒 8–15 个圆点和 3–5 个四芒星点（中心圆 + 四向小圆），颜色用 Accent 或 Primary 亮色。
7. 分隔线 + 5 条通栏色块（每条高 = 画布宽 / 3，即 512/1536），左侧角色名、右侧 HEX 与 RGB。

### 3.2 Design Tokens 示例（以 Ember 为例）
```css
:root{
  --bg:#140E0B; --surface:#221813; --primary:#FF6A1A; --accent:#FFC46B; --text:#FBF1E8;
  --dot-pitch:48px;          /* 1536 宽画布 */
  --pad-left:102px;
  --swatch-h:512px;
}
.card{width:1536px;height:8192px;background:var(--bg);color:var(--text);
  font-family:Inter,Geist,Manrope,system-ui;position:relative;}
.palette-name{font-size:420px;font-weight:700;margin-left:var(--pad-left);letter-spacing:-0.02em;}
.swatch{height:var(--swatch-h);display:flex;justify-content:space-between;align-items:center;padding:0 100px;}
```
其余 9 组只需替换上表 5 个色值、名称和场景文案。

### 3.3 AI 生图 Prompt（静态概念图）
```
tall vertical palette poster card, 3:16 aspect ratio, flat solid {background color} background, small brand logo top left and "01 / 10" index top right, huge bold geometric sans-serif palette name "{Name}" left aligned, small grey subtitle "For {use case}", in the middle several overlapping flowing sine-wave ribbons made of halftone dots on a regular grid, solid color in the wave core and dots shrinking and scattering toward the edges like risograph halftone print, colors {primary} and {accent} with lighter tints, a few scattered dots and small four-point sparkle dots (center circle plus four tiny dots) above and below the waves, thin divider line, bottom section of five full-width horizontal color swatches labeled Background, Surface, Primary, Accent, Text with hex codes and RGB values on the right, clean modern graphic design, flat vector
```
注意：AI 生图很难准确写出 HEX/RGB 文字，色板文字建议后期用设计工具叠加。

## 4. 动态 / 视频部分
- 本帖只有 10 张静态图，没有视频，**无需视频复核**。
- 若要做动态版，可让半调波浪缓慢横向流动、星点轻微闪烁；这是延伸建议，不是原作内容。

## 5. 适用场景与复刻注意事项
- 适用：App / 网站主题配色推荐系列、设计系统色板展示、品牌配色提案、社媒长图 / 轮播、AI 设计工具的配色模板展示。
- 注意：
  - 风格核心是「半调圆点构成的波浪 + 星点装饰 + 超大配色名 + 底部五条通栏色板」，四者缺一不可。
  - 半调网点必须是规则网格，且边缘圆点逐渐变小，不能用模糊渐变代替。
  - 深色主题背景用带色相的近黑，浅色主题背景用带色相的近白，避免纯黑纯白。
  - Primary 与 Accent 保持一主一辅的对比关系，星点多用 Accent 色。
  - 系列化时保持版式、网点间距、字号完全一致，只换配色和文案。
  - 作品版权归 Polymet（@polymetai），复刻仅作风格参考。
