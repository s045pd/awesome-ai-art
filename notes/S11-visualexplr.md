# S11｜Vercel BFCM：黑底粒子点阵世界地图 + 实时请求计数

- **分组**：三、WebGL / Three.js / 着色器 / Canvas 创意网页
- **来源**：@visualexplr（转发展示 @EstebanSuarez 作品）· https://x.com/visualexplr/status/2134051735262175311 · 赞 2 / 收藏 1 · **视频预览**（只看了预览帧）
- **预览图**：../assets/S11-visualexplr.jpg

## 视觉特征拆解

纯黑背景，顶部极简导航（BFCM 标志、LIVE、日期、Join the livestream 按钮），中央白色大标题「Just another weekend on Vercel」。标题下方是一幅由白色发光粒子点组成的世界地图，城市密集处更亮，点与点之间有细小连线和粉色小光点。底部是大号等宽数字「37,704,028,726」和一行小字说明。识别点是「黑底白点粒子地图 + 极简大字 + 实时大数字」。

## 前端复刻技术栈

Canvas 2D 或 Three.js Points 绘制地图粒子（从地图贴图采样亮度）；连线用距离阈值；大数字用等宽字体 + 计数动画；可选 WebSocket 接实时数据。

## 适合做什么产品

SaaS/基础设施产品的数据大屏和活动页、全球用户分布展示、发布会直播页。
