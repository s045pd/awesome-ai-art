# Case 003 — Crossroad：雪夜蓝调等距低多边形微缩城市 × 手绘印刷颗粒后处理

> ✅ **状态：已完成（含视频动态与音频复核）**。

## 1. 基本信息

| 项目 | 内容 |
|---|---|
| 编号 | 003 |
| 风格名称（暂定） | 雪夜蓝调等距微缩城市交通模拟：低多边形玩具车 + 暖黄窗光点缀 + 手绘/孔版印刷质感后处理（颗粒、毛边、线条抖动） |
| 来源链接 | https://x.com/threejs/status/2131387400308072508 |
| 帖子作者 | Three.js（@threejs），官方账号 |
| 发帖时间 | 2026-12-11 21:55（UTC+8） |
| 帖子全文 | 仅一个视频链接（无文字）：https://t.co/KNej0HCXPM → https://x.com/christmasxp/status/2131381136266072443/video/1 |
| 原始视频帖 | @christmasxp（ChristmasXP，"The ultimate #webgpu advent calendar made by digital artists"），2026-12-11 21:30（UTC+8）：「DAY 11: Nostalgic Christmas traffic sim in @threejs WebGPU. Enjoy crossroad politeness. Holiday gift by @mesqme 🎄🚗 👉 https://xmasxp.com/2026/11」 |
| 作品 | Crossroad — Christmas Experiments 2026，Day 11，作者 Misha Kiiatkin（@mesqme，https://mesq.me/） |
| 作品描述 | "A crossroad on Christmas Eve. Enjoy the drivers and their calm, polite manners. Make them panic or think about their lives so far." |
| 体验地址 | https://xmasxp.com/2026/11/ （实际作品页 https://xmasxp.com/experiments/11/ ，canonical https://xmasxp.com/2026/11/crossroad/） |
| 媒介类型 | 视频（1920×1080，约 35.8 秒，29.97fps，含 AAC 音轨）+ 可交互 WebGPU 网页 |
| 收录日期 | 2026-12-17 |

### 本地素材
- ./assets/003-threejs-crossroad-1920x1080.mp4 — 视频原片（最高码率 10.4 Mbps，已完成动态复核）
- ./assets/003-threejs-crossroad-preview.jpg — 视频封面帧（1200×675）
- ./assets/003-threejs-crossroad-linkcard.jpg — 原帖链接卡片图（1200×630，带「crossroad」标题）
- ./assets/003-threejs-crossroad-site-og.jpg — 作品 OG 图（1200×630）
- ./assets/003-threejs-crossroad-site-screenshot.png — 作品页无头浏览器截图（1600×900，标题画面）

## 2. 视觉特征拆解（静态画面）

### 2.1 整体风格定性
- 斜 45° 左右的**等距/轴测俯视**十字路口，微缩模型（diorama / miniature）感。
- **低多边形、玩具化**的车辆：黄色出租车、绿色/红色小车、白色厢货、校车式巴士、皮卡，车顶绑着圣诞树、礼物盒，部分车顶有积雪；圣诞老人开着红色小车。
- 街角有雪人、挂彩灯的圣诞树、路灯、长椅、信号灯、蓝紫色楼房与亮黄窗光。
- 全画面覆有**细颗粒 + 轻微纸纹**，边缘略带毛糙，整体像丝网/孔版印刷或手绘定格动画的质感；标题「crossroad」是圆润粗体、奶油白、边缘略粗糙的手写印刷字。
- 漂浮的小写白色短句（如 "is it the presents. or is it me."、"a little something from me."、"take your time"、"whenever you're ready"），是司机的「心声/对话」，带轻微投影。
- 白色小雪点散布全画面。

### 2.2 色彩系统（从线上代码提取的实际调色板）
- 基调：深蓝紫夜色。页面 theme-color #0b1548。
  - 路面 road #171B3B，深夜阴影/轮胎 rubber #080A28
  - 斑马线 mark #656FC0，人行道 pavement #4250B5，路缘 kerb #545EA6
  - 雪地 snow #818AC3，雪地阴影 snowShade #6D7ACD，雪泥 slush #434B89，冰 ice #3F60CB
  - 楼墙 walls：#672931、#766965、#2D419B、#0C4779、#777AAC、#3A328E、#6E473F、#446994、#5B325E、#6C6EBC、#5D1D20、#3F5CBA、#754F35、#235068
- 点缀暖色：窗户 window #FFC85A（变化 #FFB347、#FFDF9A），路灯 lamp #FFEEB4，刹车灯，转向灯。
- 车身 body：奶油 #FAF0DC、红 #F04A36、黄 #FFB829、青 #1F9A9A、蓝 #3550A0、粉 #F59AB0、绿 #2F8A5E、浅蓝 #8FD0F0、深红 #C8402A、紫 #8A62C8、近白 #F2F2F8、薄荷绿 #6FD0A8；出租车 taxi #FFC21A；礼物包装 wrap：#F04A36、#1FA8A0、#FFB829、#4A7FE0、#F59AB0、#FFF6E6、#8A62C8、#3AC0A8。
- 圣诞树 pine #1D6052 / pineLight #347368 / pineDark #104645。
- 后处理色调：paper #FFFFFF，亮部 lightTone #CCD4FF，暗部 shadeTone #5C66BC，阴影 shadowColor #080C3C（opacity .3）；文字 textColor #FFFDF6，文字描边 #0C0D1C；标题卡 cardPaper #E4E4E4，cardInk #11183B。
- 规律：**大面积低饱和蓝紫冷色做底，少量高饱和暖色（黄、红、奶油）做焦点**；冷暖对比营造圣诞夜的怀旧温暖。

### 2.3 材质 / 着色
- 模型为低多边形几何体（代码中大量使用圆柱、圆锥、二十面体等基础几何并合并为顶点色网格）。
- 着色为**自定义双色调卡通着色**（非真实光照）：以固定光方向 (.55, .75, −.36) 与法线点乘，减去 0.16 后在 shadeTone 与 lightTone 之间平滑过渡（过渡软度 toneSoftness .01，接近硬边两阶），再乘以物体本色。结果是干净的两阶明暗，类似平涂 + 阴影色偏蓝紫。
- 阴影为半透明深蓝投影（shadowOpacity .3）。

### 2.4 光影与氛围
- 夜晚但整体偏亮的蓝紫色调；窗户、车灯、路灯、圣诞树彩灯提供暖光点。
- 雪花：实例化小白片缓慢飘落并左右摆动（代码中 fall 2.2–4.4，size .07–.16）；汽车排气管与烟囱冒出白色小烟团。
- 怀旧、安静、幽默（司机互相礼让/内心吐槽）。

### 2.5 构图与节奏（静态）
- 十字路口居中，四条道路沿对角线方向延伸出画面；路口中央留出深色空地，适合放标题或两车对峙。
- 车辆沿各车道排队，疏密有节奏；街角道具（树、雪人、长椅）填充四角。
- 动态节奏详见第 4 节（低帧率定格感 + 碰撞弹性回弹 + 硬切镜头叙事 + 反差感弹出字幕）。

## 3. 复刻方案（技术拆解，基于线上打包代码静态分析）

### 3.1 技术栈
- **Three.js + WebGPURenderer**（WebGPU 优先，不可用时回退 WebGL2），开启 antialias。原帖文案明确 "in @threejs WebGPU"。
- 使用 **TSL 节点材质**（MeshBasicMaterial + colorNode）实现自定义着色。
- 正交相机 OrthographicCamera 做等距视角。

### 3.2 相机
- 正交相机，距离原点 240，俯仰角约 48°（pE = 48°）。
- 方位角随屏幕宽高比在 14°–45° 之间插值（hE = 14°，mE = 45°）；可视高度随宽高比在 36–60 之间夹取（基准 30 / 宽高比）。
- 鼠标移动带来轻微视差（方位 ±0.045 rad，俯仰 ±0.025 rad）。
- 像素比受限（上限约按像素总量缩放），保证性能。

### 3.3 几何与场景
- 低多边形模块化：道路十字 + 圆角街角 + 斑马线 + 人行道；楼房、松树、路灯、信号灯、雪人、长椅为道具。
- 车辆类型（代码标识）：hatch、mini、beetle、sedan、kei、taxi、van、truck、pickup、suv、bus、camper、crew 等；车顶载物：圣诞树 trees、礼物 gift、箱子 case、雪橇 sledge、滑雪板 skis、驯鹿 reindeer、行李箱 suitcases、盆栽 potted 等。
- 司机性格（代码标识）：plain、hothead、sunday、ditherer、saint；行为状态包括 polite/courtesy、giveWay、wave、panic、thinking、fuming、standoff、jam 等。
- 大量重复小物体（雪花、烟团）使用 InstancedMesh。

### 3.4 光照 / 着色
- 不依赖真实灯光，使用固定方向的双色调着色（见 2.3）：
  ```
  d = dot(normal, normalize(vec3(0.55, 0.75, -0.36))) - 0.16
  shade = mix(shadeTone #5C66BC, lightTone #CCD4FF, smoothstep around d)
  final = baseColor * shade
  ```
  （具体实现为 TSL：smoothstep 软度 .01。）
- 发光元素（窗户、车灯）直接用亮色本色，不乘阴影色。

### 3.5 后处理（风格关键）——手绘印刷颗粒通道
代码中的后处理参数（NC 配置）：
| 参数 | 值 | 作用 |
|---|---|---|
| wobble / wobbleScale | 1 / 58 | 低频扭曲，线条轻微弯曲 |
| jitter / jitterScale | 1.1 / 17 | 随时间变化的抖动 |
| fray / fraySize / frayStretch | 1.05 / .5 / 3 | 边缘毛糙、拉丝 |
| edgeLine / edgeWidth | −.11 / 1.5 | 由相邻像素色差提取的暗边线 |
| grain / grainSize | .195 / .5 | 颗粒噪点 |
| patchScale | 90 | 大块纸面斑驳 |
| specks / speckStrength / speckSize | .035 / .1 / 1.8 | 纸面斑点 |
| toneSoftness | .01 | 明暗过渡硬度 |
| shadowOpacity | .3 | 阴影浓度 |
| textFps / textRough / textPress | 5 / 1 / 3 | 文字以 5fps 抖动、粗糙边缘、压印感 |

- 「boil」动画：颗粒与抖动的噪声偏移按 **5fps** 更新（Gx = 5，Kx = 5），模拟手绘逐帧抖动（line boil）；文字层单独以 pencilShake 抖动并加粗糙描边。
- 流程：场景渲染到离屏纹理 → 全屏通道对采样坐标做 wobble + jitter + fray 偏移 → 边缘检测加深轮廓 → 乘颗粒/斑驳 → 合成纸色与文字 → 输出。

### 3.6 复刻步骤建议
1. Three.js WebGPURenderer + 正交相机，按 3.2 设角度。
2. 用基础几何拼低多边形城市与玩具车，全部顶点色/本色。
3. TSL 双色调着色，固定光方向，蓝紫阴影色。
4. 加实例化雪花、烟团。
5. 后处理加重：边缘毛糙 + 颗粒 + 5fps boil。
6. DOM 叠加圆润粗体奶油色小写文字（站点字体含 Fredoka、Sora、Roboto Mono，标题观感接近 Fredoka 一类圆体）。
7. 交通模拟逻辑（礼让、排队、恐慌）可后续按需实现。

### 3.7 AI 生图 Prompt（静态概念图）
```
isometric miniature city crossroad on a snowy Christmas Eve at night, orthographic top-down 3/4 view, cute low-poly toy-like cars queuing at the intersection, yellow taxis, red and green cars, white vans, Christmas trees and gift boxes tied on car roofs, Santa driving a small red car, snowmen, decorated pine trees with colorful fairy lights, street lamps, blue-violet apartment buildings with warm glowing yellow windows, deep indigo and periwinkle blue snow and roads, small white snowflakes everywhere, subtle risograph print grain and rough hand-drawn edges, tiny lowercase white captions floating above cars, nostalgic cozy holiday mood, no UI
```

## 4. 动态 / 视频部分（已完成视频复核）
- **半调网点阴影与路灯光晕**：视频实际呈现强烈的屏幕空间半调网点（screen-space halftone/dither）质感——车辆与建筑统一向左下方投射网点阴影，路灯在地面打出暖黄色圆形光晕并以网点衰减，网点相对屏幕固定，像覆了一层孔版印刷胶片。
- **低帧率定格与 Boiling 抖动**：整体呈步进低帧率（观感约 12–15fps）叠加 5fps 边缘抖动（line boil），所有车辆、路面和建筑边缘持续轻微蠕动，营造手绘定格动画（flipbook / claymation）手感。
- **车辆物理与碰撞弹性**：车辆平时匀速直行；一旦急刹、礼让停顿或追尾碰撞，不走写实物理，而是做**夸张卡通弹性回弹**（瞬间微压缩并回弹，类似玩具硬体碰撞）。
- **心声字幕的「反差萌」弹出**：全小写白色无阴影细像素感无衬线字，用一颗小白点锚定在对应车顶；**无淡入淡出，直接硬切弹出、停留 1–2 秒后干脆消失**。文案与画面形成强烈冷幽默反差（如紫卡车追尾校车时弹出 *"what a lovely surprise."*、*"after you, i insist."*；最终路口大堵车连环撞时满屏密集弹出 *"panic!"*、*"everything is fine."*、*"deep breaths."*）。
- **镜头与剪辑节奏**：正交等距视角锁死，靠**干脆的硬切（hard cuts）**在「十字路口全景」与「局部擦碰特写」间切换；从流畅车流逐步升级到 0:27 全景大瘫痪，0:30 戛然而止切到深蓝扁平顶视路口底图，淡入 `crossroad / click to start` 与 `merry christmas` 标题 UI。
- **飘雪与声音氛围**：大颗扁平纯白雪花沿固定斜角匀速飘落；配乐为略带忧郁的 Lo-Fi 八音盒圣诞旋律，碰撞时伴随闷响卡通音效与类似《动物森友会》的高频合成喃喃语音（blips）。

## 5. 适用场景与复刻注意事项
- 适用：节日互动页、品牌互动小游戏、产品发布动态视觉、微缩城市/交通主题展示、WebGPU 技术演示。
- 注意：
  - 风格成败在「蓝紫冷底 + 暖黄点缀」与「颗粒/毛边后处理」，干净的 3D 渲染会失去手作感。
  - 保持正交等距视角，透视相机会破坏微缩感。
  - 车辆与道具保持低多边形、圆润玩具比例，不要写实。
  - 作品版权归原作者 Misha Kiiatkin / XMASXP，复刻仅作风格参考。
