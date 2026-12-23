(() => {
'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const { styles: STYLES, glsl: GLSL, breakdowns: BD } = window.ART;
const REPO = 'https://github.com/s045pd/awesome-ai-art', RAW = 'https://raw.githubusercontent.com/s045pd/awesome-ai-art/main/';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const zh = () => document.documentElement.lang === 'zh-CN';
const L = (en, cn) => zh() ? cn : en;
const both = (en, cn) => `<span lang="en">${en}</span><span lang="zh-CN">${cn}</span>`;
const num = n => n == null ? '' : zh() && n >= 10000 ? (n / 10000).toFixed(n >= 1e5 ? 0 : 1).replace(/\.0$/, '') + ' 万' : n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 10000 ? Math.round(n / 1000) + 'K' : n.toLocaleString('en-US');
const style = id => STYLES.find(s => s.id === id);

function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 1800); }
async function copy(text, msg) {
  try { await navigator.clipboard.writeText(text); }
  catch { const a = document.createElement('textarea'); a.value = text; ($('#sheet').open ? $('#sheet') : document.body).append(a); a.select(); document.execCommand('copy'); a.remove(); }
  toast(msg || L('Copied', '已复制'));
}

/* ---------- hero ---------- */
const N = STYLES.length, stage = $('#stage'), canvas = $('#pot'), strips = $('#strips');
const mid = (N - 1) / 2, WEIGHT = STYLES.map((_, i) => 1.28 - .62 * (Math.abs(i - mid) / mid) ** 1.6);
let open = -1, hover = -1, cur = WEIGHT.map(() => 1), edges = [], pot = null;
const small = matchMedia('(max-width: 860px)');

const targets = () => open < 0 ? WEIGHT.map((w, i) => i === hover ? w * 1.7 : w)
  : STYLES.map((_, i) => i === open ? 100 : small.matches ? 1.1 : 1.7);
function setEdges(w) { const sum = w.reduce((a, b) => a + b); let x = 0; edges = [0, ...w.map(v => (x += v / sum))]; edges[N] = 1; }
function placeLabels() { [...strips.children].forEach((b, i) => { b.style.setProperty('--x', edges[i] * 100 + '%'); b.style.setProperty('--sw', (edges[i + 1] - edges[i]) * 100 + '%'); }); }

strips.innerHTML = STYLES.map((s, i) => `<button type="button" data-i="${i}" aria-pressed="false"><b>${both(esc(s.short), esc(s.short_zh))}</b><span>${s.n}</span></button>`).join('');
strips.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); });
strips.addEventListener('pointerover', e => { const b = e.target.closest('button'); if (e.pointerType === 'mouse') hover = b ? +b.dataset.i : -1; });
strips.addEventListener('pointerleave', () => { hover = -1; });

function show(i, quiet) {
  open = i; hover = -1;
  const root = document.documentElement, s = STYLES[i];
  root.classList.toggle('open', !!s);
  const v = s ? { bg: s.theme.bg, ink: s.theme.ink, card: s.theme.card, accent: s.theme.accent, on: s.theme.on, r: s.theme.r, display: `"${s.theme.font}"`, w: s.theme.w } : {};
  for (const k of ['bg', 'ink', 'card', 'accent', 'on', 'r', 'display', 'w']) v[k] == null ? root.style.removeProperty('--' + k) : root.style.setProperty('--' + k, v[k]);
  [...strips.children].forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  $('#caption').hidden = !s;
  if (s && small.matches) strips.scrollTo({ left: strips.children[i].offsetLeft - strips.clientWidth / 2 + strips.children[i].offsetWidth / 2, behavior: still ? 'auto' : 'smooth' });
  if (s) {
    $('#cap-look').innerHTML = both(esc(s.look), esc(s.look_zh)); $('#cap-how').innerHTML = both(esc(s.how), esc(s.how_zh));
    $('#cap-browse').innerHTML = both(`Browse ${s.n} in ${esc(s.short)}`, `看「${esc(s.short_zh)}」的 ${s.n} 条`);
    $('#cap-src').href = `${REPO}/blob/main/shaders/${s.id}.glsl`;
  }
  if (!quiet) history.replaceState(null, '', s ? '#style=' + s.id : location.pathname + location.search);
  if (still) { cur = targets(); setEdges(cur); placeLabels(); draw(); }
}
$('#cap-all').onclick = () => show(-1);
$('#cap-copy').onclick = () => copy(GLSL._common + '\n' + GLSL[STYLES[open].id] + '\nvoid main() { outColor = vec4(style(gl_FragCoord.xy / uUnit), 1); }\n', L('Fragment shader copied', '片元着色器已复制'));
$('#cap-browse').onclick = () => { st.cat = STYLES[open].id; st.notes = false; syncFilters(); apply(); $('#library').scrollIntoView(); };

const view = { yaw: .3, pitch: .2, turn: 0, vy: 0, quality: 1 }, pointer = [0, 0, 0];
let clock = 2.3, unit = 1, drag = null, last = 0, slow = 0, visible = true;
function fit() {
  const r = stage.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2) * view.quality;
  pot.resize(Math.max(2, Math.round(r.width * d)), Math.max(2, Math.round(r.height * d)));
  unit = d * Math.min(1.35, Math.max(.62, r.height / 600)); view.d = d;
}
function draw() {
  if (pot) pot.render({ yaw: view.yaw + view.turn, pitch: view.pitch, time: clock, unit, edges, pointer: [pointer[0] * view.d, canvas.height - pointer[1] * view.d, pointer[2]] });
}
function frame(t) {
  requestAnimationFrame(frame);
  const raw = t - last; last = t; if (!visible || document.hidden) return;
  const dt = Math.min(raw, 60) / 1000; clock += dt;
  if (raw < 400 && raw > 34) { if (++slow > 24 && view.quality > .5) { view.quality -= .2; slow = 0; fit(); } } else slow = Math.max(0, slow - .5);
  view.yaw = .22 + Math.sin(clock * .32) * .42;
  if (!drag) { view.turn += view.vy * dt; view.vy *= Math.exp(-dt * 2.5); }
  pointer[2] += ((pointer.on ? 1 : 0) - pointer[2]) * Math.min(1, dt * 8);
  const k = 1 - Math.exp(-dt * (open < 0 && hover >= 0 ? 9 : 5.5)), to = targets(), a = cur.reduce((x, y) => x + y), b = to.reduce((x, y) => x + y);
  cur = cur.map((v, i) => v / a + (to[i] / b - v / a) * k);
  setEdges(cur); if (!small.matches) placeLabels();
  draw();
}
const at = e => { const r = canvas.getBoundingClientRect(), x = (e.clientX - r.left) / r.width; return edges.findIndex((v, i) => i < N && x >= v && x < edges[i + 1]); };
canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, moved: 0, t: view.turn, p: view.pitch, lx: e.clientX, lt: e.timeStamp }; view.vy = 0; try { canvas.setPointerCapture(e.pointerId); } catch {} });
canvas.addEventListener('pointermove', e => {
  const r = canvas.getBoundingClientRect(); pointer[0] = e.clientX - r.left; pointer[1] = e.clientY - r.top; pointer.on = true;
  if (!drag) { if (e.pointerType === 'mouse' && open < 0) hover = at(e); return; }
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));
  if (drag.moved < 6) return;
  canvas.classList.add('turning');
  view.turn = drag.t + dx * .008; if (e.pointerType === 'mouse') view.pitch = Math.min(.95, Math.max(.06, drag.p + dy * .004));
  view.vy = (e.clientX - drag.lx) * .008 / Math.max(.008, (e.timeStamp - drag.lt) / 1000); drag.lx = e.clientX; drag.lt = e.timeStamp;
  if (still) draw();
});
canvas.addEventListener('pointerup', e => { const d = drag; drag = null; canvas.classList.remove('turning'); if (d && d.moved < 6) { const i = at(e); show(i === open ? -1 : i); } });
canvas.addEventListener('pointercancel', () => { drag = null; canvas.classList.remove('turning'); });
canvas.addEventListener('pointerleave', () => { hover = -1; pointer.on = false; });
document.addEventListener('keydown', e => {
  if (open < 0 || $('#sheet').open || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if (e.key === 'ArrowRight') show((open + 1) % N); else if (e.key === 'ArrowLeft') show((open + N - 1) % N); else if (e.key === 'Escape') show(-1);
});

/* ---------- library ---------- */
const VIDEO = 'https://video.twimg.com/', BATCH = 60;
const ORDER = ['005', '008', '017', '010', '003', '014', '002', '011', '013', '009', 'S13', '015', '012', 'S09', '007', 'S08', '006', '016', 'S12', 'S04', '004', 'S14'];
let ALL = [], byId = new Map(), hits = [], shown = 0, allCases = false;
const st = { q: '', cat: '', media: 'all', likes: 0, notes: false, sort: 'likes' };
const title = r => r.ref && BD[r.ref] ? L(BD[r.ref].en, r.title) : '';
const traits = r => L(BD[r.ref].traits, BD[r.ref].zh || r.tags || BD[r.ref].traits);
const who = r => r.author ? '@' + r.author : r.platform === 'upload' ? L('Uploaded reference', '上传参考图') : r.platform;
const small4x = u => u.includes('pbs.twimg.com/media/') ? u + (u.includes('?') ? '&' : '?') + 'name=small' : u;

function promptFor(r) {
  const s = style(r.cat), t = traits(r).map(x => '- ' + x).join('\n'), note = RAW + r.note;
  return L(`Build [what you want to make] in this visual style.

Style: ${BD[r.ref].en} (${s.en})
Signature traits:
${t}

Before you start, read the full breakdown (palette, type, layout, motion timing, rebuild steps; written in Chinese):
${note}

Keep the traits, but use my own subject, copy and brand. Do not reproduce the original artwork or logos.`,
`用下面这种视觉风格制作【你要做的东西】。

风格：${r.title}（${s.zh}）
关键特征：
${t}

动手前先读完整拆解（配色、字体、版式、动效节奏、复刻步骤）：
${note}

保留这些特征，但主题、文案和品牌用我自己的，不要照搬原作画面或 Logo。`);
}
const shot = r => {
  const img = r.cover || small4x(r.thumb);
  return `<button type="button" class="shot" data-open="${esc(r.id)}" data-gone="${esc(L('Preview unavailable. Open for the original post.', '预览图加载失败，点开查看原帖'))}" ${r.clip ? `data-clip="${esc(r.clip)}"` : ''} aria-label="${esc(title(r) || who(r) + ' ' + r.text.slice(0, 80))}">${img ? `<img loading="lazy" decoding="async" src="${esc(img)}" alt="">` : ''}</button>`;
};
const author = r => r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(who(r))}</a>` : esc(who(r));

function renderCases() {
  const rank = r => { const i = ORDER.indexOf(r.ref); return r.ref === '001' ? 999 : i < 0 ? 500 : i; };
  const all = ALL.filter(r => r.note).sort((a, b) => rank(a) - rank(b) || a.ref.localeCompare(b.ref));
  $('#cases').innerHTML = all.slice(0, allCases ? 99 : 12).map(r => `<article class="case">${shot(r)}
    <h3>${esc(title(r))}</h3><p class="by">${author(r)}</p>
    <ul>${traits(r).slice(0, 3).map(t => `<li>${esc(t)}</li>`).join('')}</ul>
    <div class="acts"><button type="button" class="btn solid" data-prompt="${esc(r.id)}">${L('Copy prompt', '复制提示词')}</button><button type="button" class="btn" data-open="${esc(r.id)}">${L('Read breakdown', '看拆解')}</button></div></article>`).join('');
  $('#cases-more').hidden = allCases; $('#cases-more').textContent = L(`Show all ${all.length} breakdowns`, `展开全部 ${all.length} 份拆解`);
}
$('#cases-more').onclick = () => { allCases = true; renderCases(); };

function syncFilters() {
  $('#cats').innerHTML = `<button type="button" data-c="" aria-pressed="${!st.cat && !st.notes}">${L('Everything', '全部')}<i>${ALL.length.toLocaleString('en-US')}</i></button>` +
    `<button type="button" data-c="notes" aria-pressed="${st.notes}">${L('With breakdown', '含拆解')}<i>${ALL.filter(r => r.note).length}</i></button>` +
    [...STYLES].sort((a, b) => b.n - a.n).map(s => `<button type="button" data-c="${s.id}" aria-pressed="${st.cat === s.id}">${esc(L(s.en, s.zh))}<i>${s.n}</i></button>`).join('');
  const opts = (sel, key, list) => { $(sel).innerHTML = list.map(([v, a, b]) => `<option value="${v}" ${String(st[key]) === String(v) ? 'selected' : ''}>${L(a, b)}</option>`).join(''); };
  opts('#media', 'media', [['all', 'Any media', '全部媒体'], ['video', 'Video', '视频'], ['animated_gif', 'GIF', '动图'], ['photo', 'Image', '图片']]);
  opts('#likes', 'likes', [[0, 'Any likes', '不限点赞'], [500, '500+ likes', '500+ 赞'], [1000, '1,000+ likes', '1,000+ 赞'], [5000, '5,000+ likes', '5,000+ 赞'], [10000, '10,000+ likes', '10,000+ 赞']]);
  opts('#sort', 'sort', [['likes', 'Most liked', '点赞最高'], ['bm', 'Most bookmarked', '收藏最多'], ['views', 'Most viewed', '浏览最多'], ['date', 'Newest', '最新发布']]);
  $('#q').placeholder = L('Search by artist, words or category', '搜索作者、正文或分类'); $('#q').setAttribute('aria-label', $('#q').placeholder);
  $('#media').setAttribute('aria-label', L('Media type', '媒体类型')); $('#likes').setAttribute('aria-label', L('Minimum likes', '最低点赞')); $('#sort').setAttribute('aria-label', L('Sort by', '排序'));
}
$('#cats').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.notes = b.dataset.c === 'notes'; st.cat = st.notes ? '' : b.dataset.c; syncFilters(); apply(); });
for (const k of ['media', 'sort', 'likes']) $('#' + k).addEventListener('change', e => { st[k] = k === 'likes' ? +e.target.value : e.target.value; apply(); });
let qt; $('#q').addEventListener('input', e => { clearTimeout(qt); qt = setTimeout(() => { st.q = e.target.value.trim().toLowerCase(); apply(); }, 120); });
$('#random').onclick = () => { const r = hits[Math.floor(Math.random() * hits.length)]; if (r) openSheet(r.id); };

function apply() {
  const terms = st.q.split(/\s+/).filter(Boolean), k = st.sort;
  hits = ALL.filter(r => (!st.cat || r.cat === st.cat) && (!st.notes || r.note) && (st.media === 'all' || r.media === st.media) && (!st.likes || r.likes >= st.likes) && terms.every(t => r.hay.includes(t)));
  const n0 = v => v ?? -1;
  hits.sort(k === 'date' ? (a, b) => (b.date || b.added).localeCompare(a.date || a.added) : (a, b) => n0(b[k]) - n0(a[k]) || n0(b.likes) - n0(a.likes));
  shown = 0; $('#grid').innerHTML = ''; more();
}
function more() {
  const part = hits.slice(shown, shown + BATCH); shown += part.length;
  $('#grid').insertAdjacentHTML('beforeend', part.map(r => `<article class="tile">${shot(r)}<p>${author(r)}<span>${r.likes != null ? num(r.likes) + L(' likes', ' 赞') : ''}</span></p></article>`).join(''));
  $('#count').textContent = hits.length ? L(`${hits.length.toLocaleString('en-US')} ${hits.length === 1 ? 'entry' : 'entries'}`, `${hits.length.toLocaleString('en-US')} 条`) : L('Nothing matches. Try fewer words or a lower like count.', '没有匹配的条目，换个关键词或放宽点赞数试试。');
  $('#more').hidden = shown >= hits.length; $('#more').textContent = L(`Show more (${(hits.length - shown).toLocaleString('en-US')} left)`, `加载更多（剩 ${(hits.length - shown).toLocaleString('en-US')} 条）`);
}
$('#more').onclick = more;
document.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.closest('.shot')?.classList.add('gone'); }, true);

/* hover plays the clip */
let playing = null;
function stopClip() { if (playing) { playing.pause(); playing.removeAttribute('src'); playing.load(); playing.remove(); playing = null; } }
document.addEventListener('pointerover', e => {
  if (e.pointerType !== 'mouse' || still) return;
  const s = e.target.closest?.('[data-clip]'); if (s ? playing?.parentElement === s : !playing) return;
  stopClip(); if (!s) return;
  const v = playing = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, src: clipUrl(s.dataset.clip) });
  v.style.opacity = 0; v.onplaying = () => { v.style.opacity = 1; }; s.append(v); v.play().catch(() => {});
});
const clipUrl = c => c.startsWith('assets/') ? c : VIDEO + c;

/* ---------- detail sheet ---------- */
const sheet = $('#sheet'); let sheetId = null;
async function openSheet(id) {
  const r = byId.get(id); if (!r) return; stopClip(); sheetId = id;
  const s = style(r.cat), fact = (k, v) => v ? `<dt>${k}</dt><dd>${v}</dd>` : '';
  const facts = `<dl class="facts">${fact(L('By', '作者'), r.author ? `<a href="https://x.com/${esc(r.author)}" target="_blank" rel="noopener noreferrer">${esc(r.name || who(r))}</a>` : esc(who(r)))}${fact(L('Category', '分类'), esc(L(s.en, s.zh)))}${fact(L('Posted', '发布'), esc(r.date))}${fact(L('Likes', '点赞'), num(r.likes))}${fact(L('Bookmarks', '收藏'), num(r.bm))}${fact(L('Views', '浏览'), r.views ? num(r.views) : '')}${r.demo ? fact(L('Demo', '演示'), `<a href="${esc(r.demo)}" target="_blank" rel="noopener noreferrer">${esc(r.demo)}</a>`) : ''}</dl>`;
  const acts = `<div class="acts">${r.url ? `<a class="btn solid" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${L('Open the original', '打开原帖')}</a>` : ''}<button type="button" class="btn" data-link="${esc(r.id)}">${L('Copy link', '复制链接')}</button></div>`;
  const prompt = r.note ? `<div class="prompt"><pre>${esc(promptFor(r))}</pre><button type="button" class="btn solid" data-prompt="${esc(r.id)}">${L('Copy prompt', '复制提示词')}</button></div>` : '';
  const media = r.note ? '' : r.clip ? `<div class="media"><video src="${esc(clipUrl(r.clip))}" poster="${esc(r.thumb)}" controls autoplay muted loop playsinline></video></div>` : r.thumb ? `<div class="media"><a class="one" href="${esc(r.thumb)}" target="_blank" rel="noopener noreferrer"><img src="${esc(r.thumb)}" alt=""></a></div>` : '';
  $('#s-title').textContent = title(r) || who(r);
  $('#s-body').innerHTML = prompt + media + (r.text ? `<p>${esc(r.text)}</p>` : '') + facts + acts + (r.note ? `<p id="s-wait">${L('Loading the breakdown…', '正在加载拆解…')}</p>` : '');
  if (!sheet.open) sheet.showModal(); sheet.scrollTop = 0; document.body.style.overflow = 'hidden';
  history.replaceState(null, '', '#' + encodeURIComponent(id));
  if (!r.note) return;
  try {
    const d = await (await fetch(`data/notes/${encodeURIComponent(id)}.json`)).json(); if (sheetId !== id) return;
    const v = d.media.filter(m => m.kind === 'video'), im = d.media.filter(m => m.kind === 'image').slice(0, 12);
    $('#s-wait').outerHTML = `<div class="media">${v.map((m, i) => `<video src="${esc(m.src)}" controls playsinline preload="${i ? 'none' : 'metadata'}"></video>`).join('')}${im.map(m => `<a href="${esc(m.src)}" target="_blank"><img loading="lazy" src="${esc(m.src)}" alt=""></a>`).join('')}</div>
      <article class="doc" lang="zh">${d.html}</article><p><a href="${REPO}/blob/main/${esc(d.note)}" target="_blank" rel="noopener">${esc(d.note)}</a></p>`;
  } catch (e) { if (sheetId === id) $('#s-wait').textContent = L('The breakdown did not load. It is also in the notes folder on GitHub.', '拆解加载失败，也可以在 GitHub 的 notes 目录查看。'); }
}
$('#s-close').onclick = () => sheet.close();
sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close(); });
sheet.addEventListener('close', () => { sheetId = null; $('#s-body').innerHTML = ''; document.body.style.overflow = ''; history.replaceState(null, '', open < 0 ? location.pathname + location.search : '#style=' + STYLES[open].id); });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-open],[data-prompt],[data-link],[data-copy-el]'); if (!b) return; const d = b.dataset;
  if (d.prompt) copy(promptFor(byId.get(d.prompt)), L('Prompt copied. Paste it into your coding agent.', '提示词已复制，粘贴给编程助手即可'));
  else if (d.link) copy(location.origin + location.pathname + '#' + encodeURIComponent(d.link), L('Link copied', '链接已复制'));
  else if (d.copyEl) copy($('#' + d.copyEl).textContent);
  else openSheet(d.open);
});
$('#lang').onclick = () => {
  const l = zh() ? 'en' : 'zh'; try { localStorage.lang = l; } catch {}
  document.documentElement.lang = l === 'zh' ? 'zh-CN' : 'en'; syncFilters(); renderCases(); apply();
};

/* ---------- start ---------- */
function route() {
  const h = decodeURIComponent(location.hash.slice(1)), i = STYLES.findIndex(s => h === 'style=' + s.id);
  if (i >= 0) { show(i, true); return true; }
  if (byId.has(h)) openSheet(h);
}
addEventListener('hashchange', route);
const routed = route();
try { pot = window.createTeapot(canvas, STYLES.map(s => s.id), GLSL); } catch (e) { console.error(e); }
cur = targets(); setEdges(cur); placeLabels();
if (pot) {
  window.__pot = { pot, STYLES };
  if (!routed && !still) { cur = STYLES.map(s => s.id === 'print-halftone-dither' ? 1000 : 1); setEdges(cur); }
  fit(); new ResizeObserver(() => { fit(); draw(); }).observe(stage);
  new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(stage);
  if (still) { draw(); document.fonts?.ready.then(() => setTimeout(draw, 100)); } else setTimeout(() => requestAnimationFrame(t => { last = t; frame(t); }), routed ? 0 : 500);
  draw();
  canvas.addEventListener('webglcontextlost', () => { visible = false; canvas.hidden = true; stage.insertAdjacentHTML('beforeend', '<img src="media/hero.jpg" alt="">'); });
} else { canvas.hidden = true; stage.insertAdjacentHTML('beforeend', '<img src="media/hero.jpg" alt="A teapot cut into twelve strips, each in a different art style">'); }

fetch('data/styles.json').then(r => r.json()).then(d => {
  ALL = d.rows.map(r => {
    const o = { id: r[0], author: r[1], name: r[2], cat: d.cats[r[3]], likes: r[4], views: r[5], bm: r[6], date: r[7], text: r[8] || '', media: r[9], thumb: r[10], demo: r[11], title: r[13], ref: r[14], cover: r[15], platform: r[16], url: r[17], added: r[18], clip: r[19], note: r[20], tags: r[21] };
    const s = style(o.cat); o.hay = [o.text, o.title, BD[o.ref]?.en, '@' + o.author, o.name, s.en, s.zh, o.id].join(' ').toLowerCase();
    byId.set(o.id, o); return o;
  });
  syncFilters(); renderCases(); apply(); if (!routed) route();
}).catch(e => { console.error(e); $('#count').textContent = L('The library did not load. Reload the page, or open styles.jsonl on GitHub.', '风格库加载失败，请刷新，或直接在 GitHub 打开 styles.jsonl。'); });
})();
