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
const PLATFORM_ZH = { instagram: 'Instagram', upload: '上传参考图' };

function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.remove('hidden'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.add('hidden'), 1400); }
async function copyText(s) { try { await navigator.clipboard.writeText(s); toast('已复制链接'); } catch (e) { const ta = document.createElement('textarea'); ta.value = s; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); toast('已复制链接'); } }

const lb = $('#lightbox');
function openLightbox(src, tall) { lb.querySelector('img').src = src; lb.classList.toggle('tall', !!tall); lb.classList.remove('hidden'); }
lb.addEventListener('click', () => lb.classList.add('hidden'));

// row: [id, author, name, cat, likes, views, bookmarks, date, text, media, thumb, demo, has_notes, title, ref, local_cover, platform, url, added_at]
const BATCH = 60;
let X = null, byId = new Map(), filtered = [], shown = 0;
const st = { q: '', cat: -1, media: 'all', likes: 0, notes: false, sort: 'likes' };

function load() {
  $('#x-loading').textContent = '正在加载风格库…';
  return fetch('data/styles.json').then(r => r.json()).then(d => {
    X = d.rows.map(r => {
      const catName = d.cats[r[3]] || '';
      const o = { id: r[0], author: r[1], name: r[2], cat: r[3], likes: r[4], views: r[5], bm: r[6], date: r[7], text: r[8], media: r[9], thumb: r[10], demo: r[11],
        notes: !!r[12], title: r[13], ref: r[14], cover: r[15], platform: r[16] || 'x', url: r[17], added: r[18] };
      o.hay = [o.text, o.title, '@' + o.author, o.name, catName, CAT_ZH[catName] || '', o.id, o.ref, o.platform].join(' ').toLowerCase();
      byId.set(o.id, o);
      return o;
    });
    X.cats = d.cats;
    buildPills();
    $('#cnt-total').textContent = X.length.toLocaleString('en-US') + ' 条';
    $('#cnt-notes').textContent = X.filter(r => r.notes).length;
    $('#x-loading').textContent = '';
    apply();
    const h = decodeURIComponent(location.hash.slice(1));
    if (h && byId.has(h)) openDetail(h, true);
  }).catch(err => { $('#x-loading').textContent = '加载失败：' + err; });
}
function buildPills() {
  const counts = X.cats.map(() => 0); X.forEach(r => { if (r.cat >= 0) counts[r.cat]++; });
  $('#x-cats').innerHTML = `<button class="pill active" data-c="-1">全部分类 <span class="n">${X.length.toLocaleString('en-US')}</span></button>` +
    X.cats.map((c, i) => ({ c, i, n: counts[i] })).sort((a, b) => b.n - a.n).map(o => `<button class="pill" data-c="${o.i}">${esc(CAT_ZH[o.c] || o.c)} <span class="n">${o.n.toLocaleString('en-US')}</span></button>`).join('');
}
$('#x-cats').addEventListener('click', e => { const b = e.target.closest('.pill'); if (!b) return; st.cat = +b.dataset.c; $$('#x-cats .pill').forEach(p => p.classList.toggle('active', p === b)); apply(); });
function segBind(sel, key, num) { $(sel).addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st[key] = num ? +b.dataset.v : b.dataset.v; $$(sel + ' button').forEach(x => x.classList.toggle('active', x === b)); apply(); }); }
segBind('#x-media', 'media'); segBind('#x-likes', 'likes', true);
$('#x-notes').addEventListener('change', e => { st.notes = e.target.checked; apply(); });
$('#x-sort').addEventListener('change', e => { st.sort = e.target.value; apply(); });
let qt; $('#x-search').addEventListener('input', e => { clearTimeout(qt); qt = setTimeout(() => { st.q = e.target.value.trim().toLowerCase(); apply(); }, 120); });

const n0 = (v) => v == null ? -1 : v;
function apply() {
  if (!X) return;
  const terms = st.q.split(/\s+/).filter(Boolean);
  filtered = X.filter(r => (st.cat < 0 || r.cat === st.cat) && (st.media === 'all' || r.media === st.media) && (!st.notes || r.notes)
    && (st.likes === 0 || (r.likes != null && r.likes >= st.likes)) && terms.every(t => r.hay.includes(t)));
  const s = st.sort;
  const byLikes = (a, b) => n0(b.likes) - n0(a.likes);
  filtered.sort(s === 'bookmarks' ? (a, b) => n0(b.bm) - n0(a.bm) || byLikes(a, b)
    : s === 'views' ? (a, b) => n0(b.views) - n0(a.views) || byLikes(a, b)
    : s === 'newest' ? (a, b) => (b.date || b.added).localeCompare(a.date || a.added) || byLikes(a, b)
    : s === 'notes' ? (a, b) => (b.notes - a.notes) || byLikes(a, b)
    : byLikes);
  shown = 0; $('#x-grid').innerHTML = '';
  renderMore();
}
function thumbUrl(u) { if (!u) return ''; return u.includes('pbs.twimg.com/media/') ? u + (u.includes('?') ? '&' : '?') + 'name=small' : u; }
function srcLabel(r) { return r.url ? (r.platform === 'x' ? '看原帖 ↗' : '看来源 ↗') : ''; }
function cardHtml(r) {
  const img = r.cover || thumbUrl(r.thumb);
  const who = r.author ? `<a class="author" href="https://x.com/${esc(r.author)}" target="_blank" rel="noreferrer noopener" title="${esc(r.name)}">@${esc(r.author)}</a>`
    : `<span class="author">${esc(PLATFORM_ZH[r.platform] || r.platform)}</span>`;
  const catName = X.cats[r.cat] || '';
  return `<article class="xcard${r.notes ? ' noted' : ''}" data-id="${esc(r.id)}">
    <div class="thumb" data-detail="${esc(r.id)}">${img ? `<img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${esc(img)}" alt="${esc(r.title || '')}">` : ''}<span class="mt">${MEDIA_ZH[r.media] || r.media}</span>${r.notes ? '<span class="nb">含拆解</span>' : ''}</div>
    <div class="body">
      <div class="xhead">${who}<span class="likes">${r.likes != null ? '♥ ' + fmt(r.likes) : ''}</span></div>
      ${r.notes && r.title ? `<h3 class="xtitle" data-detail="${esc(r.id)}">${esc(r.title)}</h3>` : ''}
      <span class="cat-badge">${esc(CAT_ZH[catName] || catName)}</span>
      ${r.text ? `<div class="xtext">${esc(r.text)}</div>` : ''}
      <div class="meta">${r.bm != null ? `<span>🔖 ${fmt(r.bm)}</span>` : ''}${r.views != null ? `<span>👁 ${fmt(r.views)}</span>` : ''}${r.date ? `<span>${esc(r.date)}</span>` : (r.added ? `<span>收录 ${esc(r.added)}</span>` : '')}</div>
      <div class="actions">${r.notes ? `<button class="btn primary" data-detail="${esc(r.id)}">查看拆解</button>` : `<button class="btn" data-detail="${esc(r.id)}">详情</button>`}
        ${r.url ? `<a class="btn${r.notes ? '' : ' primary'}" href="${esc(r.url)}" target="_blank" rel="noreferrer noopener">${srcLabel(r)}</a>` : ''}
        ${r.demo ? `<a class="btn" href="${esc(r.demo)}" target="_blank" rel="noreferrer noopener">演示站 ↗</a>` : ''}</div>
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
new IntersectionObserver((es) => { if (es[0].isIntersecting && X && shown < filtered.length) renderMore(); }, { rootMargin: '800px' }).observe($('#x-more'));
$('#x-grid').addEventListener('error', (e) => { const img = e.target; if (img.tagName !== 'IMG') return; const box = img.parentElement; box.classList.add('failed'); if (!box.querySelector('.fb')) box.insertAdjacentHTML('beforeend', '<span class="fb">缩略图加载失败 · 点「看原帖」查看</span>'); }, true);

// ---------- detail drawer ----------
const drawer = $('#drawer');
const noteCache = new Map();
function metaTable(r) {
  const catName = X.cats[r.cat] || '';
  const rows = [
    ['作者', r.author ? `<a href="https://x.com/${esc(r.author)}" target="_blank" rel="noreferrer noopener">@${esc(r.author)}</a>${r.name && r.name !== r.author ? ' · ' + esc(r.name) : ''}` : esc(PLATFORM_ZH[r.platform] || r.platform)],
    ['来源', r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noreferrer noopener">${esc(r.url)}</a>` : '—'],
    ['分类', esc(CAT_ZH[catName] || catName)],
    ['媒体', esc(MEDIA_ZH[r.media] || r.media)],
    ['互动', [r.likes != null ? '♥ ' + fmt(r.likes) : '', r.bm != null ? '🔖 ' + fmt(r.bm) : '', r.views != null ? '👁 ' + fmt(r.views) : ''].filter(Boolean).join('　') || '—'],
    ['发布日期', esc(r.date || '—')],
  ];
  if (r.demo) rows.push(['演示 / 外链', `<a href="${esc(r.demo)}" target="_blank" rel="noreferrer noopener">${esc(r.demo)}</a>`]);
  return `<table><tbody>${rows.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</tbody></table>`;
}
function setSrc(r) {
  const src = $('#drawer-src');
  if (r.url) { src.href = r.url; src.textContent = r.platform === 'x' ? '原帖 ↗' : '来源 ↗'; src.classList.remove('hidden'); } else src.classList.add('hidden');
}
async function openDetail(id, fromHash) {
  const r = byId.get(id); if (!r) return;
  setSrc(r);
  $('#drawer-title').textContent = r.notes && r.title ? r.title : (r.author ? '@' + r.author : (r.title || r.id));
  if (r.notes) {
    $('#drawer-media').innerHTML = '';
    $('#drawer-body').innerHTML = '<p class="muted">正在加载拆解笔记…</p>';
    try {
      let d = noteCache.get(id);
      if (!d) { d = await (await fetch('data/notes/' + encodeURIComponent(id) + '.json')).json(); noteCache.set(id, d); }
      const order = [...d.media].sort((a, b) => (a.kind === 'video' ? 0 : 1) - (b.kind === 'video' ? 0 : 1));
      $('#drawer-media').innerHTML = order.map(m => m.kind === 'video'
        ? `<figure><video src="${esc(m.src)}" controls preload="metadata" playsinline></video><figcaption>${esc(m.name)}</figcaption></figure>`
        : m.kind === 'image' ? `<figure><img loading="lazy" src="${esc(m.src)}" alt="${esc(m.name)}" data-lb="${esc(m.src)}"><figcaption>${esc(m.name)}</figcaption></figure>`
        : `<figure><figcaption><a href="${esc(m.src)}" download>${esc(m.name)}（字体文件）</a></figcaption></figure>`).join('');
      const tags = (d.tags || []).length ? `<div class="tags">${d.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>` : '';
      $('#drawer-body').innerHTML = `<div class="detail-meta"><span class="nb-inline">含详细拆解</span>${d.medium ? `<span class="muted">${esc(d.medium)}</span>` : ''}${d.added_at ? `<span class="muted">收录 ${esc(d.added_at)}</span>` : ''}</div>${tags}` + d.html
        + `<p class="muted note-src">拆解笔记：<a href="https://github.com/s045pd/awesome-ai-art/blob/main/${esc(d.note)}" target="_blank" rel="noreferrer noopener">${esc(d.note)}</a></p>`;
    } catch (e) { $('#drawer-body').innerHTML = '<p class="muted">拆解笔记加载失败：' + esc(e) + '</p>'; }
  } else {
    const img = thumbUrl(r.thumb) ? r.thumb : '';
    $('#drawer-media').innerHTML = img ? `<figure><img loading="lazy" referrerpolicy="no-referrer" src="${esc(img)}" alt="" data-lb="${esc(img)}"></figure>` : '';
    $('#drawer-body').innerHTML = (r.text ? `<p class="detail-text">${esc(r.text)}</p>` : '') + metaTable(r)
      + `<div class="actions">${r.url ? `<a class="btn primary" href="${esc(r.url)}" target="_blank" rel="noreferrer noopener">看原帖 ↗</a><button class="btn" data-copy="${esc(r.url)}">复制链接</button>` : ''}</div>`;
  }
  drawer.classList.remove('hidden'); drawer.setAttribute('aria-hidden', 'false');
  $('.drawer-panel').scrollTop = 0; document.body.style.overflow = 'hidden';
  if (!fromHash) history.replaceState(null, '', '#' + encodeURIComponent(id));
}
function closeDrawer() { drawer.classList.add('hidden'); drawer.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; $$('#drawer-media video').forEach(v => v.pause()); $('#drawer-media').innerHTML = ''; history.replaceState(null, '', location.pathname + location.search); }
drawer.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeDrawer(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (!lb.classList.contains('hidden')) lb.classList.add('hidden'); else if (!drawer.classList.contains('hidden')) closeDrawer(); } });
document.addEventListener('click', (e) => {
  const c = e.target.closest('[data-copy]'); if (c) { copyText(c.dataset.copy); return; }
  if (e.target.closest('a')) return;
  const d = e.target.closest('[data-detail]'); if (d) { openDetail(d.dataset.detail); return; }
  const im = e.target.closest('[data-lb], .inline-thumb'); if (im) { e.preventDefault(); openLightbox(im.dataset.lb || im.src, im.naturalHeight > im.naturalWidth * 2.2); }
});
window.addEventListener('hashchange', () => { const h = decodeURIComponent(location.hash.slice(1)); if (h && byId.has(h)) openDetail(h, true); });

load();
})();
