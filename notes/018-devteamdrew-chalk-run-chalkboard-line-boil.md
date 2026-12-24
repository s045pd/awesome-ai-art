# Chalk Run：黑板粉笔手绘 × 线条抖动（Line Boil）× 彩色粉笔灰粒子横版动作游戏

> ✅ **状态：已完成（含动态复核）**。本档案基于视频封面帧、8 张原尺寸抽帧（1s / 8s / 18s / 24s / 34s / 37s / 38s / 40s）、1fps 逐秒拼图，以及对源片逐帧差分的检查写成。

## 1. 基本信息

| 项目 | 内容 |
|---|---|
| 风格名称 | 黑板粉笔手绘 × 线条抖动（Line Boil）× 彩色粉笔灰粒子横版动作游戏（Chalkboard Hand-Drawn Sketch × Line-Boil × Pastel Chalk Dust 2D Platformer） |
| 来源链接 | https://x.com/devteamdrew/status/2135798342521430476 |
| 帖子作者 | DreW（@devteamdrew） |
| 发帖时间 | 2026-12-24 03:03（UTC+9） |
| 帖子全文 | 「Chalk Run.」换行「Made using @claudeai Opus 5.6」 + 视频 |
| 媒介类型 | 横版视频（1280×720，16:9，41.6 秒，60fps，H.264，含 AAC 立体声音轨） |
| 互动（2026-12-24 快照） | 20,158 浏览、373 赞、187 收藏、22 转发、37 回复、6 引用 |
| 收录日期 | 2026-12-24 |
| 收录依据 | 站长在 X 上 @bot 要求「让美术收录下」（触发回复：https://x.com/i/status/2135930286622068757）；作品是一整套粉笔手绘游戏画面 + HUD，代码可复刻 |

### 本地素材
- ./assets/018-devteamdrew-chalk-run-1280x720.mp4 — 视频原片（41.6s，60fps，含音轨）
- ./assets/018-devteamdrew-chalk-run-preview.jpg — 视频封面帧（开场：巨大板擦、白色火柴人、房子、风筝）
- ./assets/018-devteamdrew-chalk-run-frame-1s.png — 抽帧 1s：开场，左上写着「run」的路牌、白色火柴人、房子、风筝
- ./assets/018-devteamdrew-chalk-run-frame-8s.png — 抽帧 8s：黄色粉笔弹跳台与黄色粉笔收集
- ./assets/018-devteamdrew-chalk-run-frame-18s.png — 抽帧 18s：粉色粉笔攻击命中、粉色粉笔灰爆散，右上机械板擦手臂入场
- ./assets/018-devteamdrew-chalk-run-frame-24s.png — 抽帧 24s：Boss「RUBOUT」一阶段，蓝色粉笔浪上冲浪，底部出现 RUBOUT 血条
- ./assets/018-devteamdrew-chalk-run-frame-34s.png — 抽帧 34s：Boss 二阶段，黑板被撕开，召唤黄 / 粉 / 蓝三色描边的巨手
- ./assets/018-devteamdrew-chalk-run-frame-37s.png — 抽帧 37s：Boss 被击败，彩色粉笔灰云爆开
- ./assets/018-devteamdrew-chalk-run-frame-38s.png — 抽帧 38s：「BOARD CLEAR」+ 黄 / 蓝 / 粉三色下划线
- ./assets/018-devteamdrew-chalk-run-frame-40s.png — 抽帧 40s：彩色灰云散去后的 BOARD CLEAR，巨型板擦准备擦屏进入循环
- ./assets/018-devteamdrew-chalk-run-contact-1fps.jpg — 1fps 逐秒缩略图拼版（7×6）

## 2. 视觉特征拆解（静态画面）

### 2.1 整体风格定性
- **题材**：一段横版动作 / 平台游戏的实机演示。白色粉笔火柴人在黑板上奔跑、弹跳、投掷粉笔，最后打 Boss「RUBOUT」。
- **风格归类**：**教室黑板粉笔手绘**。所有角色、场景、UI 都像是用粉笔直接画在黑板上的，线条有颗粒、断续、粗细不均；体积靠粉笔排线涂出来。
- **情绪**：童趣、手作、课堂涂鸦感；Boss 战转为夸张的「黑板被撕开」奇观。

### 2.2 背景：黑板本体
- 深板岩绿黑板，表面有大片白色、灰白色的**擦拭残留云雾**（横向和弧形拖痕）。
- 隐约可见**上一节课的残影**：字母「Aa Bb Cc Dd Ee Ff」、算式「7x8=56」、分数、「100」「100 - 100」、单词「Rivers」「silence」等，亮度很低，像幽灵一样浮在底色上。
- 画面上下边缘能看到木质黑板边框和粉笔槽（部分镜头露出粉笔头），强化「真实黑板被拍下来」的感觉。
- 四角略暗，有轻微暗角。

### 2.3 配色（从抽帧采样）

| 用途 | HEX | 说明 |
|---|---|---|
| 黑板底色（主体） | `#2C3734` / `#2D3734` | 深板岩绿，画面中部主色 |
| 黑板暗部 | `#232E2B` | 较暗区域 |
| 擦拭残留 / 亮雾 | `#596054` ～ `#8D9088` | 白色粉笔灰擦痕叠在底色上形成的灰绿 |
| 白色粉笔（线条主体） | `#E1E5DF` | 火柴人、地面线、房子 / 树 / 云 / 路牌、HUD 文字 |
| 白色粉笔（高光核心） | `#F0F7F3` | 最亮的笔芯部分，略偏冷白 |
| 黄色粉笔 | `#F1D457` ～ `#F4D551` | 收集的粉笔、弹跳台、HUD 第一格 |
| 蓝色 / 青色粉笔 | `#6BB7D2` ～ `#74B8D4` | 浪花 / 水面障碍、玩家围巾、HUD 第二格 |
| 粉色 / 洋红粉笔 | `#D56986`（粉笔灰）/ `#F37CA8` ～ `#F7779C`（亮部） | 攻击弹道、命中爆裂、HUD 第三格 |
| Boss 二阶段巨手描边 | 黄 `#E5CB61` / 粉 `#E16E93` / 青 `#85BAB4` | 三层错位套色描边，带轻微发光 |
| 通关彩色粉笔灰云 | 粉、黄、蓝、绿、紫的粉彩混合 | 低饱和、颗粒状、半透明叠在黑板上 |

- **配色逻辑**：大面积深灰绿黑板 + 白色粉笔打底，黄 / 蓝 / 粉三种彩色粉笔按**玩法语义**分配：黄 = 收集与弹跳，蓝 = 水 / 浪与围巾，粉 = 攻击与命中。彩色只占小面积，因此非常醒目。

### 2.4 线条、材质与排线
- **粉笔线**：白色线条边缘毛糙，有粉笔颗粒和断笔，局部有重描的双线。
- **排线明暗**：Boss 板擦的木背和毡面用密集的平行 / 交叉粉笔排线表现体积和木纹。
- **地面**：一条白色横线，下方是一排斜向短排线，像黑板上手绘的「地面剖面」。
- **粒子**：滑铲、跳跃、落地时扬起白色粉笔灰；快速投掷有拖影（smear）；命中时出现锯齿星形的粉色爆裂和粉笔灰喷溅。

### 2.5 UI / HUD 与字体
- 字体是**手写、歪斜、全大写的粉笔字**。
- 左上：`SCORE` + 6 位数字（如 `000290`、`003370`），旁边 `LIVES` + 3 个白色小火柴人。
- 右上：3 个虚线方框道具格，依次填入黄色、蓝色、粉色粉笔。
- Boss 战时底部出现 `RUBOUT` 标签 + 长条血条，血条用白色粉笔纹理填充。

## 3. 动态部分
- **流程**（约 41.6s）：开场奔跑 → 弹跳台与收集黄色粉笔 → 彩色粉笔攻击与粉色爆裂 → 蓝色粉笔浪冲浪 → Boss RUBOUT 一阶段 → 二阶段黑板撕裂、三色描边巨手 → 击败后彩色粉笔灰云爆发 → 「BOARD CLEAR」→ 巨型板擦横扫擦净画面，无缝回到开场。
- **线条抖动（Line Boil）**：所有手绘线条持续轻微抖动、变形，是这种「手绘逐帧」质感的核心。源片为 60fps，逐帧差分显示相邻帧之间画面持续变化，没有明显的重复帧停留；复刻时建议把线条重绘 / 噪声扰动的更新频率控制在约 **8–12fps**（每 5–7 帧换一次线条形态），角色动作可以保持更高帧率。
- **粒子**：粉笔灰是细小、半透明、会扩散并很快消散的颗粒，颜色跟随动作语义（白 / 粉 / 彩色）。
- **转场**：结尾用「板擦擦黑板」作为物理转场，把画面擦回空白再进入循环。
- **声音**：有立体声音轨（游戏音效 / 音乐）。

## 4. 复刻方案（代码实现）
1. **黑板底图**：Canvas 或 WebGL 全屏铺 `#2C3734`；用多层大半径、低透明度的白色笔刷纹理 / 噪声做擦拭云雾；把「Aa Bb Cc」「7x8=56」等残影文字以 5–10% 透明度画上去；最后叠一层径向暗角。
2. **粉笔线条渲染**：
   - SVG / Canvas 路径：对每条线的控制点加小幅随机偏移，并沿法线方向做轻微抖动；描边使用带颗粒 alpha 的粉笔笔刷（噪声纹理作为 `stroke` 的遮罩，或 Canvas `globalCompositeOperation`）。
   - WebGL 方案：在片元着色器里用噪声扰动 UV / 边缘，再用高频噪声乘出粉笔颗粒。
3. **Line Boil**：准备同一图形的 2–4 个抖动版本，每 80–125ms 轮换一次（约 8–12fps），或每帧更新噪声种子但降低扰动幅度。
4. **角色与动画**：火柴人用骨骼或逐帧精灵，跑、跳、滑铲、投掷；投掷时拉伸成 smear 帧。
5. **粉笔灰粒子**：Canvas 粒子系统，粒子为小圆点 + 噪声 alpha，初速度向外扩散、阻尼减速、透明度快速衰减；按事件选择白 / 粉 / 彩色。
6. **HUD**：手写粉笔字体（可用粉笔风格 webfont 或手绘 SVG 字形），左上分数与生命，右上三格虚线框，底部 Boss 血条用粉笔纹理填充。
7. **Boss 与通关**：板擦 Boss 用排线填充的多边形；二阶段用锯齿多边形遮罩「撕开」黑板，露出深色洞，巨手用黄 / 粉 / 青三层错位描边 + 轻微 `shadowBlur` 发光；通关时大量彩色粉彩粒子爆发，「BOARD CLEAR」文字下方画三色粉笔下划线；最后用一块大板擦矩形从一侧扫过，以 `destination-out` 擦除画面。
- 适合：独立游戏 / 网页小游戏、游戏官网 Hero、教育类产品互动页、加载动画、音乐视觉。

### AI 生图 Prompt（静态画面参考）
```
side-scrolling 2D platformer game screenshot drawn entirely in chalk on a dark slate-green classroom chalkboard (#2C3734), white chalk stick-figure hero with a blue scarf running on a chalk ground line with diagonal hatching below, chalk houses, trees, clouds and a signpost, faint ghostly erased remnants of old lessons (alphabet, "7x8=56") and cloudy eraser smudges, a giant wooden-backed felt eraser boss shaded with chalk hatching, small accents of yellow, cyan and pink chalk, hand-written chalk HUD: SCORE 003370 and LIVES with three stick figures top left, three dashed inventory boxes top right, chalky grainy line texture, subtle vignette
```

## 5. 适用场景与复刻注意事项
- 适用：网页小游戏、独立游戏宣传页、教育 / 课堂主题互动页、作品集 Hero、加载与转场动画。
- 注意：
  - 黑板底色要保持深灰绿，不要做成纯黑；擦拭残留和旧课残影是「黑板感」的关键。
  - 彩色粉笔只按玩法语义少量使用（黄 = 收集 / 弹跳，蓝 = 水，粉 = 攻击），不要铺满。
  - 线条必须有粉笔颗粒和持续的轻微抖动，干净的矢量线会失去手绘感。
  - 作品版权归原作者 @devteamdrew，复刻仅作风格参考。
