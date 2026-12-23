# S02｜Krea 摄影机与镜头选择器：黑色电影设备拟物面板

- **分组**：一、App / SaaS UI 与微交互（设计工程与产品界面）
- **来源**：@TitusTeatus · https://x.com/TitusTeatus/status/2130374853869932975 · 赞 966 / 收藏 752 · **视频预览**（只看了预览帧）
- **预览图**：../assets/S02-TitusTeatus.jpg

## 视觉特征拆解

灰白画布中央一块大圆角黑色面板，里面是一台写实渲染的专业电影摄影机侧视图，左边装着「CINEMA PRIME」镜头，镜身上印着黄绿色大号「35」、白色「mm / T1.4 / KREA」。镜筒上有刻度环，一个白色手型光标正在拖动刻度。底部并排 4 个深灰圆角信息块：Lens「Prime / Clean」、Focal length「35 mm」、Aperture「5.6 T」、Camera「Cinema Digital / Modern Movie」。识别点是「写实设备渲染 + 刻度环交互 + 底部参数读数」的专业器材控制台。

## 前端复刻技术栈

设备图用预渲染 PNG/WebP 序列或 Three.js 模型；刻度环用 Canvas/SVG 刻度 + 拖拽旋转（pointer events + 惯性）；参数块用 CSS；拖动时的数值联动用状态驱动。

## 适合做什么产品

AI 生图/生视频工具的风格与参数选择器、音频/影像类工具面板、专业 SaaS 的「高级设置」界面。
