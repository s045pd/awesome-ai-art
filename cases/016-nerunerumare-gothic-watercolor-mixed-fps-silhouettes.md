# Case 016 — 雪夜等归人：微哥特水彩钢笔绘本 × 混帧率剪影微动效

> ✅ **状态：已完成（含动态复核）**。本档案基于视频封面帧、6 张原尺寸抽帧（0.2s / 2s / 4s / 6s / 8s / 8.9s）、1fps 拼图，以及对全部 217 帧做的逐帧差分分析写成；动态帧率结论来自逐帧像素差分。视频无音轨。

## 1. 基本信息

| 项目 | 内容 |
|---|---|
| 编号 | 016 |
| 风格名称 | 微哥特水彩钢笔绘本 × 混帧率剪影微动效（Whimsical Gothic Watercolor-Ink Storybook × Mixed-FPS Cut-out Loop）：灰蓝夜空大留白 + 弯月与粉彩水彩星云 + 铁艺螺旋路灯 + 雪地上纯黑剪影小魔女与黑猫低帧率踱步 + 平滑飘雪 |
| 来源链接 | https://x.com/nerunerumare/status/2134929367084208408 |
| 帖子作者 | NERU@デザフェスまた落ちた（@nerunerumare），简介 “This is my AIillustration experimentation ground.”，AI 插画实验账号 |
| 发帖时间 | 2026-12-21 17:30（UTC+9） |
| 帖子全文 | 「まだ帰ってこないかな〜🌙 まだかな〜🐈‍⬛ まだかな〜❄️」 + 视频 |
| 引用 / 原帖 | 无（非引用、非转帖） |
| 外链 | 无 |
| 媒介类型 | 竖版循环视频（720×1026，约 7:10，9.04 秒，24fps，H.264，无音轨） |
| 互动（抓取时） | 约 2.4k 浏览、241 赞、13 收藏 |
| 收录日期 | 2026-12-22 |
| 收录依据 | 站长 2026-12-22「登记并上线」；按「只收能用代码实现的美术风格」标准收录（同批的 @gizakdag 手绘巴黎厚涂不收） |

### 本地素材
- ./assets/016-nerunerumare-snow-night-720x1026.mp4 — 视频原片（9.04s，24fps，无音轨）
- ./assets/016-nerunerumare-snow-night-preview.jpg — 视频封面帧（1s，720×1026）
- ./assets/016-nerunerumare-snow-night-frame-0.2s.png — 抽帧 0.2s
- ./assets/016-nerunerumare-snow-night-frame-2s.png — 抽帧 2s
- ./assets/016-nerunerumare-snow-night-frame-4s.png — 抽帧 4s
- ./assets/016-nerunerumare-snow-night-frame-6s.png — 抽帧 6s（魔女与黑猫分开，黑猫独自在雪地上）
- ./assets/016-nerunerumare-snow-night-frame-8s.png — 抽帧 8s
- ./assets/016-nerunerumare-snow-night-frame-8.9s.png — 抽帧 8.9s（接近循环末尾）
- ./assets/016-nerunerumare-snow-night-contact-1fps.jpg — 1fps 缩略图拼版（5×2）

## 2. 视觉特征拆解（静态画面）

### 2.1 整体风格定性
- **题材**：雪夜，小魔女和黑猫在一盏铁艺路灯旁的雪地上来回踱步、等人归来（呼应帖子文案「还没回来吗」）。
- **风格归类**：微哥特 / 奇幻风的**水彩 + 钢笔绘本插画**。水彩晕染铺底，粗糙抖动的黑色钢笔排线勾边，全画幅覆盖冷压水彩纸纹理。
- **情绪**：安静、微微孤独又可爱，童话绘本感。

### 2.2 构图：竖版三段式
- **顶部**：左上弯月（奶油黄），中间一片粉彩水彩星云（青、蓝、紫、淡粉、米黄晕染，点缀四芒星闪光），右上一盏顶部卷成螺旋的铁艺路灯，灯罩透出暖光。
- **中部**：大面积灰蓝夜空留白，约占画面一半高度，只有零星飘落的雪花。
- **底部**：起伏的雪坡，魔女（尖帽、长发、斗篷）和黑猫的**纯黑剪影**站在雪线上，位置偏左，右侧是路灯杆。

### 2.3 配色（从 1s 帧采样）

| 用途 | HEX | 说明 |
|---|---|---|
| 夜空灰蓝（主体） | `#535E7A` / `#555D7B` / `#515E7B` | 中部留白区域主色，偏灰蓝紫 |
| 雪地 | `#AAA28E` / `#B4AF9F` / `#A2A697` | 偏暖的灰米 / 灰绿雪面，带水彩斑驳 |
| 弯月 | `#E6DAB6` | 奶油黄 |
| 星云青蓝 | `#708DB1` / `#8DA5B5` | 水彩星云里的青蓝色块 |
| 星云紫 | `#9788C6` | 星云里的淡紫色块 |
| 星云米黄 | `#C1A985` | 星云边缘的暖色晕染 |
| 路灯暖光 | `#DBC59F` / `#E6D1AC`（灯芯偏白 `#EEEBEA`） | 灯罩透光与周围柔光 |
| 黑猫青光（眼睛 / 胸口） | `#147C83` ～ `#2B9DA4`，亮部 `#54B8CE` | 黑猫身上唯一的高饱和发光色 |
| 剪影黑 | `#080505` | 魔女、黑猫、路灯铁艺 |

- **配色逻辑**：大面积低饱和灰蓝 + 暖米雪地打底，顶部用粉彩水彩增加梦幻感，暖黄灯光和黑猫的青色发光做两个小面积锚点。

### 2.4 材质 / 线条
- 水彩晕染：星云和雪地颜色边缘柔和、有渗化。
- 钢笔线：雪坡轮廓、路灯杆、剪影边缘是粗糙、抖动、粗细不均的黑色线，带排线。
- 纸纹：全画幅有水彩纸颗粒。

## 3. 动态 / 视频部分（逐帧差分复核）
- **混帧率是核心特征**：
  - 底部剪影（魔女、黑猫）的姿态**主要每 3 帧更换一次**。在 24fps 源片里，相邻两次明显姿态变化的间隔以 3 帧为主（统计到 54 次间隔为 3 帧），即约 **8fps 的定格步进**，走路动作一顿一顿，像剪纸 / 逐帧手绘动画。
  - 雪花在相邻帧之间持续位移，呈 **24fps 平滑飘落**；前景雪花更大、更虚（景深虚化），后景雪花小而清晰，形成两层视差。
  - 顶部星云有轻微的呼吸式明暗闪烁。
- **动作**：魔女和黑猫在雪线上左右踱步，有时分开（如 6s 帧黑猫独自在画面中部），朝向会转身；镜头固定不动。
- **声音**：无音轨。

## 4. 复刻方案（代码实现）
1. **底图**：一张静态水彩背景（弯月、星云、路灯、雪坡、夜空），可用 AI 生图或手绘导出；或用 SVG 画弯月、路灯和雪坡，星云用多层大半径模糊的径向渐变色块叠加。
2. **剪影角色**：SVG 或 PNG 精灵表，准备魔女和黑猫左右走的 4–8 帧循环；用 CSS `animation: walk 1s steps(8) infinite` 或 JS 每 125ms 切一帧，得到 8fps 定格感；位移用 `translateX` 做左右往返，转身用 `scaleX(-1)`。
3. **双层飘雪**：HTML5 Canvas（或 CSS 粒子）两层：后景小雪花慢速、清晰；前景大雪花快速、`filter: blur(2px)`，按 24–30fps 用 `requestAnimationFrame` 更新。
4. **发光锚点**：路灯灯罩和黑猫眼睛 / 胸口用 CSS `filter: drop-shadow()` 或 Canvas `shadowBlur` 加柔光，可叠加缓慢的透明度呼吸。
5. **纸纹**：最顶层铺一张水彩纸纹理，`mix-blend-mode: multiply`，`pointer-events: none`。
- 适合：前端氛围页 / 加载页 / 节日落地页背景、绘本风等待动画、音乐播放器视觉。

### AI 生图 Prompt（静态底图）
```
vertical whimsical gothic storybook illustration, watercolor and ink pen, large slate blue-grey night sky negative space (#535E7A), top: pale cream crescent moon on the left, soft pastel watercolor nebula in cyan, violet and pale yellow with tiny star sparkles, ornate wrought-iron street lamp with spiral top glowing warm cream on the right, bottom: snowy bank in warm grey-beige (#AAA28E) with rough scratchy black ink outlines, pure black silhouette of a little witch with pointed hat and a small black cat with glowing teal eyes, full-frame cold-press watercolor paper texture, quiet lonely fairytale mood, no text
```

## 5. 适用场景与复刻注意事项
- 适用：氛围型网页背景、加载 / 等待动画、节日与冬季主题页、绘本风产品视觉。
- 注意：
  - 混帧率是灵魂：雪要顺滑，角色要故意卡顿（约 8fps），两者帧率一致就失去味道。
  - 中部大留白不要填满。
  - 高饱和色只用在黑猫的青色发光和路灯暖光上。
  - 作品版权归原作者 @nerunerumare，复刻仅作风格参考。
