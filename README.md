# awesome-ai-art

一套**可用代码实现**的视觉 / 美术风格集合，统一整理为一个 **X 风格库**，涵盖 CSS、SVG、Canvas、WebGL/Shader、Three.js、UI 微交互、像素 / 复古 OS、半调 / 抖动、生成艺术、混帧动效等，可用于建站、产品视觉与动效复刻参考。

🌐 **在线展示**：https://s045pd.github.io/awesome-ai-art/

## 内容

- **X 风格库**：共 **5,027 条**去重后的风格条目，每条包含作者、正文、分类、媒体类型、互动数据（点赞 / 收藏 / 浏览）与原帖链接。
- 其中 **33 条**附有**详细拆解笔记**（构图、配色、材质 / 线条、动效机制、前端复刻要点）和本地预览图片 / 视频，可在展示站中通过「仅看含详细拆解」筛选。
- 收录标准与清洗方法见 [LIBRARY.md](./LIBRARY.md)。

## 目录结构

```text
awesome-ai-art/
├── styles.jsonl            # X 风格库（5,027 条，每行一条 JSON）
├── styles.csv              # X 风格库（同上，CSV 格式）
├── notes/                  # 详细拆解笔记（Markdown，对应 styles.jsonl 中的 notes 字段）
├── assets/                 # 拆解条目的本地素材（图片 / 视频）
├── LIBRARY.md              # 收录标准与清洗方法说明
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
