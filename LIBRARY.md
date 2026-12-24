# X 风格库说明：收录标准与清洗方法

- **当前条数**：统一后的 X 风格库共 **5,028 条**（见 [`styles.jsonl`](./styles.jsonl) / [`styles.csv`](./styles.csv)），其中 34 条附有详细拆解笔记（见 [`notes/`](./notes/)）。
- **原始清洗时间**：2026-12-21 18:44 JST
- **清洗后条数**：**4,994 条**（2026-12-21 去重前为 5,231 条，去掉 237 条重复：跨标签页重复 4 条 + 同图/同缩略图/同内容重复 233 条；去重前备份保留在本地原始资料中，不随本仓库发布；清洗前 10,335 条；原始未过滤数据备份保留在本地，不随本仓库发布）
- **点赞统计**：最高 **383,410** ｜ 中位数 **363** ｜ 均值 **1,348**
- **媒体类型**：photo 2,876 · video 2,083 · animated_gif 272
- **收录标准**：只保留**能用代码实现**的视觉/美术风格——HTML/CSS、SVG、Canvas、WebGL/GLSL/Shader、Three.js、p5.js/生成艺术、UI 与微动效、复古 OS/像素/ASCII/半调/抖动、等距/体素/低多边形/卡通 3D、游戏 UI/HUD、Bento/拟物/玻璃拟态/粗野主义网页与 App 设计、动态字体、矢量/程序化动态图形等。
- **排除标准**：真人实拍、自拍、人像、口播、真人电影/剧集画面、明星/时尚/街头摄影、新闻/政治/体育、梗图、实体手工/硬件产品照片、博物馆藏品照片、院线动画工作室宣传画面，以及没有代码可实现风格证据的条目。

## 清洗方法

1. 作者排除：整号剔除以电影/真人影像/摄影/院线动画/实体硬件/博物馆藏品为主的账号（Criterion、A24、archillect、Pixar、SonyAnimation、LAIKAStudios、GhibliUSA、aardman、GKIDSfilms、SpiderVerse、nothing、analogue、daylightco、MondoNews、Tate、MuseumModernArt、PublicDomainRev、ArchDaily、dezeen、70sscifiart、colossal、CartoonSaloon、presentcorrect 等），以及以手绘数字绘画为主的 Procreate。
2. 画面判定：对每条缩略图做 YuNet 人脸检测 + CLIP（ViT-B-32）分类，剔除真人、摄影、写实照片类画面；检测到人脸且画面偏写实、又不是界面截图的也剔除。
3. 正向证据：保留的条目必须有代码可实现风格的正向信号（界面/UI、平面图形、像素、3D 渲染、Shader 等 CLIP 分数），否则剔除。
4. 文本与来源：剔除院线/海报档案类检索来源，以及含 trailer、premiere、interview、podcast 等影视活动词且非界面的条目。
5. 人工目检：对清洗后按点赞排序的前 120 条生成 4 张拼图逐张目检，剔除漏网的模糊照片、服装商品图、真人人像、eBay 硬件照片、真人视频帧、实体印刷品照片、含明星照片的网页截图、硬件渲染图。

清洗脚本保留在本地原始资料中，不随本仓库发布。

## 一、点赞层级分布

| 点赞区间 | 条数 | 占比 |
| --- | ---: | ---: |
| ≥ 5,000 赞 | 172 | 3.3% |
| 1,000 – 4,999 赞 | 955 | 18.3% |
| 500 – 999 赞 | 947 | 18.1% |
| 200 – 499 赞 | 1,800 | 34.4% |
| 100 – 199 赞 | 1,357 | 25.9% |

## 二、视觉分类汇总（清洗前 → 清洗后）

| 分类 Key | 中文名称 | 清洗前 | 清洗后 | 中位赞 | 最高赞 | 覆盖方向 |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| `app-saas-ui` | App / SaaS 界面设计 | 969 | 731 | 385 | 37,581 | 移动端消费级产品、桌面工具、AI/效率仪表盘与暗黑/极简界面 |
| `motion-graphics-ads` | 动态图形与产品宣传片 | 1,839 | 655 | 418 | 282,582 | After Effects 动效、品牌发布短片、商业 2D/3D 动画与动态视觉 |
| `retro-os-pixel` | 复古 OS / 像素 / 怀旧界面 | 812 | 631 | 841 | 383,410 | 经典 Mac/Win95、像素艺术、Game Boy/Playdate、CRT 终端与复古网页 |
| `landing-portfolio-showcase` | 落地页 / 作品集与品牌官网 | 683 | 630 | 355 | 31,066 | Awwwards/Godly/FWA 级互动官网、滚动叙事、Hero 与 Footer 工艺 |
| `game-ui-hud-art` | 独立游戏美术与 HUD 界面 | 660 | 507 | 338 | 162,887 | 风格化独立游戏美术、游戏 UI/HUD、手绘/水彩/赛博朋克游戏视觉 |
| `icons-brand-creative-coding` | 图标 / 品牌视觉与创意编程 | 542 | 479 | 163 | 12,374 | App 图标工艺、品牌视觉系统、p5.js/TouchDesigner 生成艺术与数据可视化 |
| `webgl-shaders-3d` | WebGL / Shader / 交互 3D | 602 | 458 | 308 | 188,888 | Three.js、R3F、WebGPU、GLSL 着色器、流体粒子与实时 3D |
| `ui-micro-interactions` | UI 微动效与设计工程 | 476 | 431 | 356 | 14,657 | 弹簧物理、微交互、CSS/SwiftUI/Framer/Rive 动效与设计工程 |
| `skeuomorphic-tactile` | 拟物硬件与触感交互 | 1,245 | 375 | 561 | 35,261 | 工业硬件皮肤、拉丝金属、实体旋钮按键、Teenage Engineering/Braun 与触感微拟物 |
| `isometric-miniature-toon` | 等距 3D / 微缩场景 / 卡通渲染 | 486 | 252 | 349 | 39,816 | Spline/Blender 等距微缩、三渲二卡通着色、低多边形与风格化 3D 世界 |
| `print-halftone-dither` | 印刷 / 半调 / 抖动 / 纹理 | 1,109 | 56 | 264 | 44,051 | Risograph、半调网点、1-bit 抖动、ASCII、版画与纸墨质感 |
| `editorial-typography` | 编辑排版与字体设计 | 912 | 26 | 164 | 905 | 瑞士网格、海报杂志版式、可变字体、动态排版与品牌出版物 |

## 三、各大类最高赞代表作（Top 5，清洗后）

### App / SaaS 界面设计（`app-saas-ui`，共 731 条）

1. **@figma**（37,581 赞 · video）— Otto has been released in San Francisco ❤️ this post to see what happens at #Config2025 ht → [查看原帖](https://x.com/figma/status/1918334711501402281)
2. **@figma**（11,819 赞 · video）— https://t.co/2U8VtgYU3S → [查看原帖](https://x.com/figma/status/1933624715714965947)
3. **@figma**（9,187 赞 · video）— Tomorrow https://t.co/Gy0kohC9uP → [查看原帖](https://x.com/figma/status/1945513823949222239)
4. **@figma**（8,326 赞 · video）— Introducing Figma Sites Take your designs straight to the web. With code and AI coming soo → [查看原帖](https://x.com/figma/status/1920156302090908143)
5. **@figma**（7,848 赞 · video）— Smile for #Config2024 https://t.co/VTVfofI7cd → [查看原帖](https://x.com/figma/status/1805765955961933990)

### 动态图形与产品宣传片（`motion-graphics-ads`，共 655 条）

1. **@Kurz_Gesagt**（282,582 赞 · photo）— 🪦✌🦆 @duolingo https://t.co/JnYSSpsUMV → [查看原帖](https://x.com/Kurz_Gesagt/status/1889702410852925900)
2. **@Kurz_Gesagt**（78,311 赞 · photo）— Guess we're the most famous birds on this platform now, @duolingo https://t.co/Do5xd97mlO → [查看原帖](https://x.com/Kurz_Gesagt/status/1683513237864689664)
3. **@Kurz_Gesagt**（22,614 赞 · photo）— AI-generated content is flooding the internet, from videos and music to news and books. On → [查看原帖](https://x.com/Kurz_Gesagt/status/1975562467259416709)
4. **@Kurz_Gesagt**（9,392 赞 · photo）— Full honesty: today we’re playing Silksong. But on September 10th, it’s Star Birds time. ✨ → [查看原帖](https://x.com/Kurz_Gesagt/status/1963628172873785362)
5. **@beeple**（7,461 赞 · photo）— up and to the right one last time ✨ https://t.co/MissMLlLib → [查看原帖](https://x.com/beeple/status/2127910781245169673)

### 复古 OS / 像素 / 怀旧界面（`retro-os-pixel`，共 631 条）

1. **@1041uuu**（383,410 赞 · photo）— https://t.co/cquLJBMOxU → [查看原帖](https://x.com/1041uuu/status/1805553336596189383)
2. **@1041uuu**（102,919 赞 · photo）— https://t.co/MCLboDOLib → [查看原帖](https://x.com/1041uuu/status/1806647779848327323)
3. **@1041uuu**（87,285 赞 · photo）— https://t.co/POEKIFFFWF → [查看原帖](https://x.com/1041uuu/status/1760946541035127180)
4. **@1041uuu**（59,625 赞 · animated_gif）— 通用口 https://t.co/TCo8ga8Kez → [查看原帖](https://x.com/1041uuu/status/1728006610382209287)
5. **@1041uuu**（50,635 赞 · animated_gif）— 好きな道 https://t.co/1C3XaTCPB4 → [查看原帖](https://x.com/1041uuu/status/1931657341390528547)

### 落地页 / 作品集与品牌官网（`landing-portfolio-showcase`，共 630 条）

1. **@WebDesignMuseum**（31,066 赞 · photo）— Most viewed videos on YouTube December 22, 2006 #InternetHistory https://t.co/eJG2PqTKHX → [查看原帖](https://x.com/WebDesignMuseum/status/2003123361505821161)
2. **@WebDesignMuseum**（19,412 赞 · photo）— Windows XP Christmas theme in 2004 https://t.co/1PT46HiHvX → [查看原帖](https://x.com/WebDesignMuseum/status/2003833038413906115)
3. **@WebDesignMuseum**（9,481 赞 · photo）— Nintendo GameCube Windows XP Theme https://t.co/CVvtE2DXlH → [查看原帖](https://x.com/WebDesignMuseum/status/1943785579612692830)
4. **@WebDesignMuseum**（7,605 赞 · photo）— YouTube - PlayStation's Channel in 2011 #WebDesignHistory https://t.co/2zNbpv0zSN → [查看原帖](https://x.com/WebDesignMuseum/status/1923431310044913781)
5. **@WebDesignMuseum**（7,379 赞 · photo）— Valve website in 2005 #WebDesignHistory https://t.co/JoTO3h573S → [查看原帖](https://x.com/WebDesignMuseum/status/1979934430639648991)

### 独立游戏美术与 HUD 界面（`game-ui-hud-art`，共 507 条）

1. **@SupergiantGames**（162,887 赞 · photo）— We’re deeply honored that HADES II is in the running for Game of the Year and more at #The → [查看原帖](https://x.com/SupergiantGames/status/1999142254985068729)
2. **@TeamCherryGames**（131,217 赞 · photo）— The countdown is on! Join us in 48 hours for a special announcement about Hollow Knight: S → [查看原帖](https://x.com/TeamCherryGames/status/1957812884773433667)
3. **@TeamCherryGames**（107,580 赞 · photo）— Team Cherry Holiday Sign-off! Hollow Knight: Silksong - Sea of Sorrow revealed, the origin → [查看原帖](https://x.com/TeamCherryGames/status/2000729751481409760)
4. **@TeamCherryGames**（96,591 赞 · photo）— Join us in 48 hours for Cherry Time! Get ready for a bunch of exciting announcements, plus → [查看原帖](https://x.com/TeamCherryGames/status/2125605693499789622)
5. **@TeamCherryGames**（78,932 赞 · photo）— Hollow Knight: Silksong - Sea of Sorrow is available now, free for all players! Journey to → [查看原帖](https://x.com/TeamCherryGames/status/2131404145978659163)

### 图标 / 品牌视觉与创意编程（`icons-brand-creative-coding`，共 479 条）

1. **@zachlieberman**（12,374 赞 · photo）— really simple but it vibrates https://t.co/AHUXKzjJ6t → [查看原帖](https://x.com/zachlieberman/status/1985420616460013935)
2. **@iquilezles**（4,373 赞 · video）— Here's some cute bounding box functions for 2D shapes. A link to a longer list in the next → [查看原帖](https://x.com/iquilezles/status/1990668080897487250)
3. **@Gavmn**（3,081 赞 · photo）— the iOS dock should shrink to fit the number of apps in it https://t.co/xWOkuhmP6g → [查看原帖](https://x.com/Gavmn/status/2082684629832884302)
4. **@Shadertoy**（2,961 赞 · video）— The new Shader of the Week is '20240331_Brainfiller' by 0b5vr : https://t.co/ON6W3ACg8f ht → [查看原帖](https://x.com/Shadertoy/status/2008447389074681986)
5. **@beesandbombs**（2,060 赞 · animated_gif）— :) https://t.co/Es0vlGAKaf → [查看原帖](https://x.com/beesandbombs/status/2045176486211027387)

### WebGL / Shader / 交互 3D（`webgl-shaders-3d`，共 458 条）

1. **@Acerola_t**（188,888 赞 · video）— here's an actual real time realistic 3D ocean simulation I wrote a few years ago without A → [查看原帖](https://x.com/Acerola_t/status/2024771196492091666)
2. **@Blender**（11,412 赞 · photo）— Today is the Blender birthday again. Happy birthday to this 29 years young program! #b3d h → [查看原帖](https://x.com/Blender/status/1609872893277605888)
3. **@Blender**（10,986 赞 · photo）— Today 20 years ago, Blender became open source. Bringing Freedom to Create for everyone, f → [查看原帖](https://x.com/Blender/status/1580582619414409224)
4. **@Acerola_t**（7,577 赞 · photo）— everyone keeps spreading misinformation about epic games layoffs saying they laid off 1000 → [查看原帖](https://x.com/Acerola_t/status/2130879517103432028)
5. **@Acerola_t**（7,295 赞 · photo）— When Knockout City ended service in 2023 a version was released on PC for players to host  → [查看原帖](https://x.com/Acerola_t/status/2067042453648211974)

### UI 微动效与设计工程（`ui-micro-interactions`，共 431 条）

1. **@jh3yy**（14,657 赞 · video）— context-aware css card glow/shine effect 👨‍🍳 the trick: duplicate and scale the icon. tran → [查看原帖](https://x.com/jh3yy/status/1992003440579662211)
2. **@jh3yy**（5,908 赞 · video）— state-aware product cards 💡 slept on posting my take w/ view transitions 🧑‍🍳 https://t.co/ → [查看原帖](https://x.com/jh3yy/status/2002530863121400160)
3. **@samhenrigold**（5,649 赞 · photo）— idek what opsec level this is https://t.co/vAVGRgdE69 → [查看原帖](https://x.com/samhenrigold/status/2127182285405634679)
4. **@benjitaylor**（4,380 赞 · video）— brb, just adding work experience to my 𝕏 profile https://t.co/G92sJAHuae → [查看原帖](https://x.com/benjitaylor/status/2125049706644705283)
5. **@jh3yy**（4,314 赞 · video）— playin' with stickers again 🕹️ different materials, sounds, wear marks via css or webgl 🧑‍ → [查看原帖](https://x.com/jh3yy/status/2113040509966905792)

### 拟物硬件与触感交互（`skeuomorphic-tactile`，共 375 条）

1. **@BasicAppleGuy**（35,261 赞 · photo）— iOS 26 is here! https://t.co/M7hXjtKGgk → [查看原帖](https://x.com/BasicAppleGuy/status/1967640870444020090)
2. **@BasicAppleGuy**（10,794 赞 · photo）— Tim Cook's Community Letter https://t.co/vxVonwmn0u → [查看原帖](https://x.com/BasicAppleGuy/status/2046340223785959511)
3. **@BasicAppleGuy**（7,595 赞 · video）— Fighting for my life trying to drag an icon into a folder... https://t.co/AbtGabIMK1 → [查看原帖](https://x.com/BasicAppleGuy/status/1927005534693036540)
4. **@BasicAppleGuy**（6,186 赞 · photo）— I really miss Launchpad for macOS... https://t.co/ziyZYoggZ4 → [查看原帖](https://x.com/BasicAppleGuy/status/1967957346191282345)
5. **@BasicAppleGuy**（5,589 赞 · photo）— Cosmic Orange MacBook Air 🟠 https://t.co/tgBkXy8GHM → [查看原帖](https://x.com/BasicAppleGuy/status/1971316054820520413)

### 等距 3D / 微缩场景 / 卡通渲染（`isometric-miniature-toon`，共 252 条）

1. **@DillonGoo**（39,816 赞 · photo）— Given the latest developments, I'm seriously interested in acquiring @OfficialRWBY from @R → [查看原帖](https://x.com/DillonGoo/status/1765562185990762798)
2. **@Blender**（10,600 赞 · photo）— Happy birthday, Blender! 🎂 Today, your own 3D software turns 2⁵! Here's to many more years → [查看原帖](https://x.com/Blender/status/2007071812451016941)
3. **@Blender**（9,476 赞 · photo）— Welcome @ArrowheadGS as a Corporate Gold sponsor of the Blender Foundation’s Development F → [查看原帖](https://x.com/Blender/status/2018716124322361484)
4. **@Blender**（6,599 赞 · video）— Here's a little sneak peek of the ongoing Android support project, for those who want to s → [查看原帖](https://x.com/Blender/status/2085758910376366198)
5. **@KenneyNL**（5,484 赞 · photo）— The most popular game in the Epic AI MegaJam was made without the use of AI. Hilarious, I  → [查看原帖](https://x.com/KenneyNL/status/2122797754728812680)

### 印刷 / 半调 / 抖动 / 纹理（`print-halftone-dither`，共 56 条）

1. **@FreyaHolmer**（44,051 赞 · video）— been feeling kinda stressed lately so I made a little prototype is this anything https://t → [查看原帖](https://x.com/FreyaHolmer/status/2033942518895628485)
2. **@etiennejcb**（6,808 赞 · video）— https://t.co/r8RuOOFGcF → [查看原帖](https://x.com/etiennejcb/status/2062238832712372659)
3. **@FreyaHolmer**（6,217 赞 · video）— movement in non-euclidean quaternionic space https://t.co/JO2wawtX7P → [查看原帖](https://x.com/FreyaHolmer/status/2079718937235783937)
4. **@FreyaHolmer**（3,167 赞 · photo）— cool to be running a @discord server with 10,000 people that someone brigades in order to  → [查看原帖](https://x.com/FreyaHolmer/status/2078154542219174005)
5. **@etiennejcb**（2,011 赞 · video）— One with more balls (someone may have done this before). → https://t.co/NKbhgqsaFf https:/ → [查看原帖](https://x.com/etiennejcb/status/2094490124964761943)

### 编辑排版与字体设计（`editorial-typography`，共 26 条）

1. **@itsnicethat**（905 赞 · photo）— What does it take to design for 3 billion? We caught up with @Instagram’s design team to u → [查看原帖](https://x.com/itsnicethat/status/2089389319718891732)
2. **@itsnicethat**（727 赞 · video）— Today, @Instagram unveils its first major brand refresh over 10 years. We go behind the sc → [查看原帖](https://x.com/itsnicethat/status/2087951018260676814)
3. **@LocomotiveMTL**（565 赞 · video）— The long due update to our locomotive-scroll library is finally here. Now built on top of  → [查看原帖](https://x.com/LocomotiveMTL/status/2013993927435505915)
4. **@OHnoTypeCo**（442 赞 · photo）— New fonts: FOREVS: https://t.co/uVW4eNWpV8 https://t.co/9bSvJkJUYD → [查看原帖](https://x.com/OHnoTypeCo/status/1765074009774022871)
5. **@abduzeedo**（428 赞 · photo）— Those giant 76s are so good. Molnár Péter made a poster series about his birth year, 1976, → [查看原帖](https://x.com/abduzeedo/status/2133263390433030240)

## 四、清洗后主要作者（Top 25）

| 作者 | 条数 |
| --- | ---: |
| @Kurz_Gesagt | 555 |
| @devolverdigital | 388 |
| @WebDesignMuseum | 375 |
| @BasicAppleGuy | 342 |
| @figma | 256 |
| @1041uuu | 248 |
| @NotionHQ | 246 |
| @Acerola_t | 234 |
| @VisualCap | 216 |
| @pontusab | 199 |
| @60fpsdesign | 197 |
| @zachlieberman | 164 |
| @jh3yy | 156 |
| @linear | 146 |
| @threejs | 133 |
| @playdate | 102 |
| @KenneyNL | 102 |
| @Kirokaze | 94 |
| @BlenderStudio_ | 80 |
| @saint11 | 67 |
| @Flighty | 58 |
| @Blender | 57 |
| @SupergiantGames | 45 |
| @DillonGoo | 45 |
| @framer | 36 |


## 五、后续并入的详细拆解条目

2026-12-23 将此前单独整理的 17 份逐条拆解档案与 16 条前端视觉候选按帖子 ID / 规范化来源链接与上面的 4,994 条比对，没有重复，因此全部作为新条目并入，合计 5,027 条。这些条目的详细拆解笔记保存在 [`notes/`](./notes/)，本地预览素材保存在 [`assets/`](./assets/)。其中 2 条不是 X 来源（用户上传参考图、Instagram 帖子），同样收录在库中，`platform` 字段分别标为 `upload` 与 `instagram`。
