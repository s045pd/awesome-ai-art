#!/usr/bin/env python3
"""Build the awesome-ai-art gallery static site into ./gallery-site/_site (override with GALLERY_OUT)."""
import json, os, re, shutil, subprocess, gzip
from pathlib import Path
import markdown
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / 'gallery-site'
PUB = Path(os.environ.get('GALLERY_OUT') or (SITE / '_site')).resolve()
ASSETS = ROOT / 'assets'
OUT_A = PUB / 'assets'
MAX_IMG = 1600

def sh(cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

def opt_image(src: Path, dst_dir: Path) -> str:
    """Resize/convert an image; returns output filename."""
    dst_dir.mkdir(parents=True, exist_ok=True)
    im = Image.open(src)
    w, h = im.size
    scale = min(1.0, MAX_IMG / max(w, h))
    # very tall images (palette strips) keep width, cap height generously
    if h > w * 2.2:
        scale = min(1.0, 900 / w)
    if scale < 1.0:
        im = im.resize((max(1, int(w * scale)), max(1, int(h * scale))), Image.LANCZOS)
    has_alpha = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
    if has_alpha and src.suffix.lower() in ('.png', '.webp'):
        name = src.stem + '.webp'
        im.convert('RGBA').save(dst_dir / name, 'WEBP', quality=84, method=5)
    else:
        name = src.stem + '.jpg'
        im.convert('RGB').save(dst_dir / name, 'JPEG', quality=84, optimize=True, progressive=True)
    return name

def opt_video(src: Path, dst_dir: Path) -> str:
    dst_dir.mkdir(parents=True, exist_ok=True)
    name = src.stem + '.mp4'
    dst = dst_dir / name
    if dst.exists() and dst.stat().st_mtime > src.stat().st_mtime:
        return name
    sh(['ffmpeg', '-y', '-i', str(src), '-vf', "scale='min(1280,iw)':-2", '-c:v', 'libx264', '-preset', 'slow',
        '-crf', '27', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', str(dst)])
    if dst.stat().st_size > 20 * 1024 * 1024:
        sh(['ffmpeg', '-y', '-i', str(src), '-vf', "scale='min(960,iw)':-2", '-c:v', 'libx264', '-preset', 'slow',
            '-crf', '31', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', str(dst)])
    return name

def make_001_cover(dst: Path):
    W, H = 1200, 800
    im = Image.new('RGB', (W, H), '#15171c')
    d = ImageDraw.Draw(im)
    fonts = ['/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', '/usr/share/fonts/truetype/noto/NotoSansCJK-Bold.ttc',
             '/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc']
    fp = next((f for f in fonts if os.path.exists(f)), None)
    def F(sz):
        return ImageFont.truetype(fp, sz) if fp else ImageFont.load_default()
    cols = ['#E8835A', '#F2C14E', '#3B4C9E', '#7FB069', '#C77DFF']
    labels = ['清线等距信息图', '柔和渐变扁平', '极简瑞士海报', '颗粒肌理孔版画', '柔和 3D 等距几何']
    cw, gap = 180, 30
    x0 = (W - (cw * 5 + gap * 4)) // 2
    for i, c in enumerate(cols):
        x = x0 + i * (cw + gap)
        d.rounded_rectangle([x, 170, x + cw, 170 + 300], 22, fill=c)
        d.rectangle([x, 400, x + cw, 470], fill='#00000055')
        d.rounded_rectangle([x, 440, x + cw, 470], 22, fill=c)
        d.text((x + 14, 418), labels[i], fill='white', font=F(20))
    d.text((60, 60), '001 · 概念编辑插画封面系列', fill='#f2f2f2', font=F(44))
    d.text((60, 560), 'Conceptual Editorial Book-Cover System · 5 个子风格', fill='#b9bcc6', font=F(28))
    d.text((60, 700), '原参考图（站长上传的 14 张书籍卡片）未存档于 assets/，此处为占位封面', fill='#7d8190', font=F(22))
    im.save(dst, 'JPEG', quality=86)

# ---------- ledger ----------
ledger = {}
for line in (ROOT / 'ledger.md').read_text().splitlines():
    m = re.match(r'\| (\d{3}) \|', line)
    if not m:
        continue
    cells = [c.strip() for c in line.strip().strip('|').split('|')]
    ledger[cells[0]] = cells

asset_map = {}  # original basename -> public path
def process_asset(name):
    if name in asset_map:
        return asset_map[name]
    src = ASSETS / name
    if not src.exists():
        return None
    ext = src.suffix.lower()
    if ext in ('.jpg', '.jpeg', '.png', '.webp'):
        out = opt_image(src, OUT_A / 'cases')
    elif ext == '.mp4':
        out = opt_video(src, OUT_A / 'cases')
    else:
        (OUT_A / 'cases').mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, OUT_A / 'cases' / name)
        out = name
    asset_map[name] = 'assets/cases/' + out
    return asset_map[name]

COVER_PREF = {
    '001': None,
    '002': '002-thecuvii-allo-card.jpg',
    '003': '003-threejs-crossroad-preview.jpg',
    '004': '004-ig-DgkceFOoIMu-slide01-cover.jpg',
    '005': '005-threejs-slipslide-preview.jpg',
    '006': '006-kaitoai-attention-preview.jpg',
    '007': '007-shellywangcat-preview.jpg',
    '008': '008-pierscowburn-jelly-preview.jpg',
    '009': '009-ethanm876-stickman-v1-preview.jpg',
    '010': '010-amananimates-footer-preview.jpg',
    '011': '011-heydamir-icons-contact-sheet.jpg',
    '012': '012-heyyashd-app-preview.jpg',
    '013': '013-polymetai-palettes-contact-sheet.jpg',
    '014': '014-pulkit-kudiwal-bot-ad-preview.jpg',
    '015': '015-fromultraviolet-misty-town-preview.jpg',
    '016': '016-nerunerumare-snow-night-preview.jpg',
    '017': '017-drugondragon-riso-wireframe-city.jpg',
}

cases = []
for cf in sorted((ROOT / 'cases').glob('*.md')):
    cid = cf.name[:3]
    body = cf.read_text()
    if cid == '001':
        # drop compatibility pointer line
        body = re.sub(r'^> 已迁移至.*\n', '', body, flags=re.M)
    names = sorted(set(re.findall(r'(' + cid + r'-[A-Za-z0-9._-]+\.(?:jpg|jpeg|png|webp|mp4|woff2))', body)) |
                   {p.name for p in ASSETS.glob(cid + '-*')})
    media = []
    for n in names:
        p = process_asset(n)
        if not p:
            continue
        kind = 'video' if n.endswith('.mp4') else ('font' if n.endswith('.woff2') else 'image')
        media.append({'src': p, 'name': n, 'kind': kind})
    # rewrite references to public paths
    def repl(m):
        n = m.group(1)
        return asset_map.get(n, m.group(0))
    body_rw = re.sub(r'(?:./)?(?:\.\./)?assets/(' + cid + r'-[A-Za-z0-9._-]+\.(?:jpg|jpeg|png|webp|mp4|woff2))', repl, body)
    html = markdown.markdown(body_rw, extensions=['tables', 'fenced_code', 'sane_lists', 'nl2br'])
    # inline images for public asset refs in text
    html = re.sub(r'(assets/cases/[A-Za-z0-9._-]+\.(?:jpg|webp|png))', r'<a href="\1" target="_blank" rel="noreferrer noopener"><img class="inline-thumb" loading="lazy" src="\1" alt=""></a>', html)
    html = re.sub(r'(?<!href=")(?<!">)(https?://[^\s<>"\')）]+)', r'<a href="\1" target="_blank" rel="noreferrer noopener">\1</a>', html)
    html = re.sub(r'(assets/cases/[A-Za-z0-9._-]+\.mp4)', r'<a href="\1" target="_blank" rel="noreferrer noopener">▶ \1</a>', html)
    row = ledger.get(cid, [])
    title = row[1] if row else cf.stem
    h1 = re.search(r'^# (.+)$', body, re.M)
    src_links = []
    if row:
        src_links = re.findall(r'\((https?://[^)]+)\)', row[5])
    if not src_links:
        src_links = re.findall(r'来源链接\s*\|\s*(https?://[^\s|]+)', body)[:1]
    cover_name = COVER_PREF.get(cid)
    if cid == '001':
        (OUT_A / 'cases').mkdir(parents=True, exist_ok=True)
        make_001_cover(OUT_A / 'cases' / '001-placeholder-cover.jpg')
        cover = 'assets/cases/001-placeholder-cover.jpg'
    else:
        cover = process_asset(cover_name) if cover_name else None
        if not cover:
            imgs = [m for m in media if m['kind'] == 'image']
            cover = imgs[0]['src'] if imgs else ''
    tags = [t.strip() for t in re.split(r'[、,，]', row[3])] if row else []
    cases.append({
        'id': cid, 'title': title, 'heading': h1.group(1) if h1 else title,
        'medium': row[2] if row else '', 'tags': tags, 'usage': row[4] if row else '',
        'source_text': re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', row[5]) if row else '',
        'source_links': src_links, 'date': row[7] if row else '',
        'cover': cover, 'media': media, 'html': html,
    })

(PUB / 'data').mkdir(parents=True, exist_ok=True)
(PUB / 'data' / 'cases.json').write_text(json.dumps(cases, ensure_ascii=False, separators=(',', ':')))

# ---------- scouting 16 ----------
sc = ROOT / 'scouting'
md = (sc / '2026-12-21-x-frontend-visual-styles.md').read_text()
scout_assets = sc / '2026-12-21-assets'
(OUT_A / 'scouting').mkdir(parents=True, exist_ok=True)
items = []
section = ''
blocks = re.split(r'\n(?=## |### )', md)
for b in blocks:
    if b.startswith('## '):
        section = b.splitlines()[0][3:].strip()
        continue
    m = re.match(r'### (S\d+)｜(.+)', b)
    if not m:
        continue
    sid, title = m.group(1), m.group(2).strip()
    fields = {}
    for ln in b.splitlines()[1:]:
        fm = re.match(r'- \*\*(.+?)\*\*：(.+)', ln)
        if fm:
            fields[fm.group(1)] = fm.group(2).strip()
    src = fields.get('来源', '')
    url = re.search(r'https://x\.com/\S+?/status/\d+', src)
    author = re.search(r'@\w+', src)
    likes = re.search(r'赞 (\d+)', src)
    bms = re.search(r'收藏 (\d+)', src)
    img = next(iter(sorted(scout_assets.glob(sid + '-*.jpg'))), None)
    img_path = 'assets/scouting/' + opt_image(img, OUT_A / 'scouting') if img else ''
    items.append({'id': sid, 'title': title, 'section': section, 'url': url.group(0) if url else '',
                  'author': author.group(0) if author else '', 'likes': int(likes.group(1)) if likes else None,
                  'bookmarks': int(bms.group(1)) if bms else None, 'source': src, 'visual': fields.get('视觉特征拆解', ''),
                  'stack': fields.get('前端复刻技术栈', ''), 'usage': fields.get('适合做什么产品', ''), 'image': img_path,
                  'top5': sid in ('S09', 'S02', 'S13', 'S01', 'S08')})
sheets = ['assets/scouting/' + opt_image(scout_assets / f, OUT_A / 'scouting') for f in ('contact-sheet-1.jpg', 'contact-sheet-2.jpg')]
top5_md = md.split('## Top 5', 1)
extra_html = markdown.markdown('## Top 5' + top5_md[1], extensions=['tables']) if len(top5_md) > 1 else ''
extra_html = re.sub(r'(?<!href=")(https?://[^\s<>"\')）]+)', r'<a href="\1" target="_blank" rel="noreferrer noopener">\1</a>', extra_html)
(PUB / 'data' / 'scouting.json').write_text(json.dumps({'items': items, 'sheets': sheets, 'top5_html': extra_html}, ensure_ascii=False, separators=(',', ':')))

# ---------- x10k ----------
rows = [json.loads(l) for l in (ROOT / 'x-10k' / 'styles.jsonl').read_text().splitlines() if l.strip()]
cats = list(dict.fromkeys(r['category'] for r in rows))
out = []
seen = set()
for r in rows:
    if r['id'] in seen:
        continue
    seen.add(r['id'])
    thumb = next((u for u in r['media_urls'] if 'pbs.twimg.com' in u), '')
    mt = r['media_type'].split(',')
    m = 'video' if 'video' in mt else ('animated_gif' if 'animated_gif' in mt else 'photo')
    t = re.sub(r'\s*https://t\.co/\w+', '', r['text']).strip()
    if len(t) > 200:
        t = t[:200] + '…'
    demo = (r.get('demo_urls') or [''])[0]
    out.append([r['id'], r['author_handle'], r['author_name'], cats.index(r['category']), r['likes'], r['views'],
                r['bookmarks'], r['created_at'][:10], t, m, thumb, demo])
s = json.dumps({'cats': cats, 'rows': out}, ensure_ascii=False, separators=(',', ':'))
(PUB / 'data' / 'x10k.json').write_text(s)

# ---------- static files ----------
for f in ('index.html', 'app.js', 'style.css'):
    shutil.copy2(SITE / f, PUB / f)
(PUB / '.nojekyll').write_text('')

big = [str(p) for p in PUB.rglob('*') if p.is_file() and p.stat().st_size > 20 * 1024 * 1024]
total = sum(p.stat().st_size for p in PUB.rglob('*') if p.is_file())
print(json.dumps({'cases': len(cases), 'scouting': len(items), 'x10k': len(out), 'x10k_bytes': len(s.encode()),
                  'x10k_gzip': len(gzip.compress(s.encode())), 'files': sum(1 for p in PUB.rglob('*') if p.is_file()),
                  'total_MB': round(total / 1e6, 1), 'over_20MB': big}, ensure_ascii=False))
for c in cases:
    print(c['id'], c['cover'], len(c['media']), c['source_links'][:1], c['title'][:30])
