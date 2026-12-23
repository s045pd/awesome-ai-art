<p align="center">
  <a href="https://s045pd.github.io/awesome-ai-art/"><img src="docs/media/hero.webp" width="100%" alt="One rotating teapot cut into twelve strips, each drawn in a different art style by a live shader"></a>
</p>

<h1 align="center">awesome-ai-art</h1>

<p align="center">
  <b>5,027 art references you can rebuild in code.</b><br>
  33 are taken apart into prompts for your coding agent, and 12 live shaders show the range.
</p>

<p align="center">
  <a href="https://s045pd.github.io/awesome-ai-art/"><b>Open the gallery</b></a> ·
  <a href="#copy-a-style-into-your-project">Copy a style</a> ·
  <a href="#one-teapot-twelve-shaders">Shaders</a> ·
  <a href="#use-the-data">Data</a> ·
  <a href="README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <a href="https://github.com/s045pd/awesome-ai-art/stargazers"><img src="https://img.shields.io/github/stars/s045pd/awesome-ai-art?style=flat-square&color=dc131b&labelColor=121212" alt="GitHub stars"></a>
  <a href="styles.jsonl"><img src="https://img.shields.io/badge/references-5%2C027-13299e?style=flat-square&labelColor=121212" alt="5,027 references"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/code-MIT-ffcc0d?style=flat-square&labelColor=121212" alt="MIT licensed code"></a>
</p>

<p align="center">
  ✨ Powered by <a href="https://skillbay.dev"><b>SkillBay</b></a>: agent skills for Claude Code, Codex and Cursor. Preview a finished project, then give your agent the instructions and files to build your own version.
</p>

Ask a coding agent for "something beautiful" and you get the same rounded cards and purple gradient as everyone else. Name a style precisely and you get something worth looking at. This repository is where you find that style, see who made it, and copy the words that describe it.

## Copy a style into your project

1. Open the [gallery](https://s045pd.github.io/awesome-ai-art/#breakdowns) and pick one of the 33 breakdowns.
2. Press **Copy prompt**.
3. Paste it into Claude Code, Cursor, Codex or any other coding agent, and say what you want built.

This is what lands on your clipboard:

```text
Build [what you want to make] in this visual style.

Style: Riso wireframe city (Print, halftone & dither)
Signature traits:
- warm paper, deep ink, one fluorescent orange, no gradients
- one-point street with a figure from behind
- buildings dissolve into dense wireframe
- scattered dots and rings
- one vertical orange sign for weight

Before you start, read the full breakdown (palette, type, layout, motion timing, rebuild steps; written in Chinese):
https://raw.githubusercontent.com/s045pd/awesome-ai-art/main/notes/017-drugondragon-riso-wireframe-ink-dot-city.md

Keep the traits, but use my own subject, copy and brand. Do not reproduce the original artwork or logos.
```

Twelve of the 33, each linked to its breakdown and its author:

<table>
<tr>
<td width="25%" valign="top"><a href="notes/005-penguin-mountain-snowy-isometric.md"><img src="docs/media/case-005.jpg" alt="Penguin Mountain: snowy island miniature"></a><br><b><a href="notes/005-penguin-mountain-snowy-isometric.md">Penguin Mountain: snowy island miniature</a></b><br><a href="https://x.com/threejs/status/2133757307129577736">@threejs</a></td>
<td width="25%" valign="top"><a href="notes/008-moji-dance-flat-ink-jelly-hanzi.md"><img src="docs/media/case-008.jpg" alt="moji.dance: jelly Hanzi"></a><br><b><a href="notes/008-moji-dance-flat-ink-jelly-hanzi.md">moji.dance: jelly Hanzi</a></b><br><a href="https://x.com/pierscowburn/status/2133507338032275471">@pierscowburn</a></td>
<td width="25%" valign="top"><a href="notes/017-drugondragon-riso-wireframe-ink-dot-city.md"><img src="docs/media/case-017.jpg" alt="Riso wireframe city"></a><br><b><a href="notes/017-drugondragon-riso-wireframe-ink-dot-city.md">Riso wireframe city</a></b><br><a href="https://x.com/DRUGONDRAGON/status/2134985987667484900">@DRUGONDRAGON</a></td>
<td width="25%" valign="top"><a href="notes/010-longgrass-cobalt-engraving-footer.md"><img src="docs/media/case-010.jpg" alt="Longgrass: cobalt engraving footer"></a><br><b><a href="notes/010-longgrass-cobalt-engraving-footer.md">Longgrass: cobalt engraving footer</a></b><br><a href="https://x.com/amananimates/status/2133703488819675410">@amananimates</a></td>
</tr>
<tr>
<td width="25%" valign="top"><a href="notes/003-threejs-crossroad-snowy-isometric.md"><img src="docs/media/case-003.jpg" alt="Crossroad: isometric city on a snowy night"></a><br><b><a href="notes/003-threejs-crossroad-snowy-isometric.md">Crossroad: isometric city on a snowy night</a></b><br><a href="https://x.com/threejs/status/2131387400308072508">@threejs</a></td>
<td width="25%" valign="top"><a href="notes/014-pulkit-kudiwal-cartoon-retro-pop-bot-ad.md"><img src="docs/media/case-014.jpg" alt="Grok Bot: cartoon retro pop ad"></a><br><b><a href="notes/014-pulkit-kudiwal-cartoon-retro-pop-bot-ad.md">Grok Bot: cartoon retro pop ad</a></b><br><a href="https://x.com/pulkit_kudiwal/status/2133572122815746116">@pulkit_kudiwal</a></td>
<td width="25%" valign="top"><a href="notes/002-allo-friendly-type-stickers.md"><img src="docs/media/case-002.jpg" alt="Allo: friendly rounded type and stickers"></a><br><b><a href="notes/002-allo-friendly-type-stickers.md">Allo: friendly rounded type and stickers</a></b><br><a href="https://x.com/thecuvii/status/2131573035908133036">@thecuvii</a></td>
<td width="25%" valign="top"><a href="notes/011-heydamir-satirical-photoreal-app-icons.md"><img src="docs/media/case-011.jpg" alt="Satirical photoreal app icons"></a><br><b><a href="notes/011-heydamir-satirical-photoreal-app-icons.md">Satirical photoreal app icons</a></b><br><a href="https://x.com/heydamir/status/2133579385357647890">@heydamir</a></td>
</tr>
<tr>
<td width="25%" valign="top"><a href="notes/013-polymetai-halftone-wave-palette-cards.md"><img src="docs/media/case-013.jpg" alt="Polymet: halftone wave palettes"></a><br><b><a href="notes/013-polymetai-halftone-wave-palette-cards.md">Polymet: halftone wave palettes</a></b><br><a href="https://x.com/polymetai/status/2133610446536011896">@polymetai</a></td>
<td width="25%" valign="top"><a href="notes/009-ethanm876-stickman-faceless-comedy.md"><img src="docs/media/case-009.jpg" alt="Stickman comedy shorts"></a><br><b><a href="notes/009-ethanm876-stickman-faceless-comedy.md">Stickman comedy shorts</a></b><br><a href="https://x.com/ethanm876/status/2133591113776967974">@ethanm876</a></td>
<td width="25%" valign="top"><a href="notes/S13-viticci.md"><img src="docs/media/case-S13.jpg" alt="Vintage radio in brushed metal"></a><br><b><a href="notes/S13-viticci.md">Vintage radio in brushed metal</a></b><br><a href="https://x.com/viticci/status/2131435205890281683">@viticci</a></td>
<td width="25%" valign="top"><a href="notes/015-fromultraviolet-misty-town-gothic-fog-storybook.md"><img src="docs/media/case-015.jpg" alt="Misty Town: gothic fog storybook"></a><br><b><a href="notes/015-fromultraviolet-misty-town-gothic-fog-storybook.md">Misty Town: gothic fog storybook</a></b><br><a href="https://x.com/FromUltraViolet/status/2134251523110752377">@FromUltraViolet</a></td>
</tr>
</table>

## One teapot, twelve shaders

Every picture below is the same 3D model, drawn in real time by one short GLSL file. There is one for each category in the library, all MIT, with no dependencies. Click one to see it move.

<table>
<tr>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/#style=ui-micro-interactions"><img src="docs/media/style-ui-micro-interactions.jpg" alt="Springy dot grid"></a><br><b>Springy dot grid</b><br>UI micro-interactions<br><a href="shaders/ui-micro-interactions.glsl">GLSL</a> · 423 references</td>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/#style=editorial-typography"><img src="docs/media/style-editorial-typography.jpg" alt="Built from letters"></a><br><b>Built from letters</b><br>Editorial &amp; typography<br><a href="shaders/editorial-typography.glsl">GLSL</a> · 31 references</td>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/#style=retro-os-pixel"><img src="docs/media/style-retro-os-pixel.jpg" alt="1-bit desktop"></a><br><b>1-bit desktop</b><br>Retro OS &amp; pixel<br><a href="shaders/retro-os-pixel.glsl">GLSL</a> · 590 references</td>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/#style=landing-portfolio-showcase"><img src="docs/media/style-landing-portfolio-showcase.jpg" alt="Cobalt copperplate"></a><br><b>Cobalt copperplate</b><br>Landing pages &amp; portfolios<br><a href="shaders/landing-portfolio-showcase.glsl">GLSL</a> · 597 references</td>
</tr>
<tr>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/#style=motion-graphics-ads"><img src="docs/media/style-motion-graphics-ads.jpg" alt="Saturday-morning pop"></a><br><b>Saturday-morning pop</b><br>Motion graphics &amp; ads<br><a href="shaders/motion-graphics-ads.glsl">GLSL</a> · 633 references</td>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/#style=webgl-shaders-3d"><img src="docs/media/style-webgl-shaders-3d.jpg" alt="Thin-film chrome"></a><br><b>Thin-film chrome</b><br>WebGL, shaders &amp; 3D<br><a href="shaders/webgl-shaders-3d.glsl">GLSL</a> · 451 references</td>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/#style=print-halftone-dither"><img src="docs/media/style-print-halftone-dither.jpg" alt="Three-ink risograph"></a><br><b>Three-ink risograph</b><br>Print, halftone &amp; dither<br><a href="shaders/print-halftone-dither.glsl">GLSL</a> · 60 references</td>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/#style=skeuomorphic-tactile"><img src="docs/media/style-skeuomorphic-tactile.jpg" alt="Brushed aluminium"></a><br><b>Brushed aluminium</b><br>Skeuomorphic &amp; tactile<br><a href="shaders/skeuomorphic-tactile.glsl">GLSL</a> · 372 references</td>
</tr>
<tr>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/#style=icons-brand-creative-coding"><img src="docs/media/style-icons-brand-creative-coding.jpg" alt="Rippling contours"></a><br><b>Rippling contours</b><br>Icons, brand &amp; creative coding<br><a href="shaders/icons-brand-creative-coding.glsl">GLSL</a> · 480 references</td>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/#style=app-saas-ui"><img src="docs/media/style-app-saas-ui.jpg" alt="Soft clay"></a><br><b>Soft clay</b><br>App &amp; SaaS UI<br><a href="shaders/app-saas-ui.glsl">GLSL</a> · 723 references</td>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/#style=game-ui-hud-art"><img src="docs/media/style-game-ui-hud-art.jpg" alt="Scanner wireframe"></a><br><b>Scanner wireframe</b><br>Game UI &amp; HUD<br><a href="shaders/game-ui-hud-art.glsl">GLSL</a> · 418 references</td>
<td width="25%" valign="top"><a href="https://s045pd.github.io/awesome-ai-art/#style=isometric-miniature-toon"><img src="docs/media/style-isometric-miniature-toon.jpg" alt="Toy diorama"></a><br><b>Toy diorama</b><br>Isometric &amp; toon miniatures<br><a href="shaders/isometric-miniature-toon.glsl">GLSL</a> · 249 references</td>
</tr>
</table>

Each style is a single function, `vec3 style(vec2 p)`. It receives the teapot's normals, depth, outline and shadow from [`_common.glsl`](shaders/_common.glsl) and returns a colour. Feed it the same buffers from your own mesh and the styles carry over.

## Use the data

The library is one JSON object per line in [`styles.jsonl`](styles.jsonl), with the same rows in [`styles.csv`](styles.csv).

```bash
curl -LO https://raw.githubusercontent.com/s045pd/awesome-ai-art/main/styles.jsonl
```

Halftone and dither work with more than 1,000 likes:

```bash
jq -r 'select(.category == "print-halftone-dither" and .likes > 1000) | "\(.likes)\t@\(.author_handle)\t\(.url)"' styles.jsonl
```

| Field | What it holds |
|---|---|
| `author_handle`, `author_name`, `url` | who made it and the original post |
| `category` | one of the 12 categories above |
| `media_type`, `media_urls`, `demo_urls` | image, video or GIF, plus any linked demo |
| `likes`, `bookmarks`, `reposts`, `views` | engagement when it was collected |
| `text`, `created_at` | the post itself |
| `notes`, `title`, `tags` | only on the 33 entries with a breakdown |

Everything here passed one test: could it be made with code? Live action, photography, film stills and physical objects were filtered out. The full rules are in [LIBRARY.md](LIBRARY.md) (Chinese).

<details>
<summary><b>Run the gallery locally</b></summary>

<br>

The repository holds about 270 MB of video and image references. The first build also re-encodes the videos, which takes several minutes. Later builds reuse them and finish in seconds.

```bash
pip install markdown pillow
```

```bash
python gallery-site/build.py
```

```bash
python -m http.server -d gallery-site/_site 8000
```

You also need `ffmpeg`. To redraw the images in this README from the shaders, run `node gallery-site/render-media.js` (needs Playwright).

</details>

## Contribute

- **Suggest a style.** [Open an issue](https://github.com/s045pd/awesome-ai-art/issues/new) with a link to the original post and one line on why it can be built in code.
- **Take one apart.** Add a Markdown file to [`notes/`](notes), point to it from the entry in `styles.jsonl`, and give it an English title and traits in [`breakdowns.json`](gallery-site/breakdowns.json).
- **Redraw the teapot.** Improve a shader in [`shaders/`](shaders), or send a better one for its category.

If a style here saved you an evening, a star helps the next person find it.

## SkillBay

[SkillBay](https://skillbay.dev) is a library of agent skills you can try first, for Claude Code, Codex, Cursor and other coding agents. It covers web design, three.js 3D scenes, WebGL shaders, Canvas generative art, video and motion.

- 🏠 Website: https://skillbay.dev
- 🧩 All skills: [skillbay.dev/skills](https://skillbay.dev/skills)
- 🧊 three.js collection: [skillbay.dev/collections/three-js](https://skillbay.dev/collections/three-js) · WebGL & shaders: [skillbay.dev/collections/webgl-shaders](https://skillbay.dev/collections/webgl-shaders)
- ▶️ YouTube: [youtube.com/@SkillBayDev](https://www.youtube.com/@SkillBayDev)

## Credits and licence

Code, shaders and notes are [MIT](LICENSE). Images and videos belong to the artists who made them and are indexed here for study. If your work is here and you would rather it was not, [open an issue](https://github.com/s045pd/awesome-ai-art/issues/new) and it will be removed.

The teapot is Martin Newell's, from the University of Utah, 1975. Fonts in the gallery are under the [SIL Open Font License](gallery-site/fonts/OFL.txt).
