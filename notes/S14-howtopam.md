# S14｜纸感便利贴画布：横线纸底 × 粉彩便签 × 图钉与连线

- **分组**：四、复古 / 拟物 / 实体质感 / 游戏化网页与小组件
- **来源**：@howtopam · https://x.com/howtopam/status/2130819455899115908 · 赞 5 / 收藏 2 · **静图** · 开源仓库：https://github.com/faridjaff/StickyNotesCanvas
- **预览图**：../assets/S14-howtopam.jpg

## 视觉特征拆解

背景是米白色横线纸。画布上散放几张粉彩便利贴（淡黄、蜜桃、浅绿、淡紫），每张顶部有标题栏、图钉图标和关闭按钮，底部一排彩色圆点和折角。便签之间有橙色虚线箭头连接，便签上是手写感与印刷体混排的文字。右侧浮出一个米黄色「Folders」面板，列出文件夹和数量，底部有「+ new sticky」按钮。识别点是「纸张底纹 + 粉彩便签 + 图钉/折角/连线」的手账式工作台。

## 前端复刻技术栈

CSS 横线背景（repeating-linear-gradient）+ box-shadow 做便签投影；拖拽用 pointer events 或 dnd 库；连线用 SVG 贝塞尔曲线；便签可用 CSS clip-path 做折角。

## 适合做什么产品

笔记/头脑风暴白板、任务看板、学习计划工具、团队协作画布。
