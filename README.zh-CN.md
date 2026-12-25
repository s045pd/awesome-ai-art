<p align="center">
  <a href="https://s045pd.github.io/awesome-ai-art/?lang=zh"><img src="docs/media/hero.webp" width="100%" alt="一只旋转的茶壶被切成十二条，每条由着色器实时画成一种美术风格"></a>
</p>

<h1 align="center">awesome-ai-art</h1>

<p align="center">
  <b>5,029 个能用代码复刻的美术风格</b><br>
  35 种已拆解成可直接交给编程助手的提示词，另有 12 个实时着色器
</p>

<p align="center">
  <a href="https://s045pd.github.io/awesome-ai-art/?lang=zh"><b>打开展示站</b></a> ·
  <a href="#把一种风格搬进你的项目">复制风格</a> ·
  <a href="#一只茶壶十二个着色器">着色器</a> ·
  <a href="#使用数据">数据</a> ·
  <a href="README.md">English</a>
</p>

<p align="center">
  <a href="https://github.com/s045pd/awesome-ai-art/stargazers"><img src="https://img.shields.io/github/stars/s045pd/awesome-ai-art?style=flat-square&color=dc131b&labelColor=121212" alt="GitHub stars"></a>
  <a href="styles.jsonl"><img src="https://img.shields.io/badge/references-5%2C029-13299e?style=flat-square&labelColor=121212" alt="5,029 条风格"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/code-MIT-ffcc0d?style=flat-square&labelColor=121212" alt="代码使用 MIT 许可"></a>
</p>

<p align="center">
  ✨ Powered by <a href="https://skillbay.dev"><b>SkillBay</b></a>：面向 Claude Code、Codex 和 Cursor 的 Agent Skills。先预览成品效果，再让你的 AI 智能体照着做出自己的版本。
</p>

让编程助手「做得好看一点」，得到的多半是圆角卡片加紫色渐变，和别人的一模一样。把风格说准，结果就完全不同。这个仓库帮你找到那种风格，看到它的作者，再把描述它的话直接复制走。

## 把一种风格搬进你的项目

1. 打开[展示站](https://s045pd.github.io/awesome-ai-art/?lang=zh#breakdowns)，从 35 份拆解里挑一种。
2. 点「复制提示词」。
3. 粘贴给 Claude Code、Cursor、Codex 或其他编程助手，告诉它你要做什么。

复制到的内容是这样的：

```text
用下面这种视觉风格制作【你要做的东西】。

风格：橙黑线稿城市：双色 Risograph 建筑线框与墨点故障城市（印刷 / 半调 / 抖动）
关键特征：
- 暖米纸底 + 深墨黑 + 单一荧光橘三色（零渐变）
- 一点透视雨后街道与背影剪影
- 上方楼群拆解为密集纵横建筑线框与留白断裂
- 散落黑色/橙色圆点与空心圆环
- 右侧荧光橘竖幅招牌压重心

动手前先读完整拆解（配色、字体、版式、动效节奏、复刻步骤）：
https://raw.githubusercontent.com/s045pd/awesome-ai-art/main/notes/017-drugondragon-riso-wireframe-ink-dot-city.md

保留这些特征，但主题、文案和品牌用我自己的，不要照搬原作画面或 Logo。
```

35 份里的 12 份，点图看拆解，点名字看原作者：

<table>
<tr>
<td width="25%" valign="top"><a href="notes/005-penguin-mountain-snowy-isometric.md"><img src="docs/media/case-005.jpg" alt="雪山企鹅滑梯微缩岛屿"></a><br><b><a href="notes/005-penguin-mountain-snowy-isometric.md">雪山企鹅滑梯微缩岛屿</a></b><br><a href="https://x.com/threejs/status/2133757307129577736">@threejs</a></td>
<td width="25%" valign="top"><a href="notes/008-moji-dance-flat-ink-jelly-hanzi.md"><img src="docs/media/case-008.jpg" alt="3D 果冻汉字"></a><br><b><a href="notes/008-moji-dance-flat-ink-jelly-hanzi.md">3D 果冻汉字</a></b><br><a href="https://x.com/pierscowburn/status/2133507338032275471">@pierscowburn</a></td>
<td width="25%" valign="top"><a href="notes/017-drugondragon-riso-wireframe-ink-dot-city.md"><img src="docs/media/case-017.jpg" alt="双色孔版线框城市"></a><br><b><a href="notes/017-drugondragon-riso-wireframe-ink-dot-city.md">双色孔版线框城市</a></b><br><a href="https://x.com/DRUGONDRAGON/status/2134985987667484900">@DRUGONDRAGON</a></td>
<td width="25%" valign="top"><a href="notes/010-longgrass-cobalt-engraving-footer.md"><img src="docs/media/case-010.jpg" alt="钴蓝铜版雕刻页脚"></a><br><b><a href="notes/010-longgrass-cobalt-engraving-footer.md">钴蓝铜版雕刻页脚</a></b><br><a href="https://x.com/amananimates/status/2133703488819675410">@amananimates</a></td>
</tr>
<tr>
<td width="25%" valign="top"><a href="notes/003-threejs-crossroad-snowy-isometric.md"><img src="docs/media/case-003.jpg" alt="雪夜等距微缩城市"></a><br><b><a href="notes/003-threejs-crossroad-snowy-isometric.md">雪夜等距微缩城市</a></b><br><a href="https://x.com/threejs/status/2131387400308072508">@threejs</a></td>
<td width="25%" valign="top"><a href="notes/014-pulkit-kudiwal-cartoon-retro-pop-bot-ad.md"><img src="docs/media/case-014.jpg" alt="复古漫画波普广告"></a><br><b><a href="notes/014-pulkit-kudiwal-cartoon-retro-pop-bot-ad.md">复古漫画波普广告</a></b><br><a href="https://x.com/pulkit_kudiwal/status/2133572122815746116">@pulkit_kudiwal</a></td>
<td width="25%" valign="top"><a href="notes/002-allo-friendly-type-stickers.md"><img src="docs/media/case-002.jpg" alt="亲和圆角字体与贴纸"></a><br><b><a href="notes/002-allo-friendly-type-stickers.md">亲和圆角字体与贴纸</a></b><br><a href="https://x.com/thecuvii/status/2131573035908133036">@thecuvii</a></td>
<td width="25%" valign="top"><a href="notes/011-heydamir-satirical-photoreal-app-icons.md"><img src="docs/media/case-011.jpg" alt="讽刺写实 App 图标"></a><br><b><a href="notes/011-heydamir-satirical-photoreal-app-icons.md">讽刺写实 App 图标</a></b><br><a href="https://x.com/heydamir/status/2133579385357647890">@heydamir</a></td>
</tr>
<tr>
<td width="25%" valign="top"><a href="notes/013-polymetai-halftone-wave-palette-cards.md"><img src="docs/media/case-013.jpg" alt="半调波浪配色卡"></a><br><b><a href="notes/013-polymetai-halftone-wave-palette-cards.md">半调波浪配色卡</a></b><br><a href="https://x.com/polymetai/status/2133610446536011896">@polymetai</a></td>
<td width="25%" valign="top"><a href="notes/009-ethanm876-stickman-faceless-comedy.md"><img src="docs/media/case-009.jpg" alt="火柴人喜剧短片"></a><br><b><a href="notes/009-ethanm876-stickman-faceless-comedy.md">火柴人喜剧短片</a></b><br><a href="https://x.com/ethanm876/status/2133591113776967974">@ethanm876</a></td>
<td width="25%" valign="top"><a href="notes/S13-viticci.md"><img src="docs/media/case-S13.jpg" alt="拉丝金属复古收音机"></a><br><b><a href="notes/S13-viticci.md">拉丝金属复古收音机</a></b><br><a href="https://x.com/viticci/status/2131435205890281683">@viticci</a></td>
<td width="25%" valign="top"><a href="notes/015-fromultraviolet-misty-town-gothic-fog-storybook.md"><img src="docs/media/case-015.jpg" alt="雾中哥特小镇"></a><br><b><a href="notes/015-fromultraviolet-misty-town-gothic-fog-storybook.md">雾中哥特小镇</a></b><br><a href="https://x.com/FromUltraViolet/status/2134251523110752377">@FromUltraViolet</a></td>
</tr>
</table>

## 一只茶壶，十二个着色器

下面每张图都是同一个 3D 模型，由一个很短的 GLSL 文件实时画出来。风格库的每个分类各有一个，全部 MIT 许可，没有任何依赖。点开就能看它动起来。

<table>
<tr>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/?lang=zh#style=ui-micro-interactions"><img src="docs/media/style-ui-micro-interactions.jpg" alt="弹性点阵"></a><br><b>弹性点阵</b><br>UI 微动效<br><a href="shaders/ui-micro-interactions.glsl">GLSL</a> · 423 条</td>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/?lang=zh#style=editorial-typography"><img src="docs/media/style-editorial-typography.jpg" alt="文字构成"></a><br><b>文字构成</b><br>编辑风与字体排版<br><a href="shaders/editorial-typography.glsl">GLSL</a> · 31 条</td>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/?lang=zh#style=retro-os-pixel"><img src="docs/media/style-retro-os-pixel.jpg" alt="1-bit 桌面"></a><br><b>1-bit 桌面</b><br>复古 OS / 像素<br><a href="shaders/retro-os-pixel.glsl">GLSL</a> · 590 条</td>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/?lang=zh#style=landing-portfolio-showcase"><img src="docs/media/style-landing-portfolio-showcase.jpg" alt="钴蓝铜版画"></a><br><b>钴蓝铜版画</b><br>落地页与作品集<br><a href="shaders/landing-portfolio-showcase.glsl">GLSL</a> · 597 条</td>
</tr>
<tr>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/?lang=zh#style=motion-graphics-ads"><img src="docs/media/style-motion-graphics-ads.jpg" alt="周末卡通波普"></a><br><b>周末卡通波普</b><br>动效广告与品牌短片<br><a href="shaders/motion-graphics-ads.glsl">GLSL</a> · 633 条</td>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/?lang=zh#style=webgl-shaders-3d"><img src="docs/media/style-webgl-shaders-3d.jpg" alt="薄膜虹彩铬"></a><br><b>薄膜虹彩铬</b><br>WebGL / Shader / 3D<br><a href="shaders/webgl-shaders-3d.glsl">GLSL</a> · 451 条</td>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/?lang=zh#style=print-halftone-dither"><img src="docs/media/style-print-halftone-dither.jpg" alt="三色孔版印刷"></a><br><b>三色孔版印刷</b><br>印刷 / 半调 / 抖动<br><a href="shaders/print-halftone-dither.glsl">GLSL</a> · 60 条</td>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/?lang=zh#style=skeuomorphic-tactile"><img src="docs/media/style-skeuomorphic-tactile.jpg" alt="拉丝铝"></a><br><b>拉丝铝</b><br>拟物硬件与触感交互<br><a href="shaders/skeuomorphic-tactile.glsl">GLSL</a> · 372 条</td>
</tr>
<tr>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/?lang=zh#style=icons-brand-creative-coding"><img src="docs/media/style-icons-brand-creative-coding.jpg" alt="涟漪等高线"></a><br><b>涟漪等高线</b><br>图标 / 品牌 / 创意编程<br><a href="shaders/icons-brand-creative-coding.glsl">GLSL</a> · 480 条</td>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/?lang=zh#style=app-saas-ui"><img src="docs/media/style-app-saas-ui.jpg" alt="软陶"></a><br><b>软陶</b><br>App / SaaS 界面<br><a href="shaders/app-saas-ui.glsl">GLSL</a> · 723 条</td>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/?lang=zh#style=game-ui-hud-art"><img src="docs/media/style-game-ui-hud-art.jpg" alt="扫描线框"></a><br><b>扫描线框</b><br>游戏 UI / HUD 美术<br><a href="shaders/game-ui-hud-art.glsl">GLSL</a> · 418 条</td>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/?lang=zh#style=isometric-miniature-toon"><img src="docs/media/style-isometric-miniature-toon.jpg" alt="玩具微缩景"></a><br><b>玩具微缩景</b><br>等距 / 微缩 / 卡通 3D<br><a href="shaders/isometric-miniature-toon.glsl">GLSL</a> · 249 条</td>
</tr>
</table>

每种风格只是一个函数 `vec3 style(vec2 p)`：从 [`_common.glsl`](shaders/_common.glsl) 拿到茶壶的法线、深度、轮廓和阴影，返回一个颜色。给它同样格式的缓冲区，你自己的模型也能套用这些风格。

## 使用数据

风格库在 [`styles.jsonl`](styles.jsonl)，每行一条 JSON；[`styles.csv`](styles.csv) 是同样的内容。

```bash
curl -LO https://raw.githubusercontent.com/s045pd/awesome-ai-art/main/styles.jsonl
```

找出 1,000 赞以上的半调和抖动作品：

```bash
jq -r 'select(.category == "print-halftone-dither" and .likes > 1000) | "\(.likes)\t@\(.author_handle)\t\(.url)"' styles.jsonl
```

| 字段 | 内容 |
|---|---|
| `author_handle`、`author_name`、`url` | 作者和原帖 |
| `category` | 上面 12 个分类之一 |
| `media_type`、`media_urls`、`demo_urls` | 图片、视频或动图，以及附带的演示链接 |
| `likes`、`bookmarks`、`reposts`、`views` | 收录时的互动数据 |
| `text`、`created_at` | 帖子正文与发布时间 |
| `notes`、`title`、`tags` | 仅 35 条含拆解的记录有 |

收录只看一条：能不能用代码做出来。真人实拍、摄影、影视画面和实物照片都已剔除，完整规则见 [LIBRARY.md](LIBRARY.md)。

<details>
<summary><b>在本地运行展示站</b></summary>

<br>

仓库里有约 270 MB 的参考视频和图片。首次构建要重新压缩视频，需要几分钟；之后会复用结果，几秒就能完成。

```bash
pip install markdown pillow
```

```bash
python gallery-site/build.py
```

```bash
python -m http.server -d gallery-site/_site 8000
```

还需要安装 `ffmpeg`。想用着色器重新生成本页图片，运行 `node gallery-site/render-media.js`（需要 Playwright）。

</details>

## 参与贡献

- **推荐风格**：[提一个 issue](https://github.com/s045pd/awesome-ai-art/issues/new)，附上原帖链接，再用一句话说明它为什么能用代码实现。
- **拆解风格**：在 [`notes/`](notes) 里新增一份 Markdown，在 `styles.jsonl` 对应条目里指向它，并在 [`breakdowns.json`](gallery-site/breakdowns.json) 补上英文标题和特征。
- **重画茶壶**：改进 [`shaders/`](shaders) 里的着色器，或者为某个分类交一个更好的。

如果这里的某种风格替你省了一个晚上，点个 star，让下一个人也能找到它。

## SkillBay

[SkillBay](https://skillbay.dev) 提供可先试用的 Agent Skills，适用于 Claude Code、Codex、Cursor 等 AI 编程助手，涵盖网页设计、three.js 3D、WebGL 着色器、Canvas 生成艺术、视频与动效等方向。

- 🏠 官网：https://skillbay.dev
- 🧩 全部技能：[skillbay.dev/skills](https://skillbay.dev/skills)
- 🧊 three.js 合集：[skillbay.dev/collections/three-js](https://skillbay.dev/collections/three-js) · WebGL 着色器合集：[skillbay.dev/collections/webgl-shaders](https://skillbay.dev/collections/webgl-shaders)
- ▶️ YouTube：[youtube.com/@SkillBayDev](https://www.youtube.com/@SkillBayDev)

## 版权与许可

代码、着色器与笔记使用 [MIT](LICENSE) 许可。图片和视频归原作者所有，这里仅作索引与学习之用。如果其中有你的作品而你不希望它出现在这里，[提一个 issue](https://github.com/s045pd/awesome-ai-art/issues/new) 即可移除。

茶壶模型出自 Martin Newell（犹他大学，1975 年）。展示站字体使用 [SIL Open Font License](gallery-site/fonts/OFL.txt)。
