# Case 008 — moji.dance 跳舞果冻汉字：平涂墨线（flat ink）厚描边 × 黏土亮色分块 × 暖白方格纸底

> ✅ **状态：已完成（已完成原片视频的软体果冻物理、偏旁morphing、滑杆交互与 133 BPM 音画同步复核）**。

## 1. 基本信息

| 项目 | 内容 |
|---|---|
| 编号 | 008 |
| 风格名称（暂定） | moji.dance 跳舞果冻汉字：汉字按笔画/部件拆成圆鼓鼓的「果冻块」，每块一种黏土亮色（clay brights）平涂 + 近黑粗描边 + 异色挤出侧面（next ink）+ 硬边白色高光 + 右下硬投影，铺在带细方格与纸纹的暖白纸底上；底部标注「前一字 → 后一字 · same radical · 部首」 |
| 来源链接 | https://x.com/pierscowburn/status/2133507338032275471 |
| 帖子作者 | Piers Cowburn（@pierscowburn）；简介「Building creative tools at @Figma. Previously co-founder and CTO at Modyfi. All shaders available on figma.com/@pierscowburn」；个人站 pierscowburn.com |
| 发帖时间 | 2026-12-17 18:19（UTC+8）（本帖为编辑后版本；编辑前版本 id 2133507217660014956，2026-12-17 18:18（UTC+8），文案无「(sound on!)」） |
| 帖子全文 | 「I turned the hanzi silhouette navigation idea into a dancing jelly thing, because fun (sound on!). You can play with it at https://moji.dance/ 🙃」+ 视频 |
| 引用/原始帖 | 无（不是引用帖、转发或回复） |
| 相关前帖（背景） | 作者 2026-12-08 19:31（UTC+8）发帖（https://x.com/pierscowburn/status/2130263901119840569）：「My friend Tom and I were jamming on some ideas related to the continuous silhouette image traversal tweets I posted last week, and he showed me this amazing video he made based on the same concept applied to Chinese hanzi characters: … So hypnotic 😍」——即本帖所说的「hanzi silhouette navigation idea」 |
| 作品 | moji.dance —「Jelly words that dance」；站点描述「Squishy 3D words that dance to your music. Drop in a song, play Spotify, or use the mic.」；站点帮助页署名 made by Piers Cowburn，inspired by a video by Tom Craven（https://www.youtube.com/watch?v=lNQe3iJHffI） |
| 体验地址 | https://moji.dance/ （需要 WebGPU：近期 Chrome / Edge / Safari 26 等） |
| 媒介类型 | 视频（2400×2400 方形，约 52.2 秒，60fps，含 AAC 立体声音轨 48kHz）+ 可交互 WebGPU 网页（录屏中带 settings 面板） |
| 收录日期 | 2026-12-18 |
| 状态 | 已完成 |

### 本地素材
- ./assets/008-pierscowburn-jelly-2400x2400.mp4 — 视频原片
- ./assets/008-pierscowburn-jelly-preview.jpg — 视频封面帧（1200×1200，「彰」字 + 右侧 settings 面板）
- ./assets/008-pierscowburn-jelly-frame-02s.jpg — 抽帧 2s（「质」：黄正面 + 粉色顶面/侧面，赣 → 质 · same radical · 贝）
- ./assets/008-pierscowburn-jelly-frame-08s.jpg — 抽帧 8s（「洪」：紫色主体 + 周围散落的胶囊状笔画块，哄 → 洪 · a shared part）
- ./assets/008-pierscowburn-jelly-frame-15s.jpg — 抽帧 15s（「呐」：绿 + 紫，叮 → 呐 · same radical · 口）
- ./assets/008-pierscowburn-jelly-frame-22s.jpg — 抽帧 22s（「馈」：粉 + 蓝 + 黄，饶 → 馈 · same radical · 食）
- ./assets/008-pierscowburn-jelly-frame-30s.jpg — 抽帧 30s（「宾」：蓝 + 橙，寥 → 宾 · same radical · 宀）
- ./assets/008-pierscowburn-jelly-frame-38s.jpg — 抽帧 38s（「镭」：粉 + 蓝，锌 → 镭 · same radical · 金；下方提示「let go for the drop」）
- ./assets/008-pierscowburn-jelly-frame-46s.jpg — 抽帧 46s（「澜」：三点水为胶囊块，氵 → 澜 · same radical · 水）
- ./assets/008-pierscowburn-jelly-frame-51s.jpg — 抽帧 51s（「股」：橙 + 紫 + 黄，腮 → 股 · same radical · 月）
- ./assets/008-pierscowburn-jelly-contact-1per4s.jpg — 每 4 秒抽帧联系表（4×4，共 13 格有效）：另见 质、喂、陇、旺、宣 等字
- ./assets/008-pierscowburn-moji-og.jpg — 站点 OG 图（2400×1260，默认的光泽 3D 果冻字母「dance」，与视频中的 flat ink 风格不同，仅作站点默认观感参考）
- ./assets/008-pierscowburn-moji-site-screenshot.png — 站点无头浏览器截图（1600×1600；无头环境无 WebGPU，只渲染出纸底、UI 与底部文字，果冻字未渲染）

## 2. 视觉特征拆解（静态画面）

### 2.1 整体风格定性
- **会跳舞的「果冻汉字」**：每个汉字被拆成若干笔画/部件「块」（piece），每块都是圆鼓鼓、像充气软糖/黏土/胶囊一样的立体字形，块与块相互叠压、挤在一起，组成一个仍然能认读的汉字。
- 录屏使用的是站点 **flat ink（平涂墨线）** 样式：正面是一整块平涂纯色，外轮廓和块与块交界处都有**近黑粗描边**，像漫画/贴纸描线；侧面是挤出的「墙」，颜色取**另一种墨色**（设置里 sides = next ink），所以常看到「黄正面 + 粉侧面」「紫正面 + 橙侧面」「蓝正面 + 紫侧面」这类撞色侧面。
- 圆角边缘上有**硬边的白色高光**（逗号形、短弧形、长条形），模拟塑料/软胶反光；整体仍是平面插画感，不是写实 3D。
- 每个字形整体向**右下方**投一块深色硬投影，落在纸面上。
- 背景是**暖白纸**，带极淡的方格线和细纸纹，像稿纸/方格纸。
- 画面是 moji.dance 网页录屏：左上角小字 logo「moji.dance」，顶部中间是语言/分享/全屏/帮助的圆角胶囊工具条，右侧是 settings 面板，底部中间是说明文字和「Undercurrent 130 bpm / type a word / settings」控制条。风格本体是中央的果冻字；UI 属于产品界面，复刻风格时可以去掉。

### 2.2 色彩系统（参考色值）
- 配色方案：设置面板显示 colours = **clay brights**。线上代码中的 Clay Brights 色板（站点注释「saturated soft-touch toy blocks」）：
  - 黄 **#FFD84A**、粉 **#FF7AA8**、蓝 **#5FB3FF**、紫 **#7D5CF0**、橙 **#FF8C42**、绿 **#3CCF8E**、玫红 **#FF4F6D**
- 抽帧像素采样（受纸纹、着色与视频压缩影响，略有偏移）：
  - 黄 ≈ #F8D849 / #F9D94A；橙 ≈ #F3783D；粉 ≈ #F25D9D；绿 ≈ #40DD84；紫 ≈ #7043E8；蓝 ≈ #5CAEFA；玫红 ≈ #EF3063
  - 侧面的深色调（背光侧/阴影）例：深品红 ≈ #9F0857、深红 ≈ #A30027、深橙红（橙块侧面的暗部）
- 描边与投影：近黑带一点暖紫，采样约 **#1B191C / #1D181C**，不是纯黑。
- 高光：接近白色的浅色块（带一点本色倾向），硬边。
- 纸底：代码中 paper「white」= **#F6F4EF**；抽帧采样主色约 #F4F1EC ～ #F6F3EE，方格线略深（约 #E8E5DE）。
- 底部说明文字：中灰，约 #8A8680 左右。
- 规律：**暖白纸底 + 7 种高饱和糖果/黏土色平涂 + 近黑粗线**；相邻块颜色不同（代码：colour by piece = 按接触图贪心着色，相邻块不重色），侧面再用「下一种墨色」，形成丰富但不脏的撞色。

### 2.3 材质 / 着色 / 笔触
- **平涂**：每块正面基本是单一纯色，没有渐变；只有圆角转折处和背光侧出现一档较深的同系/异系色，表现厚度。
- **粗描边**：外轮廓与内部块交界都描近黑线，粗细均匀，转角圆润；代码说明描边「在屏幕上保持同样粗细，不随远近变化」。
- **挤出侧面**：块有厚度，侧面像一圈「墙」，在本录屏中侧面用 next ink（另一种颜色），部分侧面再分受光/背光两档。
- **puffiness（蓬松度）高**：块边缘圆鼓鼓地翻卷，侧面变窄，高光更大，像充气的软胶字。
- **shine（高光）开**：圆角边缘迎光处出现硬边白色反光，形状多为短弧、逗号或长条。
- **硬投影**：右下方一块深色、边缘较实的投影（光方向代码为 dir = [.55, .83]，即光从左上来）。
- **纸纹**：纸面有细颗粒纹理，透过/衬在墨色之下。

### 2.4 光影与氛围
- 光从左上方来，高光集中在块的左上圆角，投影落向右下。
- 整体明亮、平面、玩具感强；氛围活泼、可爱、有节奏感（「跳舞」），像儿童玩具字或软糖包装插画。

### 2.5 构图与版式（按 2400×2400 录屏）
- 方形画面；果冻汉字居中偏左（因右侧打开了 settings 面板），单个字占画面高度约 45%–60%。
- 底部中央一行说明文字，格式如「彩 → 彰 · same radical · 彡」「饶 → 馈 · same radical · 食」「哄 → 洪 · a shared part」，说明前后两个字共享的部首/部件；其下有时出现小字提示「let go for the drop」。
- 设置面板（右侧）可见本录屏的参数：style **flat ink**、colours **clay brights**、colour by **piece**、sides **next ink**、shine **开**、decor **off**、caustics **关**、paper colour **white**；outline、shade、puffiness、drop shadow 偏高，paper grain 居中；words 部分 speed 为 1/4 或 1/8，number of characters 最小（单字），link 开，trail 关。

## 3. 复刻方案

### 3.1 技术栈（基于 moji.dance 线上打包代码静态分析）
- **原生 WebGPU + WGSL 着色器**（代码中有 navigator.gpu 检测与 WGSL 材质库 HZJellyMat；未见 Three.js 引用）。不支持 WebGPU 时页面提示需要 WebGPU。
- 字形来源：使用系统字体栈取字形轮廓（拉丁默认偏圆体，如 Arial Rounded MT Bold；简体中文栈 PingFang SC / Hiragino Sans GB / Microsoft YaHei / Noto Sans SC），再把字形拆成块并生成网格。
- 站点有 7 种 style：3D、stipple（点描）、bevel（斜边）、**flat ink（平涂）**、stacked（叠层）、riso（孔版）、pattern（图案）；本录屏为 flat ink。
- 文字「行走」逻辑：站点副标题「every word keeps part of the one before」；支持 8 种语言，每种有自己的词链。汉字模式下按**部首**相连（代码中的 radical 关系：两个等长汉字只有一个位置不同，且这两个字属于同一部首），所以底部出现「same radical · 部首」。

### 3.2 flat ink 参数（代码中的设置项与含义）
| 设置项 | 默认值 | 含义 |
|---|---|---|
| outline（ikline） | 40 | 墨线描边粗细，屏幕空间恒定 |
| shade（ikshade） | 55 | 单一暗部色调的深浅（背光侧面、落在块上的投影） |
| puffiness（ikpuff） | 55 | 蓬松度：低为直边厚板，高为圆鼓翻卷、侧面更窄、高光更大 |
| drop shadow（ikdrop） | 45 | 硬投影离块的距离，方向背光（0 为无） |
| paper grain（ikgrain） | 35 | 纸面细纹理 |
| paper colour（ikbd） | teal | 纸色：teal #1DB6C8 / cream #F1E9D8 / red #E8352D / grey #DDD6CC / white #F6F4EF / navy #233067 / black #15141A |
| sides（iksides） | deep | 侧面：deep（本色加深）/ black / **next（下一种墨色）** / same |
| shine（ikshine） | 关 | 圆角边缘迎光处的硬边白色高光 |
| decor（ikdecor） | off | 装饰：贴纸（星爆、气泡、笑脸、爱心）与彩纸屑，off / some / lots |

- 代码中 flat ink 的渲染常量：dir = [.55, .83]；描边色 c2 = [.07, .06, .07]；drop = ikdrop/100 × .06。
- 站点内置 flat ink 预设「comic pop」（ink-primary）：ikbd white、iksides next、ikshine 开、ikline 37、ikshade 63、ikdrop 100、ikgrain 46，配色为 Puffer 色板；本录屏与之接近，但配色换成 clay brights。

### 3.3 复刻步骤建议
1. 选一个粗黑体/中黑体汉字（笔画厚、结构清楚），用字体轮廓或矢量路径得到字形。
2. 把字形按笔画或部件拆成若干块，每块向外膨胀并圆角化，让块之间略微重叠、挤压。
3. 给每块分配 clay brights 中的一种颜色，相邻块不重色。
4. 每块向右下挤出一圈侧面，侧面填「下一种墨色」，背光侧再压暗一档。
5. 所有外轮廓与块交界描近黑（#1B191C）粗线，转角圆润。
6. 在左上圆角边缘加硬边白色高光（短弧/逗号/长条）。
7. 整个字向右下投一块深色硬投影。
8. 背景铺 #F6F4EF 暖白纸 + 极淡方格线 + 细纸纹。
9. 需要动态时：让各块随节拍挤压、弹跳、旋转，并在换字时把共享部件保留、其余部件变形替换。
10. 平面替代做法：Blender / Spline 做圆角挤出 + Toon/描边后期，或直接在 Illustrator/Figma 用「正面色块 + 偏移侧面 + 粗描边 + 白色高光形状」手绘。

### 3.4 AI 生图 Prompt（静态概念图）
~~~
a chubby Chinese hanzi character "福" built from inflated jelly-like stroke pieces, each stroke a rounded puffy capsule or soft clay tube squished together, flat cel-shaded colors from a clay brights palette (sunny yellow #FFD84A, pink #FF7AA8, sky blue #5FB3FF, violet #7D5CF0, orange #FF8C42, mint green #3CCF8E, raspberry #FF4F6D), neighbouring pieces in different colors, thick near-black rounded ink outlines (#1B191C) around every piece, extruded side walls painted in a contrasting next ink color, hard-edged white glossy highlights on the upper-left rounded edges, a hard dark drop shadow cast down-right, centered on warm off-white paper (#F6F4EF) with a faint square grid and subtle paper grain, playful toy-like sticker look, square composition, no UI
~~~
- 可替换字与配色；AI 生图容易把汉字笔画画错，正式物料建议先用字体/矢量拆块再上色描边。

## 4. 动态 / 视频部分（已完成视频复核）
- **独立笔画的软体果冻/充气气球物理**：汉字拆分为彼此独立的笔画与偏旁块，各自带有软体果冻物理——随节拍持续脉冲缩放、抖动（jiggle/wobble）并在字形边界内相互轻微碰撞；出场与退场伴随极端挤压拉伸（balloon in / stretch out）。
- **同偏旁形态过渡（Same-Radical Traversal）**：换字不是硬切，而是**保留共同偏旁/部件**（如 `彡`、`金`、`占`）在画面中有机位移并微调形态以适配新字布局，旧字非共享笔画缩小弹出，新字笔画如气球般膨胀挤入。底部居中悬浮胶囊实时记录路径，格式如 `站 -> 战 · same radical · 占`、`彰 -> 赣 · a shared part`。
- **波普 Flat Ink 视觉细节与实时参数面板交互**：
  - 启用 `flat ink` + `stay brights` 预设，均匀粗黑外描边 + 挤出纯色 3D 侧边 + 统一左上角弧形硬白高光 + 右下偏移硬黑投影，衬在微肌理米白纸底上（演示中 `grid` 开关为关闭状态）。
  - 视频内演示了右侧面板实时调参：**00:11–00:23** 拖动 `WORDS → speed` 滑杆先加速再放慢换字频率；**00:32–00:36** 拖动 `PHYSICS → squashiness` 滑杆，笔画明显变得更软、更长、更具弹性。
- **133 BPM 强音画同步与 Drop 爆发**：全程紧扣 133 BPM 电子舞曲（左下角显示 `Undocumented · 133 bpm`）踩拍弹跳；**00:37** 进入 riser 铺垫段时左下角提示切换为 `let go for the drop` 且换字骤然加速；**00:45** 鼓点 Drop 瞬间提示复原，字符爆发高同步度的强弹性重击。

## 5. 适用场景与复刻注意事项
- 适用：音乐可视化/歌词动效、汉字与语言学习互动页、儿童内容与玩具品牌视觉、节日/活动互动页、字体与设计工具宣传、WebGPU 创意编程演示。
- 注意：
  - 风格核心是「平涂高饱和黏土色 + 近黑粗描边 + 异色挤出侧面 + 硬边白高光 + 右下硬投影 + 暖白方格纸底」，去掉粗描边或改成写实光泽会偏离本录屏的 flat ink 观感（站点默认 OG 图是另一种光泽 3D 果冻风）。
  - 汉字必须拆成块并保持可认读；块要圆鼓、相互挤压，避免规整的矢量字形。
  - 相邻块不要同色；侧面用与正面不同的颜色。
  - 描边用近黑而非纯黑，粗细保持一致。
  - 作品版权归原作者 Piers Cowburn，复刻仅作风格参考。
