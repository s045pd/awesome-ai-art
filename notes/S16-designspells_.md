# S16｜Flighty 护照：拟物旅行护照页 × 地图背景

- **分组**：四、复古 / 拟物 / 实体质感 / 游戏化网页与小组件
- **来源**：@designspells_ · https://x.com/designspells_/status/2133958678168650167 · 赞 22 / 收藏 15 · **视频预览**（只看了预览帧）· 帖文称护照可以翻页
- **预览图**：../assets/S16-designspells_.jpg

## 视觉特征拆解

深色背景中间一台 iPhone，屏幕背景是明亮的蓝绿世界地图和航线。前景是白色大标题「Passport」、年份胶囊选项（All-Time / 2026 / 2025…），下面一张浅灰纸质卡片「Your 2026 Passport」，右侧斜放一本深海军蓝护照封面，印金色地球和飞机图案；底部是深紫色护照卡片「2026 FLIGHTY PASSPORT」，列出 FLIGHTS 11、DISTANCE 69,846 km。识别点是「护照证件的纸张、烫金封面与印章感 + 地图底图」。

## 前端复刻技术栈

CSS 3D transform（perspective + rotateY）做翻页；护照封面用渐变 + 金色文字（background-clip:text）；地图用 Mapbox/MapLibre 或 SVG；纸张纹理用 noise 叠加。

## 适合做什么产品

旅行记录/足迹 App、年度总结页、成就徽章与证书页、会员卡。
