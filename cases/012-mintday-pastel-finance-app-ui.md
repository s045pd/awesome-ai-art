# Case 012 — Mintday 个人理财 App：薄荷绿 × 粉彩糖果卡片 × 柔和 3D 拟物插画（App 美术风格）

> ⏳ **状态：初步档案**。本档案基于视频封面帧与 7 张原尺寸抽帧（0.3s / 4s / 10s / 12s / 20s / 24s / 26s）的静态分析写成，尚未逐帧观看原片，动效结论以视频复核结果为准。

## 1. 基本信息

| 项目 | 内容 |
|---|---|
| 编号 | 012 |
| 风格名称（暂定） | Mintday 个人理财 App：纯白底 + 薄荷绿主卡 + 天蓝 / 蜜桃 / 奶油黄粉彩大圆角卡片 + 柔和 3D 拟物小插画（钱包、金币、相机、爱心咖啡杯）+ 深墨绿胶囊按钮 + 悬浮胶囊底部导航 |
| 标签 | App 美术风格 |
| 来源链接 | https://x.com/heyyashd/status/2133542741158301858 |
| 帖子作者 | Yash（@heyyashd），Design Engineer，简介关联 designsea.agency / d3motion.pro |
| 发帖时间 | 2026-12-17 20:40（UTC+8） |
| 帖子全文 | "I said someone needs to stop me, but there's no stopping me now.\n\nThe banger animations keep coming" + 视频 |
| 引用 / 原帖 | 无（非引用、非转帖） |
| 作者自回复 | 同线程自回复（2026-12-17 22:49 UTC+8）："Now taking on new projects for January 2027. UI/UX Design \| Branding \| Motion Design … Book a call"（接单推广，无设计资料链接） |
| 其他作者回复 | 被问工具时回复 "Figma + Astra"；另回复 "…this is for showcase purposes, but we'll retain most of the animations in production while optimizing them for a smooth user experience"——说明这是展示用动效，上线会保留大部分动画并做流畅度优化 |
| 外链 | 帖子正文无 App 落地页 / App Store / 演示链接；画面中的 App 名为「mintday」（概念稿，未见公开上线地址） |
| 媒介类型 | 视频（1440×1440 方形，27.5 秒，60fps，无音轨）：左右并排两台 iPhone 样机，暖灰底 |
| 收录日期 | 2026-12-18 |
| 状态 | 已完成 |

### 本地素材
- ./assets/012-heyyashd-app-1440x1440.mp4 — 视频原片
- ./assets/012-heyyashd-app-preview.jpg — 视频封面帧（左右并排：Home + Spending）
- ./assets/012-heyyashd-app-frame-0.3s.png — 抽帧 0.3s（Home 首页 + Spending 消费洞察，柱状图处于较低状态）
- ./assets/012-heyyashd-app-frame-4s.png — 抽帧 4s（Home + Spending，柱状图长高，今日 ₹614）
- ./assets/012-heyyashd-app-frame-10s.png — 抽帧 10s（Savings 转账页 + Monthly plan 月计划页，₹ 金币飞行动画中）
- ./assets/012-heyyashd-app-frame-12s.png — 抽帧 12s（转场中：目标卡浮层叠在首页上 + Monthly plan 显示「✓ Savings updated」，相机闪光）
- ./assets/012-heyyashd-app-frame-20s.png — 抽帧 20s（Transaction 交易详情，奶油黄小票卡 + 波浪底边；右侧 Spending 滚动后显示 Today's purchases / The bigger picture）
- ./assets/012-heyyashd-app-frame-24s.png — 抽帧 24s（Savings 转账页 + Monthly plan，金币飞行）
- ./assets/012-heyyashd-app-frame-26s.png — 抽帧 26s（同 12s 的转场浮层状态）
- ./assets/012-heyyashd-app-contact-0.5fps.jpg — 每 2 秒一帧的缩略图拼版
- ./assets/012-heyyashd-app-contact-2fps.jpg — 每 0.5 秒一帧的缩略图拼版（用于视频复核定位）

## 2. 视觉特征拆解（静态画面）

### 2.1 整体风格定性
- **App 类型**：个人理财 / 预算管理 iOS App 概念稿（印度卢比 ₹，UPI 支付），品牌名 mintday，Logo 为深墨绿圆角方块 + 两片嫩绿叶片。
- **展示方式**：1440×1440 方形画布，暖灰底（约 `#EDEDE8`）上左右并排两台白色 iPhone 样机（带灵动岛），两台同时演示不同页面，形成「前后状态 / 双流程」对照。
- **风格关键词**：**柔和、友好、有生活感的粉彩金融 UI**。金融类常见的冷峻蓝黑被替换成薄荷绿、天蓝、蜜桃、奶油黄等低饱和糖果色；每个关键数据卡都配一个**柔和 3D 拟物小物件**（钱包 + ₹ 金币、复古相机、爱心拉花咖啡杯），让记账变得可爱而不幼稚。
- **克制的对比**：大面积纯白底 + 粉彩卡片，只有主按钮和选中日期用深墨绿近黑，形成清晰的操作焦点。

### 2.2 色彩系统（参考色值，取自 1440×1440 原尺寸抽帧像素采样）

| 角色 | 色值 | 用途 |
|---|---|---|
| 展示画布底 | `#EDEDE8` | 样机外暖灰底 |
| App 页面底 | `#FFFFFF` | 所有页面背景 |
| 薄荷绿主卡 | `#BDE39B` | 首页「Available now」余额主卡 |
| 钱包深绿 | `#0D7156` | 主卡上的钱包插画主体 |
| 卡片蓝（插画） | `#6CAAFF` | 钱包里露出的蓝色银行卡 |
| 天蓝卡片 | `#C3E0FF` | Spending 小卡、Insights「YOUR DAILY RHYTHM」大卡 |
| 柱状图深蓝 | `#1B55B8` | 每日消费柱 |
| 选中日期圆 | `#133B60` | 柱状图选中日（17）的深蓝圆底 |
| 蜜桃卡片 | `#FFCDAE` | Savings 小卡、储蓄目标卡、Monthly plan 相机大图底 |
| 奶油黄 | `#FFE1B0` | 交易详情的「小票」卡 |
| 选中交易行 | `#FCE9C2` | 列表中被点选的交易行底色 |
| 金币金黄 | `#FFC742` / `#FFD55C` | ₹ 金币 |
| 进度 / 分段绿 | `#3D7A61` | 月预算进度条、储蓄分段进度已完成块 |
| 分段未完成灰绿 | `#DBE2DE` | 储蓄分段进度未完成块 |
| 状态浅绿 | `#D2EDBB` / `#E2F1D9` | 「✓ On track」「✓ Paid」胶囊、底部导航选中态底 |
| 深墨绿（按钮） | `#0F221E` | 底部「+」按钮、Confirm transfer / Done / Back to insights 主按钮 |
| 主文字近黑 | `#131A19` | 标题、金额 |
| 次级文字灰绿 | `#6F807B` 左右 | 副标题、日期、说明文字 |
| 中性浅灰面 | `#F2F4F1` / `#F3F5F5` | Move money、分类统计等浅灰卡片 |
| 分类点缀 | 橙 / 蓝 / 粉 / 绿 / 黄小圆点 | 「The bigger picture」分类图例 |

### 2.3 字体与排版层级
- **字体**：几何感无衬线，标题与金额为**粗体（Bold / ExtraBold）**，字腔偏圆、笔画末端略方；正文字重 Regular～Medium。原字体未公开，替代建议：Plus Jakarta Sans、Manrope、或 SF Pro Display（iOS 原生）加粗。
- **品牌字标**：「mintday」全小写粗体，紧跟 Logo 右侧。
- **层级（按 iPhone 393pt 宽估算）**：
  - 页面大标题（如 Spending）：约 32–34pt 粗体，左对齐。
  - 主金额（₹1,33,236 / ₹38,311）：约 30–34pt 粗体。
  - 卡片金额（₹24,124 / ₹36,000）：约 22–24pt 粗体。
  - 区块标题（Recent activity / Today's purchases / Move money）：约 20–22pt 粗体。
  - 卡片标题（Spending / Savings / Available now）：约 15–16pt 半粗。
  - 正文 / 列表主文字：约 15–16pt 半粗；副文字约 12–13pt 灰绿。
  - 小号标签（YOUR DAILY RHYTHM / YOUR GOAL / MONTHLY SPENDING）：约 11pt，全大写、加字距、灰蓝色。
- 金额采用印度数字分组（₹1,33,236），支出为「−₹340」，收入为绿色「+₹18,000」。

### 2.4 布局、组件、材质、圆角与投影（按 393pt 宽换算）
- **页面边距**：左右约 31pt（内容宽约 330pt），比常见 16–20pt 更宽，留白充足。
- **首页结构（自上而下）**：状态栏 → Logo + mintday 字标 ｜ 圆形浅灰铃铛按钮 + 圆形头像 → 薄荷绿主卡 → 两列小卡（Spending 天蓝 / Savings 蜜桃）→ Recent activity 标题 + See all → 交易列表 → 悬浮底部导航。
- **主卡（薄荷绿）**：圆角约 21pt；上半部左侧「Available now ◉」+ 大金额 + 浅绿色胶囊月份选择「December 2026 ⌄」，右侧钱包 + 金币 3D 插画；一条细分隔线；下半部左右两栏 Income（↘ 箭头圆钮）/ Expenses（↗ 箭头圆钮），箭头置于浅绿圆底中。
- **双列小卡**：各约 160×152pt，间距约 13pt，圆角约 20pt；左上标题 + 右上 ↗ 斜箭头；金额 + 说明；底部左 Spending 卡为折线小图 + 半透明圆形光斑装饰，右 Savings 卡为「60%」浅色胶囊 + 相机插画从右下角探出。
- **交易列表行**：白色圆角矩形行（约 20pt 圆角），极浅的描边 / 投影；左侧分类图标置于粉彩圆角方块（咖啡奶油黄、汽车浅蓝、钱包浅绿）；中间商家名粗体 + 「类别 · 日期」灰字；右侧金额右对齐。
- **Insights / Spending 页**：大标题 + 右侧「December 2026 ⌄」；天蓝大卡内「YOUR DAILY RHYTHM」+ Today + 当日金额 + 「2 purchases · 3% of this month」，右上咖啡杯 3D 插画与小爱心、闪光；下方一周柱状图（圆角胶囊柱，柱顶圆润），选中日为更高的浅色底柱 + 深蓝圆底白字日期；底部「‹ 11 Dec — 17 Dec ›」周切换；再往下 MONTHLY SPENDING 金额 + 「Budget ₹40,000 ✎」胶囊、绿色细进度条、「₹15,876 left in your budget」；Today's purchases 列表；The bigger picture 分类统计以浅灰圆角小块两列排布，每块带彩色圆点。
- **Savings / Move money 页**：顶部返回圆钮 ‹ + 居中标题 + 右侧「···」圆钮；蜜桃目标卡（YOUR GOAL / Camera fund / 金额 / of ₹60,000 / 深色细进度条 / 「60% saved」「₹24,000 to go」/ 右侧相机插画）；「Move money」标题；浅灰卡「Available balance · Mintday wallet」+ 浅绿圆角图标；浅灰卡「Transfer amount」大号金额 + 三个金额快捷胶囊（₹1,000 / ₹3,000 / ₹6,000，选中为浅绿）；底部深墨绿胶囊主按钮「Confirm transfer」。
- **Monthly plan 页**：蜜桃大图卡（居中倾斜的复古相机 3D 插画，达成时出现闪光）；「Camera fund」+ 右侧「✓ On track」浅绿胶囊；浅灰卡「Saved so far」+ 金额 + **10 段竖向圆角胶囊分段进度**（已完成深绿、未完成灰绿）+ 「64% saved」「Target ₹60,000」；两行明细（Monthly spending / Budget remaining）以细分隔线隔开；底部深墨绿胶囊按钮。
- **Transaction 交易详情页**：奶油黄「小票」卡，顶部两角大圆角，**底边为连续半圆波浪（票据撕边）**；居中爱心咖啡杯 3D 插画 + 白色闪光；商家名、大号金额、白色胶囊分类标签；下方 Date / Payment method / Status 三行明细，行间细分隔线，Status 为「✓ Paid」浅绿胶囊；底部深色胶囊「Done」。
- **底部导航**：悬浮白色胶囊条（大圆角、轻微投影），5 个位置：Home、Insights、居中深墨绿圆形「+」、Activity、Savings；选中项为浅绿圆角底 + 深绿图标文字；线性描边图标，圆头圆角。
- **材质总结**：扁平粉彩填色为主，几乎不用渐变；卡片无明显重投影，靠色块区分层级；插画为柔和 3D / 黏土质感，带柔和高光与淡淡落地阴影；按钮和选中态用深墨绿 + 浅绿形成「深—浅」两级强调。

### 2.5 插画与图标视觉语言
- **3D 拟物小物件**：深绿色缝线钱包 + 露出的蓝 / 米色银行卡 + 金色 ₹ 硬币；复古相机（奶白机顶、墨绿机身、蓝色镜头、橙色快门点）带小闪光；橙色爱心咖啡杯带蒸汽和四角星闪光。造型圆润、色彩饱和度中等、光影柔和，接近黏土 / 软胶玩具质感。
- **₹ 金币**：金色圆币 + 深色 ₹ 符号，在转账流程中作为「钱在移动」的视觉载体。
- **线性图标**：铃铛、眼睛、箭头、房屋、柱状图、清单、靶心等为统一描边、圆角端点的简洁线性图标。
- **分类图标**：置于与类别呼应的粉彩圆角方块底上（咖啡杯、汽车、钱包等）。

## 3. 复刻方案（App UI）

### 3.1 Design Tokens
```json
{
  "color": {
    "bg/canvas": "#EDEDE8",
    "bg/screen": "#FFFFFF",
    "surface/mint": "#BDE39B",
    "surface/sky": "#C3E0FF",
    "surface/peach": "#FFCDAE",
    "surface/butter": "#FFE1B0",
    "surface/selectedRow": "#FCE9C2",
    "surface/neutral": "#F3F5F5",
    "accent/ink": "#0F221E",
    "accent/progress": "#3D7A61",
    "accent/track": "#DBE2DE",
    "accent/softGreen": "#D2EDBB",
    "chart/bar": "#1B55B8",
    "chart/selectedDay": "#133B60",
    "coin/gold": "#FFC742",
    "text/primary": "#131A19",
    "text/secondary": "#6F807B"
  },
  "radius": { "card": 20, "row": 20, "pill": 999, "iconTile": 14, "sheet": 28 },
  "spacing": { "screenPadding": 31, "cardGap": 13, "sectionGap": 24 },
  "type": {
    "family": "Plus Jakarta Sans / Manrope / SF Pro Display",
    "pageTitle": { "size": 33, "weight": 700 },
    "amountHero": { "size": 32, "weight": 700 },
    "amountCard": { "size": 23, "weight": 700 },
    "sectionTitle": { "size": 21, "weight": 700 },
    "cardTitle": { "size": 16, "weight": 600 },
    "body": { "size": 15, "weight": 600 },
    "caption": { "size": 12, "weight": 400 },
    "overline": { "size": 11, "weight": 600, "tracking": 1.2, "case": "uppercase" }
  },
  "shadow": { "card": "none or 0 1px 2px rgba(15,34,30,0.04)", "tabBar": "0 6px 20px rgba(15,34,30,0.08)" }
}
```

### 3.2 SwiftUI 复刻要点
- 页面底色 `Color.white`；卡片用 `RoundedRectangle(cornerRadius: 20, style: .continuous)` 填粉彩色，不加描边。
- 主按钮：`Text(...).frame(maxWidth: .infinity, minHeight: 56).background(Color(hex: 0x0F221E)).foregroundStyle(.white).clipShape(Capsule())`。
- 底部导航：自定义 `HStack` 放在 `safeAreaInset(edge: .bottom)`，白色 Capsule + 轻投影，中间「+」为 48pt 左右深墨绿圆，选中项 `Capsule().fill(softGreen)` 作为背景。
- 柱状图：`RoundedRectangle(cornerRadius: width/2)` 胶囊柱；选中日在柱后叠一根更高的浅色胶囊，日期用深蓝圆底白字。
- 分段进度：`HStack(spacing: 6)` 放 10 个竖向圆角矩形，前 N 个深绿，其余灰绿。
- 小票波浪底边：自定义 `Shape`，底边用一串半圆弧（半径约 8–10pt）连接。
- 3D 插画：用 PNG/SVG 素材或 AI 生成后去底，叠在卡片右下 / 右侧，允许略微溢出卡片边缘。
- 金额格式：`NumberFormatter` 设 `locale = Locale(identifier: "en_IN")`，货币符号 ₹。

### 3.3 CSS / 前端复刻要点
```css
:root{
  --bg:#FFFFFF; --mint:#BDE39B; --sky:#C3E0FF; --peach:#FFCDAE; --butter:#FFE1B0;
  --ink:#0F221E; --progress:#3D7A61; --track:#DBE2DE; --soft:#D2EDBB;
  --text:#131A19; --muted:#6F807B;
  --r-card:20px; --pad:31px; --gap:13px;
}
.screen{background:var(--bg);padding:0 var(--pad);font-family:"Plus Jakarta Sans",Manrope,system-ui;}
.card{border-radius:var(--r-card);padding:20px;}
.card--mint{background:var(--mint);} .card--sky{background:var(--sky);}
.card--peach{background:var(--peach);} .card--butter{background:var(--butter);}
.btn-primary{background:var(--ink);color:#fff;border-radius:999px;height:56px;font-weight:600;}
.tabbar{position:fixed;left:16px;right:16px;bottom:20px;background:#fff;border-radius:999px;
  box-shadow:0 6px 20px rgba(15,34,30,.08);}
.overline{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#4F6B86;}
/* 小票波浪底边 */
.receipt{background:var(--butter);border-radius:24px 24px 0 0;
  -webkit-mask:radial-gradient(circle 9px at 9px 100%, transparent 98%, #000) 0 0/18px 100% repeat-x,
              linear-gradient(#000,#000) top/100% calc(100% - 9px) no-repeat;}
```

### 3.4 Figma 复刻步骤
1. 建 iPhone 393×852 画框，左右边距 31pt，4/8pt 间距体系。
2. 建颜色样式（上表 tokens）与文字样式（pageTitle / amountHero / sectionTitle / body / caption / overline）。
3. 先画组件：粉彩卡片（mint / sky / peach / butter 四个变体）、交易行、胶囊按钮（深色主按钮 / 浅绿状态胶囊 / 白色快捷金额胶囊）、悬浮底部导航（含选中态）、圆形图标按钮（返回、更多、铃铛）。
4. 导入或生成 3D 插画（钱包 + 金币、相机、咖啡杯、₹ 金币），放在卡片右侧并允许轻微溢出。
5. 拼装页面：Home、Insights/Spending、Savings/Move money、Monthly plan、Transaction。
6. 展示图：暖灰 `#EDEDE8` 方形画布，两台白色 iPhone 样机并排。

### 3.5 AI 生图 Prompt（App 概念图）
```
mobile app UI design for a friendly personal finance app named "mintday", two white iPhone mockups side by side on a warm light grey background, clean white app screens, soft pastel candy color cards: mint green balance hero card with a cute soft 3D green wallet and gold rupee coin illustration, sky blue spending card with a small line chart, peach savings card with a cute soft 3D retro camera, large sky blue insights card with a cute soft 3D orange coffee mug with a heart latte art and rounded capsule bar chart, butter yellow receipt card with scalloped wavy bottom edge, bold geometric sans-serif headings and amounts, dark forest green pill buttons, floating white pill bottom tab bar with a dark circular plus button in the center, pale green selected tab, linear rounded icons, generous whitespace, soft clay-like 3D illustrations with gentle highlights, minimal shadows, modern iOS fintech UI, dribbble style, high fidelity
```
单屏变体可把提示词中的页面描述换成目标页面（如 Transaction 小票页或 Monthly plan 分段进度页）。

## 4. 动态 / 视频部分（已完成视频复核）
- **整体结构与循环**：左右两台白色 iPhone 并排同屏展示不同页面/联动状态，完整演示序列精确为 **13 秒**，在 `00:13` 处无痕循环（余额重置回初始值后重播一遍，全片 27.5s、60fps、无音频）。
- **三段核心交互转场**：
  1. **柱状图滑动擦洗（右机 Insights）**：光标横向扫过「Your Daily Rhythm」胶囊柱状图（13 / 15 / 16 Dec），选中柱子带弹簧过冲迅速长高；上方 3D 小插画同步做**缩放 + 旋转弹簧弹出**（咖啡杯 → 金币 → 黑胶唱片 → 购物袋），下方金额与账单明细实时切换。
  2. **列表项原地展开小票卡（左机 Home）**：点击「Blue Tokai Coffee」条目，该列表项作为原点**共享元素原地放大铺满屏幕**，核心是上下锯齿波浪边（scalloped/zigzag）的实体小票卡片；展开带层次错峰（背景先缩放，内部文案紧随淡入上移），3D 咖啡杯上方有**爱心与星光持续缓缓上浮淡出**的微循环；点深墨绿「Done」按钮后缩回原列表槽位。
  3. **双机联动存钱飞币（左机 Camera fund + 右机 Monthly plan）**：左机点击蜜桃色「Camera fund」卡展开存钱页，选中 `₹6,000` 预设胶囊并点「Confirm transfer」；右机同步自动切入同伴视图。确认瞬间，多枚印有 `₹` 的**立体金币从底部确认按钮呈抛物线飞射进入进度条**（左机入实心进度条，右机入 10 段胶囊进度条），金币落位瞬间金额从 `₹36,000` 快速滚动计数至 `₹42,000`（经过 `₹41,831` 等中间值），右机第 7 段胶囊由灰转绿并带轻微放大弹簧弹出。
- **底部悬浮胶囊导航栏与整体手感**：全程采用高弹性的**弹簧缓动（Spring Physics）**取代线性过渡；底部悬浮白色胶囊 Tab Bar 在小票或存钱浮层展开时顺滑向下滑出屏幕让出焦点，返回根页面时再带回弹升回原位。

## 5. 适用场景与复刻注意事项
- 适用：个人理财 / 记账 / 预算 / 储蓄目标类 App，健康、习惯、生活方式类 App 的友好化改版，App Store 截图与产品宣传动效，粉彩风 UI 组件库。
- 注意：
  - 风格核心是「纯白底 + 大面积粉彩圆角卡片 + 柔和 3D 小物件 + 深墨绿唯一深色强调」。深色只用于主按钮和选中态，不要大面积铺深色。
  - 粉彩色保持低饱和、明度高（薄荷绿 `#BDE39B`、天蓝 `#C3E0FF`、蜜桃 `#FFCDAE`、奶油黄 `#FFE1B0`），避免荧光色。
  - 卡片圆角统一约 20pt，按钮、标签、底部导航用全胶囊；保持约 31pt 的宽松边距。
  - 3D 插画要圆润、柔光、带轻微落地阴影，避免写实或硬边扁平图标。
  - 印度卢比与印度数字分组是原作内容，可按目标市场替换货币与格式。
  - 作者说明这是展示用动效，上线版会保留大部分动画并优化流畅度；复刻动效时注意性能。
  - 作品版权归原作者 Yash（@heyyashd），复刻仅作风格参考。
