# S15｜skeucn「Mechanical Detent」：黑色拉丝金属卡片 × Braun 式拨动开关

- **分组**：四、复古 / 拟物 / 实体质感 / 游戏化网页与小组件
- **来源**：@TheCoderBtw · https://x.com/TheCoderBtw/status/2128824052886413519 · 赞 12 / 收藏 5 · **视频预览**（只看了预览帧）· 帖文称这是 shadcn/ui 的拟物分支，按钮、开关、滑块都做成有实体手感的控件
- **预览图**：../assets/S15-TheCoderBtw.jpg

## 视觉特征拆解

纯黑背景上斜放一张深灰拉丝金属质感的圆角卡片，顶部一行小号等宽字「ACTUATOR · CH.01」，右上是内凹的黑色「STANDBY」小窗。中间一条细分隔线，下面是白色粗体「Mechanical Detent」和灰色副标题「Sculptural Braun light-pipe」，右侧是一个嵌在黑色凹槽里的白色胶囊拨钮。识别点是「暗色金属面板 + 凹槽开关 + 工业标注字」，偏 Braun / Teenage Engineering 的克制硬件风。

## 前端复刻技术栈

CSS 渐变 + noise 做拉丝金属，inset box-shadow 做凹槽；拨钮用渐变 + 外阴影；切换动画用 Framer Motion spring；可直接做成 shadcn/ui 组件的皮肤。

## 适合做什么产品

设置面板、音频/设备控制台、开发者工具的偏好设置、硬件风 SaaS 落地页。
