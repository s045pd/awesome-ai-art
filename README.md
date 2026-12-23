# awesome-ai-art

一套精选的**可用代码实现**的视觉 / 美术风格集合，涵盖 CSS、SVG、Canvas、WebGL/Shader、Three.js、UI 微交互、像素 / 复古 OS、半调 / 抖动、生成艺术、混帧动效等，可用于建站、产品视觉与动效复刻参考。

🌐 **在线展示**：https://s045pd.github.io/awesome-ai-art/

## 内容

| 部分 | 数量 | 说明 |
| --- | ---: | --- |
| 正式台账 | 17 套（001–017） | 逐案拆解的风格档案：构图、配色、材质 / 线条、动效机制与复刻要点，附原始素材 |
| 精选前端风格 | 16 套（S01–S16） | 来自 X 的高质感前端视觉候选，含视觉特征、前端复刻技术栈与适用产品 |
| X 风格库 | 4,994 条 | 从 X 高赞帖中清洗、去重后保留的代码可实现风格，含分类、互动数据与原帖链接 |

## 目录结构

```text
awesome-ai-art/
├── ledger.md               # 正式台账总表
├── index.md                # 风格库索引
├── cases/                  # 正式案例档案 001–017
├── assets/                 # 正式案例素材（图片 / 视频）
├── scouting/               # 精选前端风格 S01–S16 及预览图
├── x-10k/                  # X 风格库（4,994 条，jsonl / csv）
├── gallery-site/           # 展示站源码与构建脚本 build.py
└── .github/workflows/      # GitHub Pages 自动构建与部署
```

## 本地预览

```bash
pip install markdown pillow   # 另需安装 ffmpeg
python gallery-site/build.py  # 输出到 gallery-site/_site
python -m http.server -d gallery-site/_site 8000
```

然后打开 http://localhost:8000 。

## License

代码与整理内容以 [MIT License](./LICENSE) 发布。收录的图片、视频等素材版权归原作者所有，仅作风格研究与索引之用。
