#!/usr/bin/env python3
"""Build the awesome-ai-art gallery (one unified X style library) into ./gallery-site/_site (override with GALLERY_OUT).

Inputs : styles.jsonl (unified library), notes/*.md (detailed replication notes), assets/* (local media),
         shaders/*.glsl + shaders/styles.json (the twelve teapots), gallery-site/breakdowns.json (English titles, traits)
Outputs: _site/index.html, app.js, style.css, teapot*.js, bundle.js, fonts/*, media/*, data/styles.json,
         data/notes/<id>.json, assets/*  (assets already in _site and newer than their source are reused)
"""
import json, os, re, shutil, subprocess, gzip
from pathlib import Path
import markdown
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / 'gallery-site'
PUB = Path(os.environ.get('GALLERY_OUT') or (SITE / '_site')).resolve()
ASSETS = ROOT / 'assets'
NOTES = ROOT / 'notes'
OUT_A = PUB / 'assets'
MAX_IMG = 1600

def sh(cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

def fresh(src: Path, dst: Path) -> bool:
    return dst.exists() and dst.stat().st_size > 0 and dst.stat().st_mtime > src.stat().st_mtime

def opt_image(src: Path, dst_dir: Path) -> str:
    dst_dir.mkdir(parents=True, exist_ok=True)
    for ext in ('.jpg', '.webp'):
        if fresh(src, dst_dir / (src.stem + ext)):
            return src.stem + ext
    im = Image.open(src)
    w, h = im.size
    scale = min(1.0, MAX_IMG / max(w, h))
    if h > w * 2.2:  # very tall images (palette strips) keep width, cap height generously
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
    if fresh(src, dst):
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
    d.text((60, 60), '概念编辑插画封面系列', fill='#f2f2f2', font=F(44))
    d.text((60, 560), 'Conceptual Editorial Book-Cover System · 5 个子风格', fill='#b9bcc6', font=F(28))
    d.text((60, 700), '原参考图（站长上传的 14 张书籍卡片）未存档于 assets/，此处为占位封面', fill='#7d8190', font=F(22))
    im.save(dst, 'JPEG', quality=86)

if PUB.exists():
    if (PUB / 'data').exists():
        shutil.rmtree(PUB / 'data')
PUB.mkdir(parents=True, exist_ok=True)

asset_map = {}  # original basename -> public path
def process_asset(name):
    if name in asset_map:
        return asset_map[name]
    src = ASSETS / name
    if not src.exists():
        return None
    ext = src.suffix.lower()
    if ext in ('.jpg', '.jpeg', '.png', '.webp'):
        out = opt_image(src, OUT_A)
    elif ext == '.mp4':
        out = opt_video(src, OUT_A)
    else:
        OUT_A.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, OUT_A / name)
        out = name
    asset_map[name] = 'assets/' + out
    return asset_map[name]

COVER_PREF = {
    '002': '002-thecuvii-allo-card.jpg', '003': '003-threejs-crossroad-preview.jpg',
    '004': '004-ig-DgkceFOoIMu-slide01-cover.jpg', '005': '005-threejs-slipslide-preview.jpg',
    '006': '006-kaitoai-attention-preview.jpg', '007': '007-shellywangcat-preview.jpg',
    '008': '008-pierscowburn-jelly-preview.jpg', '009': '009-ethanm876-stickman-v1-preview.jpg',
    '010': '010-amananimates-footer-preview.jpg', '011': '011-heydamir-icons-contact-sheet.jpg',
    '012': '012-heyyashd-app-preview.jpg', '013': '013-polymetai-palettes-contact-sheet.jpg',
    '014': '014-pulkit-kudiwal-bot-ad-preview.jpg', '015': '015-fromultraviolet-misty-town-preview.jpg',
    '016': '016-nerunerumare-snow-night-preview.jpg', '017': '017-drugondragon-riso-wireframe-city.jpg', '018': '018-devteamdrew-chalk-run-preview.jpg', '019': '019-chirovisuals-tidetown-preview.jpg',
}

def render_note(path: Path, ref: str) -> str:
    body = path.read_text()
    def repl(m):
        return asset_map.get(m.group(1), m.group(0))
    body = re.sub(r'(?:\.\./|\./)?assets/([A-Za-z0-9._-]+\.(?:jpg|jpeg|png|webp|mp4|woff2))', repl, body)
    html = markdown.markdown(body, extensions=['tables', 'fenced_code', 'sane_lists', 'nl2br'])
    html = re.sub(r'(assets/[A-Za-z0-9._-]+\.(?:jpg|webp|png))', r'<a href="\1" target="_blank" rel="noreferrer noopener"><img class="inline-thumb" loading="lazy" src="\1" alt=""></a>', html)
    html = re.sub(r'(?<!href=")(?<!">)(https?://[^\s<>"\')）]+)', r'<a href="\1" target="_blank" rel="noreferrer noopener">\1</a>', html)
    html = re.sub(r'(assets/[A-Za-z0-9._-]+\.mp4)', r'<a href="\1" target="_blank" rel="noreferrer noopener">▶ \1</a>', html)
    return html

# ---------- unified library ----------
rows = [json.loads(l) for l in (ROOT / 'styles.jsonl').read_text().splitlines() if l.strip()]
cats = list(dict.fromkeys(r['category'] for r in rows if r.get('category')))
VIDEO_HOST = 'https://video.twimg.com/'
out, details, seen = [], {}, set()
notes_count = 0
for r in rows:
    key = r['id']
    if key in seen:
        raise SystemExit(f'duplicate id in styles.jsonl: {key}')
    seen.add(key)
    thumb = next((u for u in r.get('media_urls') or [] if 'pbs.twimg.com' in u), '')
    mt = (r.get('media_type') or 'photo').split(',')
    m = 'video' if 'video' in mt else ('animated_gif' if 'animated_gif' in mt else 'photo')
    t = re.sub(r'\s*https://t\.co/\w+', '', r.get('text') or '').strip()
    if len(t) > 200:
        t = t[:200] + '…'
    demo = (r.get('demo_urls') or [''])[0]
    ref = r.get('legacy_ref', '')
    has_notes = 1 if r.get('notes') else 0
    clip = next((u for u in r.get('media_urls') or [] if u.startswith(VIDEO_HOST)), '')[len(VIDEO_HOST):]
    local_cover = ''
    if has_notes:
        notes_count += 1
        note_path = ROOT / r['notes']
        media = []
        if ref and not ref.startswith('S'):
            names = sorted(set(re.findall(r'(' + ref + r'-[A-Za-z0-9._-]+\.(?:jpg|jpeg|png|webp|mp4|woff2))', note_path.read_text())) |
                           {p.name for p in ASSETS.glob(ref + '-*')})
            for n in names:
                p = process_asset(n)
                if not p:
                    continue
                kind = 'video' if n.endswith('.mp4') else ('font' if n.endswith('.woff2') else 'image')
                media.append({'src': p, 'name': n, 'kind': kind})
            if ref == '001':
                OUT_A.mkdir(parents=True, exist_ok=True)
                make_001_cover(OUT_A / '001-placeholder-cover.jpg')
                local_cover = 'assets/001-placeholder-cover.jpg'
            else:
                local_cover = process_asset(COVER_PREF.get(ref, '')) or ''
                if not local_cover:
                    imgs = [x for x in media if x['kind'] == 'image']
                    local_cover = imgs[0]['src'] if imgs else ''
        else:
            lp = r.get('local_preview') or ''
            if lp:
                p = process_asset(Path(lp).name)
                if p:
                    local_cover = p
                    media.append({'src': p, 'name': Path(lp).name, 'kind': 'image'})
        clip = next((x['src'] for x in media if x['kind'] == 'video'), clip)
        details[key] = {
            'title': r.get('title', ''), 'tags': r.get('tags', []), 'medium': r.get('medium', ''), 'usage': r.get('usage', ''),
            'source_text': r.get('source_text', ''), 'added_at': r.get('added_at', ''), 'ref': ref,
            'note': r['notes'], 'media': media, 'html': render_note(note_path, ref),
        }
    out.append([key, r.get('author_handle', ''), r.get('author_name', ''), cats.index(r['category']) if r.get('category') in cats else -1,
                r.get('likes'), r.get('views'), r.get('bookmarks'), (r.get('created_at') or '')[:10], t, m, thumb, demo,
                has_notes, r.get('title', '') if has_notes else '', ref, local_cover, r.get('platform', 'x'), r.get('url', ''),
                r.get('added_at', ''), clip] + ([r['notes'], r.get('tags', [])] if has_notes else []))

(PUB / 'data' / 'notes').mkdir(parents=True, exist_ok=True)
s = json.dumps({'cats': cats, 'rows': out}, ensure_ascii=False, separators=(',', ':'))
(PUB / 'data' / 'styles.json').write_text(s)
for k, v in details.items():
    (PUB / 'data' / 'notes' / (k + '.json')).write_text(json.dumps(v, ensure_ascii=False, separators=(',', ':')))

# ---------- hero: shaders, category names, English titles ----------
styles = json.loads((ROOT / 'shaders' / 'styles.json').read_text())
breakdowns = json.loads((SITE / 'breakdowns.json').read_text())
if {s['id'] for s in styles} != set(cats):
    raise SystemExit('shaders/styles.json and the categories in styles.jsonl differ')
no_title = [d['ref'] for d in details.values() if d['ref'] not in breakdowns]
if no_title:
    raise SystemExit(f'gallery-site/breakdowns.json has no English title for: {no_title}')
count = {c: sum(1 for r in rows if r.get('category') == c) for c in cats}
glsl = {p.stem: p.read_text() for p in sorted((ROOT / 'shaders').glob('*.glsl'))}
bundle = {'styles': [{**s, 'n': count[s['id']]} for s in styles], 'glsl': glsl, 'breakdowns': breakdowns}
(PUB / 'bundle.js').write_text('window.ART=' + json.dumps(bundle, ensure_ascii=False, separators=(',', ':')) + ';')

# ---------- static files ----------
page = (SITE / 'index.html').read_text()
for k, v in {'TOTAL': len(rows), 'NOTES': notes_count, 'AUTHORS': len({r['author_handle'] for r in rows if r.get('author_handle')}),
             'MOVING': sum(1 for r in out if r[9] != 'photo'), 'CATS': len(cats)}.items():
    page = page.replace('{{' + k + '}}', f'{v:,}')
(PUB / 'index.html').write_text(page)
for f in ('app.js', 'style.css', 'teapot.js', 'teapot-data.js'):
    shutil.copy2(SITE / f, PUB / f)
shutil.copytree(SITE / 'fonts', PUB / 'fonts', dirs_exist_ok=True)
(PUB / 'media').mkdir(exist_ok=True)
for f in ('hero.jpg', 'social-preview.jpg'):
    shutil.copy2(ROOT / 'docs' / 'media' / f, PUB / 'media' / f)
(PUB / '.nojekyll').write_text('')

# ---------- checks ----------
refs = set()
for row in out:
    if row[15]:
        refs.add(row[15])
for v in details.values():
    for mm in v['media']:
        refs.add(mm['src'])
    refs.update(re.findall(r'(?:href|src)="(assets/[^"]+)"', v['html']))
missing = sorted(x for x in refs if not (PUB / x).exists())
published = {str(p.relative_to(PUB)) for p in OUT_A.rglob('*') if p.is_file()}
orphans = sorted(published - refs)
for x in orphans:  # left over from an earlier build
    (PUB / x).unlink()
big = [str(p) for p in PUB.rglob('*') if p.is_file() and p.stat().st_size > 20 * 1024 * 1024]
total = sum(p.stat().st_size for p in PUB.rglob('*') if p.is_file())
print(json.dumps({'total': len(out), 'with_notes': notes_count, 'note_files': len(details), 'styles_json_bytes': len(s.encode()),
                  'styles_json_gzip': len(gzip.compress(s.encode())), 'asset_refs': len(refs), 'missing_assets': missing,
                  'removed_stale_assets': orphans, 'files': sum(1 for p in PUB.rglob('*') if p.is_file()),
                  'total_MB': round(total / 1e6, 1), 'over_20MB': big}, ensure_ascii=False, indent=1))
if missing:
    raise SystemExit('missing assets')
