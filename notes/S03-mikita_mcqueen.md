# S03｜琥珀火焰健身挑战 App：深棕黑 × 发光橙

- **分组**：一、App / SaaS UI 与微交互（设计工程与产品界面）
- **来源**：@mikita_mcqueen · https://x.com/mikita_mcqueen/status/2128805452360409493 · 赞 127 / 收藏 92 · **视频预览**（只看了预览帧）
- **预览图**：../assets/S03-mikita_mcqueen.jpg

## 视觉特征拆解

米色背景上两台橙色边框的 iPhone。左屏是俯卧撑挑战：真人运动照片上叠白色姿态骨架线和关节点，底部深棕半透明卡片写「Push-ups / 13 / of 20 reps」。右屏是连续打卡：黑到深棕的渐变底，上方一枚发光的黄橙色火焰里嵌着大号「17」，下面是 Best Streak / Total 两张小卡和月历，打卡日用棕色圆点加勾，当天用橙色圆点。识别点是「黑棕底 + 内发光火焰数字 + 姿态骨架叠加」。

## 前端复刻技术栈

径向渐变 + CSS filter blur / drop-shadow 做火焰发光；火焰轮廓用 SVG path 或 Lottie；姿态骨架用 Canvas 画线画点叠在视频上（可接 MediaPipe Pose）；月历用 CSS Grid。

## 适合做什么产品

健身/运动挑战 App、习惯连续打卡、游戏化学习打卡、运动识别小工具。
