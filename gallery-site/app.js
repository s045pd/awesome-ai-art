(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = (n) => n == null ? '—' : n >= 10000 ? (n / 10000).toFixed(n >= 100000 ? 0 : 1).replace(/\.0$/, '') + '万' : n.toLocaleString('en-US');
const CAT_ZH = {
  'motion-graphics-ads': '动效广告与品牌短片', 'skeuomorphic-tactile': '拟物硬件与触感交互', 'print-halftone-dither': '印刷 / 半调 / 抖动',
  'app-saas-ui': 'App / SaaS 界面', 'editorial-typography': '编辑风与字体排版', 'retro-os-pixel': '复古 OS / 像素',
  'landing-portfolio-showcase': '落地页与作品集', 'game-ui-hud-art': '游戏 UI / HUD 美术', 'webgl-shaders-3d': 'WebGL / Shader / 3D',
  'icons-brand-creative-coding': '图标 / 品牌 / 创意编程', 'isometric-miniature-toon': '等距 / 微缩 / 卡通 3D', 'ui-micro-interactions': 'UI 微动效'
};
const MEDIA_ZH = { video: '▶ 视频', photo: '图片', animated_gif: 'GIF 动图' };

function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.remove('hidden'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.add('hidden'), 1400); }
async function copyText(s) { try { await navigator.clipboard.writeText(s); toast('已复制链接'); } catch (e) { const ta = document.createElement('textarea'); ta.value = s; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); toast('已复制链接'); } }

const lb = $('#lightbox');
function openLightbox(src, tall) { lb.querySelector('img').src = src; lb.classList.toggle('tall', !!tall); lb.classList.remove('hidden'); }
lb.addEventListener('click', () => lb.classList.add('hidden'));

const tabs = ['cases', 'x10k', 'scout'];
function showTab(name) {
  if (!tabs.includes(name)) name = 'cases';
  $$('.tab').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  tabs.forEach(t => $('#tab-' + t).classList.toggle('hidden', t !== name));
  if (name === 'x10k') loadX();
  if (name === 'scout') loadScout();
  history.replaceState(null, '', '#' + name);
}
$$('.tab').forEach(b => b.addEventListener('click', () => showTab(b.dataset.tab)));

let CASES = [];
async function loadCases() {
  CASES = await (await fetch('data/cases.json')).json();
  $('#cnt-cases').textContent = CASES.length;
  renderCases();
}
function renderCases() {
  const q = $('#case-search').value.trim().toLowerCase();
  const list = CASES.filter(c => !q || [c.id, c.title, c.medium, c.usage, c.source_text, ...(c.tags || [])].join(' ').toLowerCase().includes(q));
  $('#case-result').textContent = q ? `${list.length} / ${CASES.length} 个案例` : '';
  $('#case-grid').innerHTML = list.map(c => `
    <article class="card" data-id="${c.id}">
      <div class="cover" data-open="${c.id}"><img loading="lazy" src="${esc(c.cover)}" alt="${esc(c.title)}"><span class="badge">${c.id}</span>${c.media.some(m => m.kind === 'video') ? '<span class="badge r">▶ 含视频</span>' : ''}</div>
      <div class="body">
        <h3 data-open="${c.id}">${esc(c.title)}</h3>
        <div class="meta"><span>${esc(c.medium)}</span>${c.date ? `<span>收录 ${esc(c.date)}</span>` : ''}</div>
        <div class="tags">${(c.tags || []).slice(0, 6).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        <div class="meta">${esc(c.source_text)}</div>
        <div class="actions">
          <button class="btn primary" data-open="${c.id}">查看复刻档案</button>
          ${c.source_links[0] ? `<a class="btn" href="${esc(c.source_links[0])}" target="_blank" rel="noreferrer noopener">看原帖 ↗</a>` : ''}
        </div>
      </div>
    </article>`).join('') || '<p class="muted">没有匹配的案例</p>';
}
$('#case-search').addEventListener('input', renderCases);
document.addEventListener('click', (e) => {
  const o = e.target.closest('[data-open]');
  if (o) openCase(o.dataset.open);
});

const drawer = $('#drawer');
function openCase(id) {
  const c = CASES.find(x => x.id === id); if (!c) return;
  $('#drawer-title').textContent = `${c.id}｜${c.title}`;
  const src = $('#drawer-src');
  if (c.source_links[0]) { src.href = c.source_links[0]; src.classList.remove('hidden'); } else src.classList.add('hidden');
  const order = [...c.media].sort((a, b) => (a.kind === 'video' ? 0 : 1) - (b.kind === 'video' ? 0 : 1));
  $('#drawer-media').innerHTML = order.map(m => m.kind === 'video'
    ? `<figure><video src="${esc(m.src)}" controls preload="metadata" playsinline></video><figcaption>${esc(m.name)}</figcaption></figure>`
    : m.kind === 'image' ? `<figure><img loading="lazy" src="${esc(m.src)}" alt="${esc(m.name)}" data-lb="${esc(m.src)}"><figcaption>${esc(m.name)}</figcaption></figure>`
    : `<figure><figcaption><a href="${esc(m.src)}" download>${esc(m.name)}（字体文件）</a></figcaption></figure>`).join('');
  $('#drawer-body').innerHTML = c.html;
  drawer.classList.remove('hidden'); drawer.setAttribute('aria-hidden', 'false');
  $('.drawer-panel').scrollTop = 0; document.body.style.overflow = 'hidden';
  history.replaceState(null, '', '#cases/' + id);
}
function closeDrawer() { drawer.classList.add('hidden'); drawer.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; $$('#drawer-media video').forEach(v => v.pause()); history.replaceState(null, '', '#cases'); }
drawer.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeDrawer(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (!lb.classList.contains('hidden')) lb.classList.add('hidden'); else if (!drawer.classList.contains('hidden')) closeDrawer(); } });
document.addEventListener('click', (e) => { const im = e.target.closest('[data-lb], .inline-thumb'); if (im && !im.closest('.xcard')) { e.preventDefault(); openLightbox(im.dataset.lb || im.src, im.naturalHeight > im.naturalWidth * 2.2); } });

const BATCH = 60;
let X = null, filtered = [], shown = 0, loadingX = null;
const st = { q: '', cat: -1, media: 'all', likes: 0, sort: 'likes' };
function loadX() {
  if (X) return Promise.resolve();
  if (loadingX) return loadingX;
  $('#x-loading').textContent = '正在加载风格库…';
  loadingX = fetch('data/x10k.json').then(r => r.json()).then(d => {
    X = d.rows.map(r => ({ id: r[0], author: r[1], name: r[2], cat: r[3], likes: r[4], views: r[5], bm: r[6], date: r[7], text: r[8], media: r[9], thumb: r[10], demo: r[11],
      hay: (r[8] + ' @' + r[1] + ' ' + r[2] + ' ' + d.cats[r[3]] + ' ' + (CAT_ZH[d.cats[r[3]]] || '') + ' ' + r[0]).toLowerCase() }));
    X.cats = d.cats;
    buildPills();
    $('#cnt-x10k').textContent = X.length.toLocaleString('en-US');
    $('#x-loading').textContent = '';
    applyX();
  }).catch(err => { $('#x-loading').textContent = '加载失败：' + err; });
  return loadingX;
}
function buildPills() {
  const counts = X.cats.map(() => 0); X.forEach(r => counts[r.cat]++);
  $('#x-cats').innerHTML = `<button class="pill active" data-c="-1">全部分类 <span class="n">${X.length.toLocaleString('en-US')}</span></button>` +
    X.cats.map((c, i) => ({ c, i, n: counts[i] })).sort((a, b) => b.n - a.n).map(o => `<button class="pill" data-c="${o.i}">${esc(CAT_ZH[o.c] || o.c)} <span class="n">${o.n.toLocaleString('en-US')}</span></button>`).join('');
}
$('#x-cats').addEventListener('click', e => { const b = e.target.closest('.pill'); if (!b) return; st.cat = +b.dataset.c; $$('#x-cats .pill').forEach(p => p.classList.toggle('active', p === b)); applyX(); });
function segBind(sel, key, num) { $(sel).addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st[key] = num ? +b.dataset.v : b.dataset.v; $$(sel + ' button').forEach(x => x.classList.toggle('active', x === b)); applyX(); }); }
segBind('#x-media', 'media'); segBind('#x-likes', 'likes', true);
$('#x-sort').addEventListener('change', e => { st.sort = e.target.value; applyX(); });
let qt; $('#x-search').addEventListener('input', e => { clearTimeout(qt); qt = setTimeout(() => { st.q = e.target.value.trim().toLowerCase(); applyX(); }, 120); });

function applyX() {
  if (!X) return;
  const terms = st.q.split(/\s+/).filter(Boolean);
  filtered = X.filter(r => (st.cat < 0 || r.cat === st.cat) && (st.media === 'all' || r.media === st.media) && r.likes >= st.likes && terms.every(t => r.hay.includes(t)));
  const s = st.sort;
  filtered.sort(s === 'bookmarks' ? (a, b) => b.bm - a.bm : s === 'views' ? (a, b) => b.views - a.views : s === 'newest' ? (a, b) => b.date.localeCompare(a.date) || b.likes - a.likes : (a, b) => b.likes - a.likes);
  shown = 0; $('#x-grid').innerHTML = '';
  renderMore();
}
function thumbUrl(u) { if (!u) return ''; return u.includes('pbs.twimg.com/media/') ? u + (u.includes('?') ? '&' : '?') + 'name=small' : u; }
function cardHtml(r) {
  const url = `https://x.com/${r.author}/status/${r.id}`;
  return `<article class="xcard">
    <div class="thumb" data-lb="${esc(r.thumb)}">${r.thumb ? `<img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${esc(thumbUrl(r.thumb))}" alt="">` : ''}<span class="mt">${MEDIA_ZH[r.media] || r.media}</span></div>
    <div class="body">
      <div class="xhead"><a class="author" href="https://x.com/${esc(r.author)}" target="_blank" rel="noreferrer noopener" title="${esc(r.name)}">@${esc(r.author)}</a><span class="likes">♥ ${fmt(r.likes)}</span></div>
      <span class="cat-badge">${esc(CAT_ZH[X.cats[r.cat]] || X.cats[r.cat])}</span>
      ${r.text ? `<div class="xtext">${esc(r.text)}</div>` : ''}
      <div class="meta"><span>🔖 ${fmt(r.bm)}</span><span>👁 ${fmt(r.views)}</span><span>${esc(r.date)}</span></div>
      <div class="actions"><a class="btn primary" href="${url}" target="_blank" rel="noreferrer noopener">看原帖 ↗</a><button class="btn" data-copy="${url}">复制链接</button>${r.demo ? `<a class="btn" href="${esc(r.demo)}" target="_blank" rel="noreferrer noopener">演示站 ↗</a>` : ''}</div>
    </div></article>`;
}
function renderMore() {
  const slice = filtered.slice(shown, shown + BATCH);
  $('#x-grid').insertAdjacentHTML('beforeend', slice.map(cardHtml).join(''));
  shown += slice.length;
  $('#x-result').textContent = `共 ${filtered.length.toLocaleString('en-US')} 条 · 已显示 ${shown.toLocaleString('en-US')} 条`;
  const more = $('#x-more');
  more.classList.toggle('hidden', shown >= filtered.length);
  more.textContent = `加载更多（剩余 ${(filtered.length - shown).toLocaleString('en-US')} 条）`;
  if (!filtered.length) $('#x-grid').innerHTML = '<p class="muted">没有匹配的风格，换个关键词或放宽筛选试试。</p>';
}
$('#x-more').addEventListener('click', renderMore);
new IntersectionObserver((es) => { if (es[0].isIntersecting && X && !$('#tab-x10k').classList.contains('hidden') && shown < filtered.length) renderMore(); }, { rootMargin: '800px' }).observe($('#x-more'));
$('#x-grid').addEventListener('error', (e) => { const img = e.target; if (img.tagName !== 'IMG') return; const box = img.parentElement; box.classList.add('failed'); box.removeAttribute('data-lb'); if (!box.querySelector('.fb')) box.insertAdjacentHTML('beforeend', '<span class="fb">缩略图加载失败 · 点「看原帖」查看</span>'); }, true);
document.addEventListener('click', (e) => { const c = e.target.closest('[data-copy]'); if (c) copyText(c.dataset.copy); const t = e.target.closest('.xcard .thumb[data-lb]'); if (t && !t.classList.contains('failed')) { const im = t.querySelector('img'); openLightbox(t.dataset.lb, im && im.naturalHeight > im.naturalWidth * 2.2); } });

let scoutLoaded = false;
async function loadScout() {
  if (scoutLoaded) return; scoutLoaded = true;
  const d = await (await fetch('data/scouting.json')).json();
  $('#cnt-scout').textContent = d.items.length;
  $('#scout-sheets').innerHTML = d.sheets.map(s => `<img loading="lazy" src="${esc(s)}" data-lb="${esc(s)}" alt="总览拼图">`).join('');
  const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
  $('#scout-grid').innerHTML = d.items.map(it => `<article class="card">
    <div class="cover"><img loading="lazy" src="${esc(it.image)}" data-lb="${esc(it.image)}" alt="${esc(it.title)}"><span class="badge">${it.id}</span>${it.top5 ? '<span class="badge r top">★ Top 5 推荐</span>' : ''}</div>
    <div class="body">
      <div class="meta">${esc(it.section)}</div>
      <h3>${esc(it.title)}</h3>
      <div class="meta"><span>${esc(it.author)}</span>${it.likes != null ? `<span>♥ ${it.likes}</span>` : ''}${it.bookmarks != null ? `<span>🔖 ${it.bookmarks}</span>` : ''}</div>
      <div class="desc">${inline(it.visual)}</div>
      <details><summary>前端复刻技术栈 / 适合产品</summary><div class="desc"><b>技术栈：</b>${inline(it.stack)}</div><div class="desc"><b>适合：</b>${inline(it.usage)}</div></details>
      <div class="actions">${it.url ? `<a class="btn primary" href="${esc(it.url)}" target="_blank" rel="noreferrer noopener">看原帖 ↗</a><button class="btn" data-copy="${esc(it.url)}">复制链接</button>` : ''}</div>
    </div></article>`).join('');
  $('#scout-top5').innerHTML = d.top5_html;
}

loadCases().then(() => {
  const h = location.hash.slice(1);
  const m = h.match(/^cases\/(\d{3})$/);
  if (m) { showTab('cases'); openCase(m[1]); } else showTab(h || 'cases');
});
})();
