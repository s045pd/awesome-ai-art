# Case 002 — Allo 字体品牌视觉：方格纸底 × 多彩问候字墙 × 贴纸爆炸拼贴（Allo Friendly Type Specimen & Sticker-Bomb）

## 1. 基本信息

| 项目 | 内容 |
|---|---|
| 编号 | 002 |
| 风格名称 | 亲和圆角字体品牌视觉：浅色方格纸底 + 多彩「各国问候语 + 图标」字墙；衍生宣传图为高饱和贴纸爆炸拼贴（Sticker-Bomb Collage） |
| 来源链接 | https://x.com/thecuvii/status/2131573035908133036 |
| 帖子作者 | Cuvii（@thecuvii），简介：Engineering Designer，co-founded @zolplay |
| 发帖时间 | 2026-12-12 10:13（UTC+8） |
| 帖子全文 | 「Allo 现在是我第 0 喜欢的字体」 + 链接 https://allo.joshpuckett.me |
| 链接目标 | Allo 字体官网（作者 Josh Puckett）：免费开源（SIL OFL）可变字体，wght 100–900、ROND 圆度 0–100、opsz 光学尺寸 9–32，真斜体，70+ 语言 |
| 媒介类型 | 纯链接帖（帖子本身无附图/视频）；视觉来自 X 链接卡片图 + 官网页面 |
| 字体源码 | https://github.com/joshpuckett/allo |
| 收录日期 | 2026-12-17 |
| 状态 | 已完成（图像类，无需视频复核） |

### 本地素材
- ./assets/002-thecuvii-allo-card.jpg — X 链接卡片图（2400×1260）：贴纸拼贴版
- ./assets/002-thecuvii-allo-site-og.png — 官网 og.png（2400×1260，与卡片同构图）
- ./assets/002-thecuvii-allo-site-screenshot.png — 官网首页桌面截图（1600×1000）：多彩问候字墙
- ./assets/002-thecuvii-allo-site-lineup.webp — 官网素材 lineup（1536×701，黑底像素风物件贴纸，疑为站内其它栏目素材，非主视觉）
- ./assets/002-thecuvii-AlloVariable.woff2 — Allo 可变字体文件（复刻排版时直接引用）

## 2. 视觉特征拆解

### 2.1 整体风格定性
- **气质**：友好、温暖、俏皮但不幼稚（官网自述 "warm without being too cute and clear without being too cold"）。
- **两套表现**：
  1. **官网首页**：极简留白 + 极浅灰方格纸底纹；中央一大块由 5 行「多语言 Hello」与 Allo 内置图标（★ ♥ ✕ ⌕ ⌘ → § ❯ 等）交错排成的彩色字墙；左上角小 Logo「Allo」，右上角黑色胶囊按钮「Get the font ↓」。字重在细（Hello 细体）到粗（Servus、Ahoj 粗体）之间变化，展示可变字重。
  2. **宣传卡片 / OG 图**：左下巨大黑色「Allo.」字标；右上 2/3 画面是**贴纸爆炸拼贴**：几十张圆角标签、胶囊、星形、心形、锯齿印章、对话气泡形状的彩色贴纸，随机旋转 −15°~+15° 叠压，每张贴纸展示一个字体卖点（WEIGHT 100–900、Round / Oblique DRAWN, NOT FAKED、PRICE $0.00 FREE、OPTICAL SIZE 9–32、1023 GLYPHS / 702 CHARACTERS、E=mc²、3/4、各国语言名）。

### 2.2 色彩系统（参考色值）
- 背景：近白 #FCFCFC；方格线为墨色约 5% 透明度（CSS：color-mix(in display-p3, var(--ink) 5%, transparent)）。
- 首页字墙（从官网 JS 的 oklch 调色板换算，亮/暗两套取亮色套）：
  - 红 #FF0012 / #FF303D，玫红 #FF0044 / #FF1B5D，橙 #FF7E00，棕褐 #B8743E
  - 青绿 #00C5AC / #00E2C5，青 #00C0D1，天蓝 #00BAED / #22D4FF
  - 蓝 #007FFF / #1D98FF，紫蓝 #5D3DFF / #7383FF，黄 #FFCA00 / #FFD500，绿 #00CF00，紫红 #CC00E5
  - 截图实测主色占比：青绿 #00C8B3、玫红 #FF2D55、青 #00C3D0、天蓝 #00C0E8、红 #FF383C、橙 #FF8D28、蓝 #0088FF、卡其棕 #AF7F61、紫 #8252EA、黄 #FFC807、绿 #2EC575
- 贴纸卡片：高饱和糖果色，实测粉 #FF5383、亮黄 #FEF100、亮蓝 #01A6FF、绿 #00AC00、深紫 #2B007A、薄荷绿 #01FFBC、橙 #FF9F32 / #FE7426、酒红 #6A0A1B；贴纸上的文字多用与底色互补的深色（深紫字配淡紫底、酒红字配粉底）或亮黄字配深紫底。
- 字标「Allo.」：近黑（约 #111111）。按钮：黑底白字胶囊。

### 2.3 字体 / 材质 / 笔触
- 全部文字使用 **Allo** 本身：圆角几何无衬线，端点与转角圆润，可变圆度轴 ROND 让它在「几何」与「软萌」之间过渡。
- 平面矢量质感，无渐变、无 3D；贴纸边缘有细浅色描边/投影，形成「贴纸贴在纸上」的厚度。
- 图标是字体自带 glyph（星、心、叉、放大镜、⌘、箭头），与字母同粗细、同圆角，保证统一。

### 2.4 光影与氛围
- 几乎无光影；仅贴纸有轻微投影。整体明亮、干净、轻快。

### 2.5 构图与节奏
- 首页：大量留白，字墙居中，行间紧凑，字号统一偏大；不同颜色随机但相邻不重复，形成「彩虹节奏」。
- 卡片：左下重、右上密，对角线平衡；贴纸密度从边缘向中心递增，部分被画面边缘裁切，制造「贴满了」的溢出感。

## 3. 复刻方案

### 3.1 网页/前端复刻（推荐，原作即为网页）
1. 引入字体：
   ```css
   @font-face { font-family: "Allo"; src: url("./002-thecuvii-AlloVariable.woff2") format("woff2"); font-weight: 100 900; }
   body { background: #FCFCFC; font-family: "Allo", system-ui, sans-serif; }
   ```
   （OFL 许可，可商用；也可从 GitHub 下载最新版。）
2. 方格底纹：
   ```css
   background-image:
     linear-gradient(rgb(0 0 0 / 5%) 1px, transparent 1px),
     linear-gradient(90deg, rgb(0 0 0 / 5%) 1px, transparent 1px);
   background-size: 32px 32px;
   ```
3. 字墙：把「Hello / Hola / Ciao / Olá / Hei / Aloha / Salut / Moi / Tere / Salve / Hallo / Servus / Hoi / Szia / Merhaba / Halló / Bok / Bonjour / Ahoj / Hej」与图标交错排成 4–5 行，flex-wrap 居中；每个词随机取调色板颜色、随机字重 200–800；可加轻微上下浮动/摇摆动画（原站有 sway / bob / twinkle 动画）。
4. 顶栏：左「Allo」粗体小字，右黑色胶囊按钮。

### 3.2 AI 生图 Prompt 模板（贴纸拼贴宣传图）
```
promotional poster for a friendly rounded variable sans-serif font, huge bold black wordmark "Allo." in the bottom-left corner, the upper-right two thirds filled with a dense overlapping sticker-bomb collage of colorful die-cut stickers: rounded rectangles, pills, hearts, stars, scalloped seals and speech bubbles, each slightly rotated and casting a soft tiny shadow, stickers showing type-specimen labels like weight scales, "Round", "Oblique", language names and glyph counts, candy-bright palette of hot pink, lemon yellow, sky blue, mint, orange, violet and deep indigo, off-white paper background with a faint light-grey square grid visible on the left, flat vector graphic design, clean playful friendly mood, high resolution
```
- 关键控制项：贴纸形状种类 ≥5；旋转幅度 ≤15°；保留左下大字标与左侧留白；背景必须是浅色细方格；避免写实光影和 3D。
- 注意：AI 生图对贴纸上的小字还原不稳定，正式物料建议用 Figma/HTML 真实排版 Allo 字体后再叠加贴纸。

### 3.3 首页字墙 Prompt（如需出静态图）
```
minimal website hero on an off-white background with a very faint light-grey grid, centered block of four to five lines of large rounded geometric sans-serif text mixing greetings in many languages (Hello, Hola, Ciao, Olá, Aloha, Salut, Bonjour, Merhaba) interspersed with rounded icons (star, heart, arrows, command key, magnifier), each word in a different bright flat color (teal, pink-red, cyan, sky blue, orange, purple, yellow, green, tan), mixed light and bold weights, generous whitespace, small logo top-left, black pill button top-right, clean friendly UI typography
```

## 4. 适用场景与复刻注意事项
- 适用：字体/设计工具/开发者产品落地页、开源项目宣传图、社媒发布卡片、轻松友好的品牌视觉。
- 注意：
  - 风格核心是「字体本身 + 多彩排版」，换字体（尤其非圆角字体）会明显偏离。
  - 颜色要多但饱和度统一、明度接近，避免荧光色和暗沉色混用。
  - 方格底纹要极浅，否则抢字。
  - 帖子本身没有附带图片，本案例依据链接卡片与官网页面拆解。
