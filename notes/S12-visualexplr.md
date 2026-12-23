# S12｜WebGPU HTML 文字：「Every glyph, solved per pixel.」技术制图风

- **分组**：三、WebGL / Three.js / 着色器 / Canvas 创意网页
- **来源**：@visualexplr（转发展示 @evilrabbit_ 作品）· https://x.com/visualexplr/status/2134911239306252484 · 赞 0 / 收藏 0（刚发布）· **视频预览**（只看了预览帧）
- **预览图**：../assets/S12-visualexplr.jpg

## 视觉特征拆解

接近黑色的深棕底，四周是极小的等宽技术标注（帧率、分辨率、调试信息），角落和中央有细红线、红色十字准星和虚线框。中央两行超大无衬线字「Every glyph, / solved per pixel.」，字形是白色到淡玫瑰色的渐变，带柔和的光晕；字后面隐约能看到放大的曲线轮廓。下方有一段小号说明文字。识别点是「工程蓝图式 HUD 标注 + 巨幅发光渐变标题字」。

## 前端复刻技术栈

WebGPU/WebGL 渲染文字（MSDF 或曲线字形）做逐像素着色；HUD 标注用 HTML/CSS 绝对定位叠在画布上；渐变与辉光用着色器或 CSS background-clip:text + text-shadow。

## 适合做什么产品

开发者工具/AI 基础设施落地页、技术发布页、字体或设计工具官网。
