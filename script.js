/* ============================================================
   script.js : mesin website.
   Isi novel, gambar, musik, dan judul TIDAK ada di sini.
   Semuanya diatur dari config.js dan folder data/.
   ============================================================ */
(function () {
'use strict';

/* ------------------------------------------------------------
   1. ALAT BANTU
   ------------------------------------------------------------ */
const C = window.NOVEL_CONFIG;
const PASSAGES = window.NOVEL_PASSAGES || [];
const RELICS = window.NOVEL_RELICS || [];
const PEOPLE = window.NOVEL_CHARACTERS || [];
const GROUPS = window.NOVEL_CHARACTER_GROUPS || {};
const MAPS = window.NOVEL_MAPS || [];
const PLACES = window.NOVEL_LOCATIONS || [];

const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/~~(.+?)~~/g, '<s>$1</s>').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/\[tinta\]/g, '<span class="ink" role="img" aria-label="Dicoret tinta"></span>');
const cap = s => { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); };
const icon = n => '<svg aria-hidden="true"><use href="#i-' + n + '"/></svg>';
const byId = (list, id) => list.find(x => x.id === id);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

/* ------------------------------------------------------------
   2. NASKAH: dipecah menjadi paragraf, lalu dipasangi pemicu
   ------------------------------------------------------------ */
const INDEX = {};
let TOTAL = 0;
PASSAGES.forEach((p, i) => {
  INDEX[p.id] = i;
  p.paras = p.text.split(/\n\s*\n/).map(t => t.trim()).filter(Boolean);
  p.before = TOTAL;
  p.cum = []; let n = 0;
  p.paras.forEach(t => { p.cum.push(n); n += t.length; });
  p.size = Math.max(1, n); TOTAL += p.size;
  p.words = p.text.split(/\s+/).length;
  p.minutes = Math.max(1, Math.round(p.words / (C.wordsPerMinute || 200)));
  p.relics = {};
});
/* posisi [bagian, paragraf] dari sebuah potongan kalimat */
function locate(pair) {
  if (!pair) return [0, 0];
  const i = INDEX[pair[0]];
  if (i == null) return [1e6, 0];
  const n = PASSAGES[i].paras.findIndex(t => t.includes(pair[1]));
  return [i, Math.max(0, n)];
}
const after = (a, b) => a[0] > b[0] || (a[0] === b[0] && a[1] >= b[1]);
[RELICS, PEOPLE, PLACES].forEach(list => list.forEach(x => {
  x.at = locate(x.found);
  if (x.reveal) x.reveal.at = locate(x.reveal.found);
  if (x.ages) x.ages = x.ages.map(l => ({ at: locate(l), text: l[2] }));
  x.notes = (x.later || []).map(l => ({ at: locate(l), text: l[2] }));
  if (x.unlock) x.unlockAt = locate(x.unlock);
}));
RELICS.forEach(r => { const p = PASSAGES[r.at[0]]; if (p) (p.relics[r.at[1]] = p.relics[r.at[1]] || []).push(r); });

/* ------------------------------------------------------------
   3. SIMPANAN (localStorage)
   ------------------------------------------------------------ */
const FRESH = () => ({
  v: 1, started: false, finished: false,
  last: { i: 0, p: 0, page: 0 },     // bagian, paragraf, dan halaman terakhir
  read: {},                          // paragraf terjauh yang sudah dibaca, untuk setiap bagian
  done: {}, marks: [], relics: {}, places: {}, people: {}, seen: {}, lantern: false,
  set: Object.assign({}, C.defaults)
});
let S = FRESH();
try {
  const raw = localStorage.getItem(C.storageKey);
  if (raw) { const o = JSON.parse(raw); S = Object.assign(FRESH(), o); S.set = Object.assign({}, C.defaults, o.set); }
} catch (e) { /* mode privat: tetap berjalan tanpa simpanan */ }
if (!PASSAGES[S.last.i]) S.last = { i: 0, p: 0, page: 0 };
let saveTimer = 0;
function saveNow() { clearTimeout(saveTimer); saveTimer = 0; try { localStorage.setItem(C.storageKey, JSON.stringify(S)); } catch (e) {} }
function save() { if (!saveTimer) saveTimer = setTimeout(saveNow, 350); }
addEventListener('pagehide', saveNow);

/* Semua bagian cerita terbuka. Tokoh, tempat, relik, dan catatannya muncul
   ketika paragraf yang memuatnya sudah dibaca, di bagian mana pun itu. */
const readIn = i => S.read[i] == null ? -1 : S.read[i];
const reached = at => S.lantern || readIn(at[0]) >= at[1];
const known = x => reached(x.at) || x.notes.some(n => reached(n.at));
const hasRelic = known, hasPlace = known;
const hasPerson = c => !C.lockCharacters || known(c);
const notesOf = x => x.notes.filter(n => reached(n.at));
/* tanda New dan Updated: dibandingkan dengan jumlah keterangan yang sudah pernah dilihat */
const badge = (kind, x) => { const v = S.seen[kind + x.id], n = notesOf(x).length + 1; return v == null ? 'New' : v < n ? 'Updated' : ''; };
const markSeen = (kind, x) => { S.seen[kind + x.id] = notesOf(x).length + 1; save(); };
const badgeHtml = (kind, x) => { const t = badge(kind, x); return t ? '<i class="nb">' + t + '</i>' : ''; };
const shareAt = (i, n) => { const p = PASSAGES[i]; return clamp((p.before + (p.cum[n] || 0)) / TOTAL, 0, 1); };
const passageShare = i => { const p = PASSAGES[i], n = readIn(i); return S.done[p.id] ? 1 : n < 1 ? 0 : clamp((p.cum[n + 1] || p.size) / p.size, 0, 1); };
const readShare = () => PASSAGES.reduce((a, p, i) => a + passageShare(i) * p.size, 0) / TOTAL;
const pct = v => Math.round(v * 100) + '%';
const timeText = m => m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + (m % 60) + ' min';

/* ------------------------------------------------------------
   4. SUARA (hanya menyala setelah pembaca menyentuh layar)
   ------------------------------------------------------------ */
const Sound = {
  on: false, music: null, tracks: new Map(), want: { music: '', ambient: [] }, pool: {},
  vol(kind) { return S.set.muted ? 0 : clamp(S.set[kind] / 100, 0, 1); },
  start() {
    if (this.on) return; this.on = true;
    this.timer = setInterval(() => this.tick(), 60);
    this.apply();
  },
  set(music, ambient) { this.want = { music: music || '', ambient: ambient || [] }; if (this.on) this.apply(); },
  apply() {
    const need = new Map();
    const m = C.music[this.want.music]; if (m) need.set('m:' + m, ['music', m]);
    this.want.ambient.forEach(a => { const f = C.ambient[a]; if (f) need.set('a:' + f, ['ambient', f]); });
    this.tracks.forEach((t, k) => { t.target = need.has(k) ? 1 : 0; });
    need.forEach((v, k) => {
      if (this.tracks.has(k)) return;
      const t = { kind: v[0], src: v[1], gain: 0, target: 1, els: [] };
      this.tracks.set(k, t); this.spawn(t, 1);
    });
  },
  spawn(t, w) {
    const a = new Audio(t.src); a.preload = 'auto'; a.volume = 0; a.loop = t.kind === 'ambient';
    t.els.push({ a, w }); const p = a.play(); if (p) p.catch(() => { t.blocked = true; });
  },
  tick() {
    if (document.hidden) return;
    const XF = 4;
    this.tracks.forEach((t, k) => {
      t.gain += clamp(t.target - t.gain, -.022, .016);
      if (t.kind === 'music') {
        const cur = t.els[t.els.length - 1], d = cur.a.duration;
        if (d && d > XF * 3 && d - cur.a.currentTime < XF) { cur.out = true; this.spawn(t, 0); }
        else if (cur.a.ended) { cur.a.currentTime = 0; cur.a.play().catch(() => {}); }
      }
      t.els = t.els.filter(e => {
        e.w = clamp(e.w + (e.out ? -1 : 1) * .06 / XF, 0, 1);
        e.a.volume = clamp(t.gain * e.w * this.vol(t.kind) * (t.kind === 'music' ? .8 : .6), 0, 1); e.a.muted = !this.vol(t.kind);
        if (e.out && e.w <= 0) { e.a.pause(); return false; }
        return true;
      });
      if (!t.target && t.gain <= .001) { t.els.forEach(e => { e.a.pause(); e.a.removeAttribute('src'); }); this.tracks.delete(k); }
    });
  },
  retry() { this.tracks.forEach(t => { if (t.blocked) { t.blocked = false; t.els.forEach(e => e.a.play().catch(() => { t.blocked = true; })); } }); },
  fx(name, gain) {
    if (!this.on || !this.vol('effects')) return;
    let f = C.sfx[name]; if (Array.isArray(f)) f = f[Math.random() * f.length | 0]; if (!f) return;
    const pool = this.pool[f] = this.pool[f] || [];
    let a = pool.find(x => x.ended || x.paused); if (!a) { if (pool.length > 5) return; a = new Audio(f); pool.push(a); }
    a.volume = clamp(this.vol('effects') * (gain || 1), 0, 1); a.currentTime = 0; a.play().catch(() => {});
  }
};
document.addEventListener('visibilitychange', () => {
  if (document.hidden) saveNow();
  Sound.tracks.forEach(t => t.els.forEach(e => document.hidden ? e.a.pause() : e.a.play().catch(() => {})));
});
['pointerdown', 'keydown'].forEach(n => addEventListener(n, () => { Sound.start(); Sound.retry(); }, { capture: true, passive: true }));
function paintMute() { $$('.js-mute').forEach(b => { b.innerHTML = icon(S.set.muted ? 'mute' : 'sound'); b.classList.toggle('off', S.set.muted); b.setAttribute('aria-pressed', S.set.muted); }); }
function toggleMute() { S.set.muted = !S.set.muted; save(); paintMute(); $$('[data-set="muted"]').forEach(b => b.classList.toggle('on', S.set.muted)); }

/* ------------------------------------------------------------
   5. LATAR, CAHAYA, DAN BUTIRAN DI UDARA
   ------------------------------------------------------------ */
/* posisi gambar supaya objek utamanya terlihat; part = lebar gambar yang tampak (0 sampai 1) */
const focusAt = (src, part) => { const c = ((C.focus || {})[(src.match(/([\w-]+)\.\w+$/) || [])[1]] || 50) / 100; return part >= 1 ? '50%' : clamp((c - part / 2) / (1 - part), 0, 1) * 100 + '%'; };
let bdTurn = 0, bdSrc = '';
function backdrop(src, mood) {
  document.body.dataset.mood = mood || 'night';
  Motes.set(mood);
  if (!src || src === bdSrc) return; bdSrc = src;
  const layers = $$('#backdrop .bd'), img = new Image();
  img.onload = () => { if (bdSrc !== src) return; bdTurn ^= 1; layers[bdTurn].style.backgroundImage = 'url("' + src + '")'; layers[bdTurn].style.backgroundPosition = focusAt(src, innerWidth / innerHeight / (16 / 9)) + ' 50%'; layers[bdTurn].classList.add('on'); layers[bdTurn ^ 1].classList.remove('on'); };
  img.src = src;
}
const Motes = {
  kind: 'ember', list: [], running: false,
  set(mood) {
    const p = PASSAGES[S.last.i], rain = screen === 'reader' && p && (p.ambient || []).includes('rain');
    this.kind = rain ? 'rain' : mood === 'snow' ? 'snow' : mood === 'ash' ? 'ash' : 'ember';
  },
  run() {
    const cv = $('#motes'), g = cv.getContext('2d'); let W, H, last = 0;
    const size = () => { const d = Math.min(1.5, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); };
    size(); addEventListener('resize', size);
    const make = first => ({ x: Math.random() * W, y: first ? Math.random() * H : -1, r: Math.random(), s: Math.random(), t: Math.random() * 7 });
    const frame = t => {
      requestAnimationFrame(frame);
      if (document.hidden || S.set.reducedMotion) { if (S.set.reducedMotion && this.running) { g.clearRect(0, 0, W, H); this.running = false; } return; }
      if (t - last < 30) return; const dt = Math.min(.06, (t - last) / 1000); last = t; this.running = true;
      const n = Math.round(clamp(W / 26, 16, 54) * (this.kind === 'rain' ? 1.6 : 1));
      while (this.list.length < n) this.list.push(make(true)); this.list.length = n;
      g.clearRect(0, 0, W, H);
      for (const m of this.list) {
        m.t += dt;
        if (this.kind === 'rain') {
          m.y += (620 + m.s * 420) * dt; m.x -= 60 * dt; g.strokeStyle = 'rgba(170,190,225,' + (.07 + m.r * .12) + ')'; g.lineWidth = 1;
          g.beginPath(); g.moveTo(m.x, m.y); g.lineTo(m.x + 2, m.y - 16 - m.s * 14); g.stroke();
        } else if (this.kind === 'ember') {
          m.y -= (8 + m.s * 22) * dt; m.x += Math.sin(m.t * .8 + m.r * 9) * 10 * dt;
          const a = (.25 + .55 * Math.abs(Math.sin(m.t * (.6 + m.r)))) * (.4 + m.r * .6), r = .6 + m.r * 1.5;
          g.fillStyle = 'rgba(255,190,96,' + a * .22 + ')'; g.beginPath(); g.arc(m.x, m.y, r * 3.4, 0, 7); g.fill();
          g.fillStyle = 'rgba(255,220,150,' + a + ')'; g.beginPath(); g.arc(m.x, m.y, r, 0, 7); g.fill();
        } else {
          m.y += (16 + m.s * 30) * dt; m.x += Math.sin(m.t + m.r * 9) * 16 * dt;
          g.fillStyle = this.kind === 'snow' ? 'rgba(235,240,255,' + (.2 + m.r * .5) + ')' : 'rgba(180,170,165,' + (.12 + m.r * .3) + ')';
          g.beginPath(); g.arc(m.x, m.y, .7 + m.r * 1.8, 0, 7); g.fill();
        }
        if (m.y > H + 20) { m.y = -10; m.x = Math.random() * W; }
        if (m.y < -20) { m.y = H + 10; m.x = Math.random() * W; }
        if (m.x < -30) m.x = W + 20; if (m.x > W + 30) m.x = -20;
      }
    };
    requestAnimationFrame(frame);
  }
};
/* kilau mengikuti penunjuk */
let sheenRaf = 0;
addEventListener('pointermove', e => {
  if (sheenRaf || S.set.reducedMotion) return;
  sheenRaf = requestAnimationFrame(() => {
    sheenRaf = 0; const x = e.clientX / innerWidth, y = e.clientY / innerHeight, st = document.documentElement.style;
    st.setProperty('--mx', x.toFixed(3)); st.setProperty('--my', y.toFixed(3));
    const g = e.target.closest && e.target.closest('.shine'); if (g) { const r = g.getBoundingClientRect(); g.style.setProperty('--sx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); g.style.setProperty('--sy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%'); }
  });
}, { passive: true });

/* ------------------------------------------------------------
   6. PERPINDAHAN LAYAR
   ------------------------------------------------------------ */
const TABS = [['thread', 'The Thread', 'Chapters', 'thread'], ['named', 'The Named', 'Characters', 'people'], ['relics', 'Relics', 'Evidence', 'relic'], ['realm', 'The Realm', 'World Map', 'map'], ['names', 'Book of Names', 'Remembered', 'names'], ['settings', 'Candlelight', 'Settings', 'gear']];
let screen = 'title', route = '';
function go(name, arg) {
  const h = '#' + name + (arg ? '-' + arg : '');
  if (location.hash !== h) { try { history.pushState(null, '', h); } catch (e) { try { location.hash = h; } catch (_) {} } }
  show(name, arg);
}
function fromHash() {
  const h = location.hash.slice(1), k = h.indexOf('-'), name = k < 0 ? h : h.slice(0, k), arg = k < 0 ? '' : h.slice(k + 1);
  if (h === route) return;
  if ($('.screen[data-screen="' + name + '"]')) show(name, arg); else show('title');
}
addEventListener('popstate', fromHash); addEventListener('hashchange', fromHash);

function show(name, arg) {
  if (name === 'person' && !byId(PEOPLE, arg)) name = 'named';
  closeOverlays(); clearInterval(typer.timer); $('#toasts').innerHTML = '';
  if (screen === 'reader' && name !== 'reader') { saveNow(); curtain.t.forEach(clearTimeout); $('#curtain').className = ''; }
  const same = screen === name; screen = name; route = name + (arg ? '-' + arg : '');
  const swap = () => {
    $$('.screen').forEach(s => s.classList.toggle('on', s.dataset.screen === name));
    document.body.dataset.screen = name;
    const tab = name === 'person' ? 'named' : name;
    $$('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.go === tab));
    const cur = $('#tabs button.on'); if (cur) { const t = $('#tabs'); t.scrollLeft += cur.getBoundingClientRect().left + cur.offsetWidth / 2 - t.getBoundingClientRect().left - t.clientWidth / 2; }
    $('#bar-read').innerHTML = S.started ? 'Continue' : 'Read';
    ({ title: drawTitle, thread: drawThread, named: drawNamed, person: drawPerson, relics: drawRelics, realm: drawRealm, names: drawNames, settings: () => drawSettings($('#settings-body')), reader: () => openReader(!same) })[name](arg);
    if (name !== 'reader' && name !== 'person') { backdrop(name === 'title' ? C.images.titleScene : C.images.menuScene, name === 'title' ? 'night' : 'archive'); }
    if (name === 'title') Sound.set(C.openingMusic, []); else if (name !== 'reader') Sound.set(C.menuMusic, []);
    const sc = $('.screen.on'); if (sc && !same) sc.scrollTop = 0;
  };
  if (same || S.set.reducedMotion) return swap();
  $('#veil').classList.add('on'); setTimeout(() => { swap(); requestAnimationFrame(() => $('#veil').classList.remove('on')); }, 260);
}
$('#tabs').innerHTML = TABS.map(t => '<button type="button" data-go="' + t[0] + '">' + icon(t[3]) + '<span><b>' + t[1] + '</b><small>' + t[2] + '</small></span></button>').join('');
$('#bar-read').onclick = () => go('reader');
document.addEventListener('click', e => {
  if (e.target.closest('[data-dim]')) return toast('Still in the Dark', 'You will meet them later in the story.');
  const b = e.target.closest('button'); if (!b) return;
  Sound.fx('click', .5);
  if (b.dataset.go) go(b.dataset.go, b.dataset.arg);
  if (b.classList.contains('js-mute')) toggleMute();
  if (b.dataset.examine) examine(byId(RELICS, b.dataset.examine));
  if (b.dataset.read) jump(b.dataset.read);
});

/* ------------------------------------------------------------
   7. LAYAR PEMBUKA
   ------------------------------------------------------------ */
document.title = C.title;
$('#t-author').textContent = C.author;
$('#t-title').innerHTML = C.titleLines.map((l, i) => '<span class="tl tl' + i + '" data-t="' + esc(l) + '">' + esc(l) + '</span>').join(' ');
$('#t-tag').textContent = C.tagline;
$('#t-quote').innerHTML = '<p>' + esc(C.quote.text).replace(/\n/g, '<br>') + '</p>' + (C.quote.source ? '<cite>' + esc(C.quote.source) + '</cite>' : '');
$('#tome-img').src = C.images.cover;
$('#tome-title').innerHTML = C.titleLines.map((l, i) => '<span class="c' + i + '">' + esc(l) + '</span>').join('');
$('#tome-author').textContent = C.author;
let awake = false;
function drawTitle() {
  $('#title').classList.toggle('awake', awake);
  const p = PASSAGES[S.last.i];
  $('#t-menu').innerHTML =
    (S.started ? item('relight', 'Relight', 'Continue Reading', p.title + ' · ' + pct(shareAt(S.last.i, S.last.p))) : item('begin', 'Light the Candle', 'Start Reading')) +
    item('thread', 'The Thread', 'Chapter Index') + item('settings', 'Candlelight', 'Settings');
  function item(id, a, b, c) { return '<button type="button" class="mi shine" data-mi="' + id + '"><i class="wheat">' + icon('wheat') + '</i><b>' + a + '</b><small>' + b + (c ? '<em>' + esc(c) + '</em>' : '') + '</small></button>'; }
}
$('#title').addEventListener('click', e => {
  if (!awake) { awake = true; $('#title').classList.add('awake'); Sound.fx('light'); return; }
  const b = e.target.closest('[data-mi]'); if (!b) return; const id = b.dataset.mi;
  if (id === 'begin') { S.last = { i: 0, p: 0, page: 0 }; Sound.fx('light'); go('reader'); }
  else if (id === 'relight') { Sound.fx('light'); go('reader'); } else go(id);
});

/* ------------------------------------------------------------
   8. THE THREAD: daftar bagian dan penanda
   ------------------------------------------------------------ */
let threadView = 'waypoints';
function drawThread() {
  const tot = PASSAGES.reduce((a, p) => a + p.minutes, 0), share = readShare(), burned = PASSAGES.filter(p => S.done[p.id]).length;
  const cell = (ic, n, label, to) => '<button type="button" title="' + label + '" aria-label="' + n + ' ' + label + '" data-go="' + to + '">' + ic + '<b>' + n + '</b></button>';
  $('#thread-top').innerHTML = cell('<i class="ring" style="--p:' + share * 100 + '%"></i>', pct(share), 'of the story read, ' + timeText(Math.round(tot * (1 - share))) + ' left', 'reader') +
    cell(icon('gear'), burned + '/' + PASSAGES.length, 'chapters burned down', 'thread') + cell(icon('relic'), RELICS.filter(hasRelic).length + '/' + RELICS.length, 'relics found', 'relics') + cell(icon('map'), PLACES.filter(hasPlace).length + '/' + PLACES.length, 'places lit', 'realm');
  $('#threadlist').innerHTML = PASSAGES.map((p, i) => {
    const v = passageShare(i), st = S.done[p.id] ? 'done' : S.started && (v > 0 || i === S.last.i) ? 'now' : 'new';
    const word = { done: 'Burned Down', now: 'Burning', 'new': 'Unlit' }[st];
    return '<li class="' + st + '"><button type="button" class="shine" data-read="' + p.id + '"><i class="knot"></i><span class="pic"><img loading="lazy" alt="" style="object-position:' + focusAt(p.scene, .45) + ' 50%" src="' + p.scene + '"></span>' +
      '<span class="tx">' + (C.showPassageLabels ? '<small>' + esc(p.label) + '</small>' : '') + '<b>' + esc(p.title) + '</b><span class="meta"><i class="st"></i>' + word + '<em>' + p.minutes + ' min read</em></span><span class="pb"><i style="width:' + v * 100 + '%"></i></span></span></button></li>';
  }).join('');
  drawMarks(); paintSeg();
  const now = $('#threadlist').children[S.last.i]; if (now && threadView === 'waypoints') requestAnimationFrame(() => { $('#thread').scrollTop = Math.max(0, now.offsetTop > 420 ? now.getBoundingClientRect().top + $('#thread').scrollTop - innerHeight * .4 : 0); });
}
function paintSeg() { $$('#thread-seg button').forEach(b => b.classList.toggle('on', b.dataset.v === threadView)); $('#threadlist').hidden = threadView !== 'waypoints'; $('#marks').hidden = threadView !== 'marks'; }
$('#thread-seg').onclick = e => { const b = e.target.closest('button'); if (b) { threadView = b.dataset.v; paintSeg(); } };
function drawMarks() {
  $('#marks').innerHTML = S.marks.length ? S.marks.map((m, k) => { const p = PASSAGES[m.i]; return p ? '<div class="mark panel"><button type="button" data-mark="' + k + '"><small>' + esc(p.title) + ' · ' + pct(shareAt(m.i, m.p)) + '</small><span>' + inline(snippet(p.paras[m.p])) + '</span></button><button class="ico" type="button" data-unmark="' + k + '" aria-label="Remove bookmark">' + icon('trash') + '</button></div>' : ''; }).join('')
    : '<p class="empty">No ribbons yet. While reading, tap the ribbon at the top of the screen to mark a page.</p>';
}
const snippet = t => { t = String(t || '').replace(/\*/g, ''); return t.length > 170 ? t.slice(0, 170).replace(/\s\S*$/, '') + ' …' : t; };
$('#marks').onclick = e => {
  const a = e.target.closest('[data-mark]'), d = e.target.closest('[data-unmark]');
  if (a) { const m = S.marks[+a.dataset.mark]; jumpTo(m.i, m.p); }
  if (d) { S.marks.splice(+d.dataset.unmark, 1); save(); drawMarks(); }
};
function jump(id) { const i = INDEX[id]; if (i != null) jumpTo(i, i === S.last.i && screen !== 'reader' ? S.last.p : 0); }
function jumpTo(i, p) {
  S.last = { i, p, page: 0 }; closeOverlays(); if (screen === 'reader') openReader(true); else go('reader');
}

/* ------------------------------------------------------------
   9. THE NAMED: daftar tokoh, lalu halaman tokoh
   ------------------------------------------------------------ */
const looksOf = c => c.forms && c.forms.length ? c.forms : [{ label: c.name, portrait: c.portrait, scene: c.scene, face: c.face }];
const shroud = '<div class="shroud" aria-hidden="true"><svg viewBox="0 0 200 250"><path d="M100 22c-34 0-52 28-53 62-1 27-9 40-23 60C10 165 6 208 4 250h192c-2-42-6-85-20-106-14-20-22-33-23-60-1-34-19-62-53-62z"/><path class="f" d="M70 60c-8 40-6 90-26 190M100 40c-4 60 4 120-8 210M130 60c8 44 4 100 28 190M84 48c-6 60-6 130-22 200M116 48c8 66 8 130 20 202"/></svg></div>';
/* tokoh tanpa gambar memakai huruf pertama namanya dan berkumpul di bagian bawah daftar */
/* tokoh yang jati dirinya terungkap di tengah cerita: sebelum itu datanya yang lama, sesudahnya yang baru */
const revealed = c => c.reveal && reached(c.reveal.at) ? Object.assign({}, c, { name: c.reveal.name || c.name, role: c.reveal.role || c.role, house: c.reveal.house || c.house, age: c.reveal.age || c.age, group: c.reveal.group || c.group }) : c;
/* usia yang berubah mengikuti cerita: dipakai yang terakhir sudah dibaca */
const asKnown = c => { const v = revealed(c), a = (c.ages || []).filter(l => reached(l.at)).pop(); return a ? Object.assign({}, v, { age: a.text }) : v; };
const painted = c => looksOf(c).some(l => l.portrait);
const monogram = c => '<span class="mono" aria-hidden="true">' + esc(c.name.charAt(0)) + '</span>';
function drawNamed() {
  const card = c => {
    const l = looksOf(c)[0], pic = painted(c);
    if (!hasPerson(c)) return '<li><div class="person lock' + (pic ? '' : ' plain') + '" data-dim>' + (pic ? '<span class="face">' + shroud + '</span>' : '<span class="mono">?</span>') + '<span class="tx"><b>Still in the Dark</b></span></div></li>';
    return '<li><button type="button" class="person shine' + (pic ? '' : ' plain') + '" data-go="person" data-arg="' + c.id + '">' + badgeHtml('c:', c) +
      (pic ? '<span class="face"><img' + (l.face ? ' class="sq"' : '') + ' loading="lazy" alt="" src="' + (l.face || l.portrait) + '"></span>' : monogram(c)) +
      '<span class="tx"><b>' + esc(c.name) + '</b><small>' + esc(pic ? c.role : cap(c.house)) + '</small></span>' + (pic ? icon('next') : '') + '</button></li>';
  };
  const people = PEOPLE.map(asKnown), plain = people.filter(c => !painted(c));
  $('#named-list').innerHTML = Object.keys(GROUPS).map(g => '<h3 class="grp"><span>' + esc(GROUPS[g]) + '</span></h3><ul class="people">' + people.filter(c => c.group === g && painted(c)).map(card).join('') + '</ul>').join('') +
    (plain.length ? '<h3 class="grp also"><span>' + esc(C.plainGroup || 'Also Among the Named') + '</span></h3><ul class="people plains">' + plain.map(card).join('') + '</ul>' : '');
}
function drawPerson(id) {
  const c = byId(PEOPLE, id); if (!hasPerson(c)) return go('named');
  markSeen('c:', c);
  const v = asKnown(c), looks = looksOf(c), open = PEOPLE.filter(hasPerson), at = open.indexOf(c), prev = open[(at - 1 + open.length) % open.length], next = open[(at + 1) % open.length];
  const shown = notesOf(c), dark = c.notes.length - shown.length;
  $('#dossier').innerHTML = '<div class="dos-in"><button type="button" class="gbtn small back" data-go="named">' + icon('back') + 'All characters</button>' +
    '<h2>' + esc(v.name) + '</h2><p class="role">' + esc(v.role) + '</p>' +
    (looks.length > 1 ? '<div class="seg forms">' + looks.map((l, k) => '<button type="button" data-look="' + k + '"' + (k ? '' : ' class="on"') + '>' + esc(l.label) + '</button>').join('') + '</div><p class="looknote"></p>' : '') +
    '<dl><div><dt>Origin</dt><dd>' + esc(v.house) + '</dd></div><div><dt>Age</dt><dd>' + esc(cap(v.age)) + '</dd></div></dl>' +
    '<p class="desc">' + inline(c.desc) + '</p><ul class="marksof">' + (c.marks || []).map(m => '<li>' + icon('wheat') + esc(cap(m)) + '</li>').join('') + '</ul>' +
    notesHtml(shown, dark) +
    '<div class="pn"><button type="button" class="gbtn small" data-go="person" data-arg="' + prev.id + '">' + icon('back') + 'Previous</button><button type="button" class="gbtn small" data-go="person" data-arg="' + next.id + '">Next' + icon('next') + '</button></div></div>';
  $('#dossier').scrollTop = 0; $('#person').scrollTop = 0;
  const look = k => {
    const l = looks[k], f = $('#stage-fig');
    $$('.forms button', $('#dossier')).forEach((b, n) => b.classList.toggle('on', n === k));
    const n = $('.looknote', $('#dossier')); if (n) n.textContent = l.note || '';
    $('#stage .stage-bg').style.backgroundImage = l.scene ? 'url("' + l.scene + '")' : ''; backdrop(l.scene || C.images.menuScene, 'archive');
    f.innerHTML = l.portrait ? '<img alt="' + esc(l.label) + '" src="' + l.portrait + '">' : monogram(c);
    f.classList.remove('in'); void f.offsetWidth; f.classList.add('in');
  };
  $('#dossier').onclick = e => { const b = e.target.closest('[data-look]'); if (b) look(+b.dataset.look); };
  look(0);
}
function notesHtml(known, dark) {
  return known.map(n => '<p class="later">' + icon('thread') + '<span>' + inline(n.text) + '</span></p>').join('') +
    (dark ? '<p class="dark">' + icon('lock') + dark + (dark > 1 ? ' notes' : ' note') + ' still in the dark</p>' : '');
}

/* ------------------------------------------------------------
   10. RELICS: arsip bukti
   ------------------------------------------------------------ */
const CATS = [['all', 'All'], ['objects', 'Objects'], ['letters', 'Letters'], ['documents', 'Documents'], ['notes', 'Notes'], ['decrees', 'Decrees']];
let cat = 'all', picked = '';
function drawRelics(arg) {
  if (arg && byId(RELICS, arg)) { picked = arg; cat = 'all'; }
  $('#cats').innerHTML = CATS.map(c => { const l = RELICS.filter(r => c[0] === 'all' || r.cat === c[0]); return '<button type="button" data-cat="' + c[0] + '"' + (c[0] === cat ? ' class="on"' : '') + '><span>' + c[1] + '</span><em>' + l.filter(hasRelic).length + ' / ' + l.length + '</em></button>'; }).join('');
  const list = RELICS.filter(r => cat === 'all' || r.cat === cat);
  $('#relicgrid').innerHTML = list.map(r => hasRelic(r)
    ? '<button type="button" class="slot shine' + (r.id === picked ? ' on' : '') + '" data-relic="' + r.id + '">' + badgeHtml('r:', r) + '<span class="pic"><img loading="lazy" alt="" src="' + r.image + '"></span><b>' + esc(r.name) + '</b></button>'
    : '<div class="slot lock"><span class="pic">' + icon('lock') + '</span><b>Still in the Dark</b></div>').join('');
  const p = byId(RELICS, picked), first = innerWidth > 1000 && list.find(hasRelic);
  relicInfo(p && hasRelic(p) ? p : first || null, !!arg);
}
$('#cats').onclick = e => { const b = e.target.closest('[data-cat]'); if (b) { cat = b.dataset.cat; picked = ''; drawRelics(); } };
$('#relicgrid').onclick = e => { const b = e.target.closest('[data-relic]'); if (b) { $$('.slot.on').forEach(x => x.classList.remove('on')); b.classList.add('on'); const nb = $('.nb', b); if (nb) nb.parentNode.removeChild(nb); relicInfo(byId(RELICS, b.dataset.relic), true); } };
/* di layar kecil keterangan relik muncul sebagai lembar dari bawah; yang di belakangnya digelapkan */
function sheetOpen(on) {
  const box = $('#relicinfo'); let s = $('#relicscrim');
  if (!s) { s = document.createElement('div'); s.id = 'relicscrim'; s.onclick = () => sheetOpen(false); box.parentNode.insertBefore(s, box); }
  box.classList.toggle('open', on); document.body.classList.toggle('sheet-on', on);
}
function relicInfo(r, open) {
  const box = $('#relicinfo'); sheetOpen(!!(r && open));
  if (!r) { box.innerHTML = '<p class="empty">No relics here yet. Objects, letters, and plaques are kept here as you find them in the story.</p>'; return; }
  picked = r.id; if (open || innerWidth > 1000) markSeen('r:', r);
  const shown = notesOf(r);
  box.innerHTML = '<button class="ico x" type="button" aria-label="Close">' + icon('close') + '</button><div class="ri-pic"><img alt="" src="' + r.image + '"></div><small class="kind">' + (CATS.find(c => c[0] === r.cat) || ['', ''])[1].replace(/s$/, '') + '</small><h3>' + esc(r.name) + '</h3><p>' + inline(r.desc) + '</p>' + notesHtml(shown, r.notes.length - shown.length) +
    '<div class="acts"><button type="button" class="gbtn shine" data-examine="' + r.id + '">Examine</button><button type="button" class="gbtn small" data-place="1">Read this scene</button></div>';
  $('.x', box).onclick = () => sheetOpen(false);
  $('[data-place]', box).onclick = () => jumpTo(r.at[0], r.at[1]);
}

/* ---------- Examine: amplop, dokumen, benda yang bisa diputar ---------- */
const DOODLE = {"snail": "M136 69 135 75 133 81 130 87 126 91 121 96 116 99 110 101 104 102 98 102 93 100 87 98 82 95 78 91 75 87 72 82 70 77 70 71 70 66 71 61 74 56 77 51 80 48 85 45 89 43 94 42 99 41 104 42 108 43 113 46 116 49 119 52 122 56 123 60 124 64 124 69 123 73 122 77 120 81 117 84 114 86 110 88 106 89 103 90 99 90 95 89 92 87 89 85 86 83 84 80 83 77 82 73 82 70 82 67 83 64 85 61 86 58 89 56 91 55 94 54 97 53 100 53 102 54 105 55 107 56 109 58 110 60 111 62 112 64 112 67 112 69 112 71 111 73 109 75 108 76 106 77 105 78 103 78 101 78 99 78 98 77 97 76 95 75 95 74 94 73 94 72 93 70 94 69 94 68 95 67M29 110 62 108 100 111 138 108 159 99 168 70 176 52M29 110 62 99M168 70 157 50M73 32 70 2 87 21 100 -6 112 21 128 2 125 32 73 32", "family": "M20 55a9 9 0 1 0 17 0a9 9 0 1 0 -17 0M29 64 29 99 19 123M29 99 38 123M68 82a9 9 0 1 0 17 0a9 9 0 1 0 -17 0M76 90 76 110 67 123M76 110 86 123M110 86a9 9 0 1 0 17 0a9 9 0 1 0 -17 0M119 94 119 111 110 123M119 111 128 123M156 61a9 9 0 1 0 17 0a9 9 0 1 0 -17 0M165 70 165 101 155 123M165 101 174 123M29 85 52 101 76 99 100 107 119 103 143 99 165 86", "ship": "M34 99 166 99 148 128 52 128 34 99M81 99 81 14M128 99 128 32M81 18 43 85 81 85M128 37 102 85 128 85M14 139 43 132 72 139 100 132 128 139 157 132 186 139", "goose": "M43 90 81 113 124 108 138 80 140 42 149 32 168 40 149 46 148 80M43 90 90 78 136 82M48 37 133 128M133 128 119 124M133 128 131 112"};
function docHtml(md) {
  let out = '', table = [];
  const flush = () => { if (table.length) { out += '<table>' + table.map(r => '<tr>' + r.map(c => '<td>' + inline(c) + '</td>').join('') + '</tr>').join('') + '</table>'; table = []; } };
  String(md).split('\n').forEach(raw => {
    const l = raw.trim();
    if (/^\|/.test(l)) { table.push(l.replace(/^\||\|$/g, '').split('|').map(s => s.trim())); return; }
    flush();
    if (!l || l === '=') out += '<div class="gap"></div>';
    else if (l === '---') out += '<hr>';
    else if (l.startsWith('## ')) out += '<h4>' + inline(l.slice(3)) + '</h4>';
    else if (l.startsWith('# ')) out += '<h3>' + inline(l.slice(2)) + '</h3>';
    else if (l.startsWith('> ')) out += '<p class="r">' + inline(l.slice(2)) + '</p>';
    else if (l.startsWith('= ')) out += '<p class="c">' + inline(l.slice(2)) + '</p>';
    else out += '<p>' + inline(l) + '</p>';
  });
  flush(); return out;
}
function examine(r) {
  if (!r) return; const box = $('#examine'); markSeen('r:', r);
  let page = 0, back = false, zoom = 1, pages = r.pages || [];
  if (r.unlock && reached(r.unlockAt)) pages = r.unlock[2];
  const shown = notesOf(r);
  box.innerHTML = '<div class="ex-top"><h3>' + esc(r.name) + '</h3><button class="ico" type="button" data-x aria-label="Close">' + icon('close') + '</button></div><div class="ex-stage" tabindex="0"></div><div class="ex-tools"></div>';
  openOverlay(box); const stage = $('.ex-stage', box), tools = $('.ex-tools', box);
  const tool = (id, html, off) => '<button type="button" class="gbtn small" data-t="' + id + '"' + (off ? ' disabled' : '') + '>' + html + '</button>';
  const zoomers = tool('out', icon('minus')) + tool('in', icon('plus'));

  if (r.pages) {
    const paint = flip => {
      const html = '<div class="paperwrap"><article class="paper p-' + r.paper + (back ? ' isback' : '') + ((back ? r.back : pages[page]).replace(/[^\p{L}]/gu, '').length < 60 ? ' short' : '') + (flip ? ' flipin' : '') + '" style="--z:' + zoom + '"><div class="pp">' +
        (r.drawing && !back ? '<svg class="doodle" viewBox="0 0 200 160"><path d="' + DOODLE[r.drawing] + '"/></svg>' : '') + docHtml(back ? r.back : pages[page]) + '</div></article></div>';
      stage.innerHTML = html; stage.scrollTop = 0; stage.className = 'ex-stage';
      tools.innerHTML = (pages.length > 1 && !back ? tool('prev', icon('back'), !page) + '<span>' + (page + 1) + ' / ' + pages.length + '</span>' + tool('next', icon('next'), page === pages.length - 1) : '') + (r.back ? tool('flip', 'Flip') : '') + zoomers;
    };
    if (r.seal) {
      stage.className = 'ex-stage env';
      stage.innerHTML = '<button type="button" class="envelope s-' + r.seal + '" aria-label="Break the seal"><i class="e-back"></i><i class="e-letter"></i><i class="e-front"></i><i class="e-flap"></i><span class="e-face">' + inline(r.face || '') + '</span><i class="e-seal"><svg viewBox="0 0 40 100"><use href="#i-wheat"/></svg></i></button><p class="e-hint">Tap to break the seal</p>';
      $('.envelope', stage).onclick = e => { const v = e.currentTarget; if (v.classList.contains('open')) return; v.classList.add('open'); Sound.fx('seal'); setTimeout(() => Sound.fx('open'), 420); setTimeout(() => { if (v.isConnected) paint(true); }, S.set.reducedMotion ? 60 : 1500); };
      tools.innerHTML = '';
    } else { Sound.fx('open'); paint(true); }
    tools.onclick = e => {
      const b = e.target.closest('[data-t]'); if (!b) return; const t = b.dataset.t;
      if (t === 'prev' || t === 'next') { page = clamp(page + (t === 'next' ? 1 : -1), 0, pages.length - 1); Sound.fx('page'); paint(true); }
      if (t === 'flip') { back = !back; Sound.fx('page'); paint(true); }
      if (t === 'in' || t === 'out') { zoom = clamp(zoom + (t === 'in' ? .2 : -.2), .7, 2.2); $('.paper', stage).style.setProperty('--z', zoom); }
    };
  } else {
    Sound.fx('open'); let f = 0, auto = !S.set.reducedMotion, last = 0;
    stage.className = 'ex-stage obj';
    stage.innerHTML = '<div class="objbox"><div class="objglow"></div>' + (r.spin ? '<div class="spin" style="background-image:url(\'' + r.spin + '\')"></div>' : '<img class="spin" alt="" src="' + r.image + '">') + '</div><div class="objtext"><p>' + inline(r.desc) + '</p>' + notesHtml(shown, r.notes.length - shown.length) + '</div>';
    const sp = $('.spin', stage), ob = $('.objbox', stage);
    const face = () => { const n = ((Math.round(f) % 24) + 24) % 24; sp.style.backgroundPosition = (n % 6) * 20 + '% ' + Math.floor(n / 6) * 100 / 3 + '%'; };
    const setZ = () => { sp.style.transform = 'scale(' + zoom + ')'; };
    if (r.spin) {
      face(); let d = null;
      ob.onpointerdown = e => { d = { x: e.clientX, f }; auto = false; ob.setPointerCapture(e.pointerId); };
      ob.onpointermove = e => { if (d) { f = d.f + (e.clientX - d.x) / 16; face(); } };
      ob.onpointerup = ob.onpointercancel = () => { d = null; };
      const loop = t => { if (!sp.isConnected) return; if (auto && t - last > 110) { last = t; f++; face(); } requestAnimationFrame(loop); }; requestAnimationFrame(loop);
    }
    ob.addEventListener('wheel', e => { e.preventDefault(); zoom = clamp(zoom - Math.sign(e.deltaY) * .12, .8, 2.6); setZ(); }, { passive: false });
    tools.innerHTML = (r.spin ? tool('left', icon('back')) + '<span>Drag to turn</span>' + tool('right', icon('next')) : '') + zoomers;
    tools.onclick = e => {
      const b = e.target.closest('[data-t]'); if (!b) return; const t = b.dataset.t; auto = false;
      if (t === 'left' || t === 'right') { f = Math.round(f) + (t === 'right' ? 1 : -1); face(); }
      if (t === 'in' || t === 'out') { zoom = clamp(zoom + (t === 'in' ? .25 : -.25), .8, 2.6); setZ(); }
    };
  }
  $('[data-x]', box).onclick = () => closeOverlay(box);
}

/* ------------------------------------------------------------
   11. THE REALM: peta
   ------------------------------------------------------------ */
/* di layar kecil peta digelapkan selama kartu tempat terbuka; ketuk bagian gelap untuk menutupnya */
(() => {
  const c = $('#placecard'), d = document.createElement('div'); d.id = 'placescrim'; c.parentNode.insertBefore(d, c);
  d.onclick = () => { const x = $('.x', c); if (x) x.click(); };
  new MutationObserver(() => document.body.classList.toggle('place-on', !c.hidden)).observe(c, { attributes: true, attributeFilter: ['hidden'] });
})();
const M = { id: '', x: 0, y: 0, z: 1, w: 0, h: 0, place: '' };
function drawRealm(arg) {
  const want = arg && byId(PLACES, arg); if (want) M.id = want.map; if (!byId(MAPS, M.id)) M.id = MAPS[0].id;
  const m = byId(MAPS, M.id);
  $('#maptabs').innerHTML = MAPS.map(x => '<button type="button" data-map="' + x.id + '"' + (x.id === M.id ? ' class="on"' : '') + '>' + esc(x.name) + '</button>').join('');
  const here = PLACES.filter(l => l.map === M.id);
  $('#mapworld').innerHTML = '<img alt="" draggable="false" src="' + m.image + '">' + here.map(l => hasPlace(l)
    ? '<button type="button" class="pin' + (l.id === M.place ? ' on' : '') + '" style="left:' + l.x + '%;top:' + l.y + '%" data-loc="' + l.id + '"><i class="dot"></i>' + badgeHtml('l:', l) + '<b>' + esc(l.name) + '</b></button>'
    : '<button type="button" class="pin lock" style="left:' + l.x + '%;top:' + l.y + '%" data-dark="1" aria-label="Still in the Dark"><i></i></button>').join('');
  $('#legend').innerHTML = '<b>' + here.filter(hasPlace).length + ' / ' + here.length + '</b> places lit';
  M.z = 1; fitMap(true); if (want) placeCard(want, true); else $('#placecard').hidden = true;
}
function fitMap(center) {
  const v = $('#mapview'), W = v.clientWidth, H = v.clientHeight, ratio = byId(MAPS, M.id).ratio || 1.6; if (!W) return;
  M.w = Math.max(W, H * ratio); M.h = M.w / ratio; if (center) { M.x = (W - M.w * M.z) / 2; M.y = (H - M.h * M.z) / 2; } moveMap();
}
function moveMap() {
  const v = $('#mapview'), w = $('#mapworld'); M.x = clamp(M.x, v.clientWidth - M.w * M.z, 0); M.y = clamp(M.y, v.clientHeight - M.h * M.z, 0);
  w.style.width = M.w + 'px'; w.style.height = M.h + 'px'; w.style.transform = 'translate(' + M.x + 'px,' + M.y + 'px) scale(' + M.z + ')'; w.style.setProperty('--iz', 1 / M.z);
}
function zoomMap(k, cx, cy) { const v = $('#mapview'); if (cx == null) { cx = v.clientWidth / 2; cy = v.clientHeight / 2; } const z = clamp(M.z * k, 1, 3.2); M.x = cx - (cx - M.x) * z / M.z; M.y = cy - (cy - M.y) * z / M.z; M.z = z; moveMap(); }
(function mapInput() {
  const v = $('#mapview'), pts = new Map(); let moved = 0, dist = 0;
  v.addEventListener('pointerdown', e => { pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 1) moved = 0; });
  v.addEventListener('pointermove', e => {
    const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1];
    if (pts.size === 1) { moved += Math.abs(dx) + Math.abs(dy); if (moved > 6 && !v.hasPointerCapture(e.pointerId)) v.setPointerCapture(e.pointerId); M.x += dx; M.y += dy; moveMap(); }
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2) { const a = [...pts.values()], d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]), r = v.getBoundingClientRect(); if (dist) zoomMap(d / dist, (a[0][0] + a[1][0]) / 2 - r.left, (a[0][1] + a[1][1]) / 2 - r.top); dist = d; moved = 99; }
  });
  const up = e => { pts.delete(e.pointerId); dist = 0; }; v.addEventListener('pointerup', up); v.addEventListener('pointercancel', up); v.addEventListener('pointerleave', up);
  v.addEventListener('wheel', e => { e.preventDefault(); const r = v.getBoundingClientRect(); zoomMap(e.deltaY < 0 ? 1.14 : .88, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  v.addEventListener('click', e => { if (moved > 10) return; const b = e.target.closest('.pin'); if (!b) return; if (b.dataset.dark) toast('Still in the Dark', 'This place is revealed once the story takes you there.'); else placeCard(byId(PLACES, b.dataset.loc)); });
  $('#mz-in').onclick = () => zoomMap(1.35); $('#mz-out').onclick = () => zoomMap(.74);
  $('#maptabs').onclick = e => { const b = e.target.closest('[data-map]'); if (b) { M.id = b.dataset.map; M.place = ''; drawRealm(); } };
})();
function placeCard(l, center) {
  const c = $('#placecard'), shown = notesOf(l), vis = (l.visits || []).filter(id => reached([INDEX[id], 0]));
  markSeen('l:', l);
  M.place = l.id; $$('.pin').forEach(b => { const on = b.dataset.loc === l.id, nb = $('.nb', b); b.classList.toggle('on', on); if (on && nb) nb.hidden = true; }); Sound.fx('realm', .5);
  c.innerHTML = '<button class="ico x" type="button" aria-label="Close">' + icon('close') + '</button><div class="pc-pic"><img alt="" src="' + l.image + '"></div><div class="pc-in"><small class="kind">' + esc(l.kind || '') + '</small><h3>' + esc(l.name) + '</h3><p>' + inline(l.desc) + '</p><dl>' + (l.info || []).map(i => '<div><dt>' + esc(i[0]) + '</dt><dd>' + esc(i[1]) + '</dd></div>').join('') + '</dl>' + notesHtml(shown, l.notes.length - shown.length) +
    (l.goto ? '<button type="button" class="gbtn shine" data-enter="' + l.goto + '">Enter the city</button>' : '') +
    '<h4>Scenes here</h4><div class="visits">' + vis.map(id => '<button type="button" data-read="' + id + '">' + esc(PASSAGES[INDEX[id]].title) + '</button>').join('') + '</div></div>';
  c.hidden = false; c.scrollTop = 0; $('.x', c).onclick = () => { c.hidden = true; M.place = ''; $$('.pin.on').forEach(b => b.classList.remove('on')); };
  const en = $('[data-enter]', c); if (en) en.onclick = () => { M.id = en.dataset.enter; M.place = ''; drawRealm(); };
  if (center) { const v = $('#mapview'); M.z = 1.5; M.x = v.clientWidth / 2 - M.w * M.z * l.x / 100; M.y = v.clientHeight * .4 - M.h * M.z * l.y / 100; moveMap(); }
}

/* ------------------------------------------------------------
   12. BOOK OF NAMES
   ------------------------------------------------------------ */
const isEntry = t => /^\*[^*]+\*$/.test(t);
/* Baris prolog mendapat namanya ketika Maelis menceritakan siapa yang dibaringkan di peti (Bab 35),
   dan baris epilog ketika Isaura menyebut nama anak ketiga belas. Teks ceritanya sendiri tidak berubah. */
const NAMED_LATER = {
  prolog: { at: locate(['b35', 'Aku yang memandikannya.']), from: 'Tanpa nama.', to: 'Ysolde Velmere.' },
  epilog: { at: locate(['epilog', 'Namanya Elsie Rook.']), from: 'Belum ada nama.', to: 'Elsie Rook, tujuh tahun.' }
};
const entryText = p => { const n = NAMED_LATER[p.id]; return n && reached(n.at) ? p.paras[0].replace(n.from, n.to) : p.paras[0]; };
function drawNames() {
  const list = PASSAGES.map((p, i) => ({ p, i })).filter(x => isEntry(x.p.paras[0]));
  $('#ledger').innerHTML = '<p class="lg-count">' + list.filter(x => reached([x.i, 0])).length + ' of ' + list.length + ' names</p>' + list.map(x => reached([x.i, 0])
    ? '<button type="button" class="lg" data-read="' + x.p.id + '">' + inline(entryText(x.p)) + '</button>' : '<div class="lg dim"><i></i></div>').join('');
}

/* ------------------------------------------------------------
   13. CANDLELIGHT: pengaturan
   ------------------------------------------------------------ */
function drawSettings(box) {
  const s = S.set;
  const seg = (k, opts) => '<div class="seg" data-seg="' + k + '">' + opts.map(o => '<button type="button" data-v="' + o[0] + '"' + (s[k] === o[0] ? ' class="on"' : '') + '>' + o[1] + '</button>').join('') + '</div>';
  const range = (k, a, b, st, unit) => '<div class="rng"><input type="range" aria-label="' + k + '" data-rng="' + k + '" min="' + a + '" max="' + b + '" step="' + st + '" value="' + s[k] + '"><output>' + s[k] + (unit || '') + '</output></div>';
  const sw = (k, on) => '<button type="button" class="sw' + (on ? ' on' : '') + '" data-set="' + k + '" role="switch" aria-checked="' + on + '" aria-label="' + k + '"><i></i></button>';
  const row = (a, b, c) => '<div class="row"><div><b>' + a + '</b><small>' + b + '</small></div>' + c + '</div>';
  box.innerHTML = '<div class="panel sets"><h3>Reading</h3>' +
    row('Reading Mode', 'Book, scroll, or typewriter', seg('mode', [['book', 'Book'], ['scroll', 'Scroll'], ['typewriter', 'Typewriter']])) +
    row('Light', 'Page color', seg('theme', [['candle', 'Candle'], ['dark', 'Dark'], ['sepia', 'Sepia'], ['light', 'Light']])) +
    row('Font Size', 'Size of the story text', range('fontSize', 15, 28, 1, ' px')) +
    row('Typewriter Speed', 'Letters per second', range('typeSpeed', 15, 160, 5, '')) +
    '<p class="sample">Tidurlah, gandum kecil, malam belum tua.</p></div><div class="panel sets"><h3>Sound</h3>' +
    row('Mute', 'Silence every sound', sw('muted', s.muted)) + row('Music', 'Background score', range('music', 0, 100, 5, '%')) + row('Ambient', 'Rain, wind, fire, and night', range('ambient', 0, 100, 5, '%')) + row('Sound Effects', 'Pages, typewriter, and seals', range('effects', 0, 100, 5, '%')) +
    '</div><div class="panel sets"><h3>Comfort</h3>' + row('Reduced Motion', 'Fewer movements and animations', sw('reducedMotion', s.reducedMotion)) +
    (C.authorsLantern ? row('Author’s Lantern', 'Reveal every relic, place, and note. Contains spoilers', sw('lantern', S.lantern)) : '') +
    row('Reset Progress', 'Erase progress, ribbons, and relics', '<button type="button" class="gbtn small danger" data-reset>Reset</button>') + '</div>';
  box.onclick = e => {
    const v = e.target.closest('[data-seg] button'), t = e.target.closest('[data-set]');
    if (v) { const k = v.parentNode.dataset.seg; if (s[k] !== v.dataset.v) { s[k] = v.dataset.v; $$('button', v.parentNode).forEach(b => b.classList.toggle('on', b === v)); applySettings(k); } }
    if (t) { const k = t.dataset.set; let on; if (k === 'muted') { toggleMute(); on = s.muted; } else if (k === 'lantern') on = S.lantern = !S.lantern; else on = s[k] = !s[k]; t.classList.toggle('on', on); t.setAttribute('aria-checked', on); applySettings(k); }
    if (e.target.closest('[data-reset]')) ask('Reset progress?', 'All reading progress, ribbons, relics, and places will be erased. Your settings stay.', 'Reset', 'Keep it', () => { const keep = S.set; S = FRESH(); S.set = keep; saveNow(); closeOverlays(); awake = true; go('title'); toast('Progress reset', 'The candle is whole again.'); });
  };
  box.oninput = e => { const k = e.target.dataset.rng; if (!k) return; s[k] = +e.target.value; e.target.nextElementSibling.textContent = s[k] + ({ fontSize: ' px', typeSpeed: '' }[k] != null ? { fontSize: ' px', typeSpeed: '' }[k] : '%'); fill(e.target); if (k === 'fontSize') { clearTimeout(box.t); document.documentElement.style.setProperty('--fs', s.fontSize + 'px'); box.t = setTimeout(() => applySettings(k), 250); } save(); };
  $$('input[type=range]', box).forEach(fill);
  function fill(r) { r.style.setProperty('--v', (r.value - r.min) / (r.max - r.min) * 100 + '%'); }
}
function applySettings(changed) {
  const s = S.set, b = document.body;
  b.dataset.theme = s.theme; b.classList.toggle('calm', !!s.reducedMotion); document.documentElement.style.setProperty('--fs', s.fontSize + 'px'); save();
  if (changed && screen === 'reader' && ['mode', 'fontSize'].includes(changed)) openReader();
  if (changed === 'theme') bdSrc = '';
}

/* ------------------------------------------------------------
   14. PEMBACA
   ------------------------------------------------------------ */
const R = { ready: false, mode: '', built: false };
function paraHtml(p, i, n) {
  const t = p.paras[n];
  if (/^\*\s\*\s\*$/.test(t)) return '<div class="brk" data-n="' + n + '">' + icon('wheat') + '</div>';
  const first = n === 0 && isEntry(t), drop = n === (isEntry(p.paras[0]) ? 1 : 0);
  if (drop) return '<p data-n="' + n + '" class="drop' + (t.length < 95 ? ' low' : '') + '">' + initial(inline(t)) + '</p>';
  return '<p data-n="' + n + '"' + (first ? ' class="entry"' : '') + '>' + inline(t) + '</p>';
}
/* huruf besar pembuka bab. Paragraf pendek memakai huruf yang berdiri di baris yang sama (.low), supaya tidak terpisah dari katanya */
const initial = h => h.replace(/^((?:<[^>]+>)*)(["“‘']|&quot;|&#39;)?(\p{L})/u, (_, tags, q, c) => tags + '<span class="dc dc-' + c.toUpperCase() + '">' + (q ? '<i>' + q + '</i>' : '') + c + '</span>');
/* halaman pembuka bab: gambar ukiran yang memudar ke kertas tua, nomor bab, judul, dan baris nama */
const engraving = p => p.opening || p.scene.replace('/scenes/', '/openings/');
const nameTag = p => (C.showPassageLabels ? '<small>' + esc(p.label) + '</small>' : '') + '<h2>' + esc(p.title) + '</h2>';
const openHtml = (p, i, lazy) => '<div class="opening"><figure><img' + (lazy ? ' loading="lazy"' : '') + ' alt="" src="' + engraving(p) + '" onerror="this.onerror=null;this.className=\'raw\';this.src=\'' + p.scene + '\'"></figure><div class="op-tx">' + nameTag(p) + (isEntry(p.paras[0]) ? paraHtml(p, i, 0) : '') + '</div></div>';
/* penutup bab: bab berikutnya hanya terbuka lewat tombol ini */
const NEXT = i => PASSAGES[i + 1];
const endHtml = i => { const n = NEXT(i); return '<div class="chend"><div class="ce-line">' + icon('wheat') + '</div><p>' + (n ? 'The candle burns down here' : esc(C.ending)) + '</p>' +
  (n ? nameTag(n) + '<button type="button" class="cebtn main" data-next="' + i + '">' + icon('wheat') + 'Next Chapter' + icon('wheat') + '</button>' : '<button type="button" class="cebtn main" data-close>' + icon('wheat') + 'Close the Book' + icon('wheat') + '</button>') +
  '<button type="button" class="cebtn" data-go="thread">Chapter Index</button></div>'; };
function nudge() { $$('.cebtn.main').forEach(b => { b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge'); }); }
function nextChapter(i) { advance(i, PASSAGES[i].paras.length - 1); Sound.fx('page'); jumpTo(i + 1, 0); burned(i); }
document.addEventListener('click', e => { const b = e.target.closest('[data-next],[data-close]'); if (!b) return; if (b.dataset.next) nextChapter(+b.dataset.next); else theEnd(); });
/* layar hitam sebelum bab terbuka. mid dipanggil saat layar sudah gelap */
const curtain = { t: [], end: 0 };
function drawCurtain(i, mid, instant) {
  const c = $('#curtain'), calm = S.set.reducedMotion, dark = instant ? 0 : calm ? 60 : 480, hold = calm ? 1300 : 3300;
  curtain.t.forEach(clearTimeout); c.innerHTML = '<div>' + nameTag(PASSAGES[i]) + '</div>'; c.className = instant ? 'on now' : 'on'; curtain.end = Date.now() + dark + hold;
  const lift = () => { curtain.t.forEach(clearTimeout); curtain.end = Date.now(); c.classList.remove('on', 'now'); };
  let ran = false; const run = () => { if (!ran) { ran = true; mid(); } };
  curtain.t = [setTimeout(run, dark), setTimeout(lift, dark + hold)]; c.onclick = () => { if (!ran) { clearTimeout(curtain.t[0]); run(); } lift(); };
  if (instant) run();
}
const bodyHtml = (p, i) => p.paras.map((_, n) => paraHtml(p, i, n)).join('');

/* tunggu huruf termuat dulu supaya hitungan halaman buku tepat */
let fontsReady = !document.fonts || !document.fonts.load;
const fontsLoaded = fontsReady ? Promise.resolve() : Promise.race([
  Promise.all(['19px "EB Garamond"', 'italic 19px "EB Garamond"', '700 24px Cinzel', 'italic 19px "IM Fell"', '40px "IM Fell"', '20px "IM Fell SC"'].map(f => document.fonts.load(f))).catch(() => {}),
  new Promise(r => setTimeout(r, 3000))]).then(() => { fontsReady = true; });
function openReader(arrive) {
  if (!fontsReady) { fontsLoaded.then(() => { if (screen === 'reader') openReader(arrive); }); return; }
  if (arrive === true && !S.last.p && !S.last.page) return drawCurtain(S.last.i, () => openReader(), true);
  const mode = S.set.mode; S.started = true; R.mode = mode; clearInterval(typer.timer); typer.auto = false;
  document.body.dataset.mode = mode; R.now = -1;
  if (S.last.p >= PASSAGES[S.last.i].paras.length) S.last.p = 0;
  if (mode === 'scroll') openScroll(); else if (mode === 'book') openBook(); else openType();
  at(S.last.i, S.last.p, S.last.p);
}
/* dipanggil setiap kali posisi baca berubah. top = paragraf teratas, low = paragraf terbawah yang terlihat */
function at(i, top, low) {
  const p = PASSAGES[i]; if (R.mode !== 'book') S.last.key = ''; S.last.i = i; S.last.p = top; if (R.now !== i) {
    /* dibaca berurutan sampai habis: bagian sebelumnya selesai */
    if (R.now === i - 1 && i > 0) { advance(i - 1, PASSAGES[i - 1].paras.length - 1); burned(i - 1); }
    R.now = i; backdrop(p.scene, p.mood); Sound.set(p.music, p.ambient); $('#r-title').textContent = p.title; Motes.set(p.mood);
  }
  advance(i, low); if (low >= p.paras.length - 1) burned(i);
  const v = shareAt(i, top), left = Math.max(1, Math.round((1 - (p.cum[top] || 0) / p.size) * p.minutes));
  $('#rl-fill').style.width = v * 100 + '%'; $('#rl-text').textContent = pct(v); $('#r-sub').textContent = left + ' min left in this part';
  $('#hudcandle').style.setProperty('--burn', v); $('#hudcandle').classList.toggle('lit', i > 0);
  $('#r-mark').classList.toggle('on', S.marks.some(m => m.i === i && m.p === top)); save();
}
/* satu bab selesai: lilinnya habis terbakar */
function burned(i) {
  const p = PASSAGES[i]; if (S.done[p.id]) return; S.done[p.id] = 1;
  setTimeout(() => { if (screen === 'reader') toast(p.title, 'Candle burned down', '', null, 'candle'); }, Math.max(0, curtain.end - Date.now()) + 300);
}
function advance(i, n) {
  if (n <= readIn(i)) return;
  const all = [RELICS, PLACES, PEOPLE], before = all.map(l => new Set(l.filter(known))), counts = new Map();
  all.forEach(l => l.forEach(x => counts.set(x, notesOf(x).length)));
  S.read[i] = n;
  const fresh = k => all[k].filter(x => known(x) && !before[k].has(x)), rel = fresh(0), loc = fresh(1), ppl = fresh(2), more = [];
  all.forEach((l, k) => l.forEach(x => { if (before[k].has(x) && notesOf(x).length > counts.get(x)) more.push([k, x]); }));
  rel.forEach(r => { S.relics[r.id] = Date.now(); }); loc.forEach(l => { S.places[l.id] = Date.now(); }); ppl.forEach(c => { S.people[c.id] = Date.now(); });
  if (S.lantern) return;
  const lead = Math.max(0, curtain.end - Date.now());
  const list = [], names = a => a.slice(0, 2).map(x => x.name).join(', ') + (a.length > 2 ? ' …' : '');
  if (rel.length > 3) list.push([rel.length + ' relics found', 'Relics', '', () => go('relics')]);
  else rel.forEach(r => list.push([r.name, r.cat === 'objects' ? 'Item acquired' : 'Relic found', r.image, () => examine(r)]));
  if (C.lockCharacters && ppl.length) list.push([names(ppl), 'New in The Named', ppl.length > 1 ? '' : looksOf(ppl[0])[0].face, () => ppl.length > 1 ? go('named') : go('person', ppl[0].id)]);
  if (loc.length) list.push([names(loc), loc.length > 1 ? 'Places lit' : 'Place lit', loc[0].image, () => loc.length > 1 ? go('realm') : go('realm', loc[0].id)]);
  if (more.length) list.push([names(more.map(m => m[1])), 'New details', '', () => more.length > 1 ? go(['relics', 'realm', 'named'][more[0][0]]) : go(['relics', 'realm', 'person'][more[0][0]], more[0][1].id)]);
  list.forEach((t, k) => setTimeout(() => { if (screen !== 'reader') return; if (k === 0) Sound.fx(rel.length || !loc.length ? 'relic' : 'realm', rel.length ? 1 : .5); toast(t[0], t[1], t[2], t[3]); }, lead + 450 + k * 900));

}
/* benang merah: simpul untuk setiap bagian */
$('#rl-track').insertAdjacentHTML('beforeend', PASSAGES.map(p => '<button type="button" class="kn" data-read="' + p.id + '" style="left:' + (p.before / TOTAL * 100).toFixed(2) + '%" aria-label="' + esc(p.title) + '" title="' + esc(p.title) + '"></button>').join(''));

/* ----- 14a. Scroll Mode ----- */
/* satu bab satu halaman gulir */
$('#scrollview').addEventListener('scroll', () => { if (!R.raf) R.raf = requestAnimationFrame(() => { R.raf = 0; trackScroll(); }); }, { passive: true });
function openScroll() {
  const v = $('#scrollview'), i = S.last.i, p = PASSAGES[i];
  if (R.built !== i) { R.built = i; v.innerHTML = '<div class="scroller"><section class="paperlong"><div class="sheetpage">' + openHtml(p, i) + '</div><div class="col"><span class="ph">' + icon('wheat') + '</span>' + bodyHtml(p, i) + '</div>' + endHtml(i) + '</section></div>'; }
  const t = S.last.p ? $('.col [data-n="' + S.last.p + '"]', v) : null, run = R.run = (R.run || 0) + 1; R.hold = true;
  const place = () => { if (run === R.run) v.scrollTop = t ? v.scrollTop + t.getBoundingClientRect().top - v.getBoundingClientRect().top - innerHeight * .22 : 0; };
  place(); requestAnimationFrame(() => { place(); setTimeout(() => { place(); if (run === R.run) R.hold = false; }, 120); }); try { v.focus({ preventScroll: true }); } catch (e) {}
}
function trackScroll() {
  if (R.hold || R.mode !== 'scroll' || screen !== 'reader') return;
  const v = $('#scrollview'), i = R.built, ps = $('.col', v).children, end = v.scrollTop + v.clientHeight >= v.scrollHeight - 4;
  const find = y => { let r = 1; for (let a = 1, b = ps.length - 1; a <= b;) { const m = a + b >> 1; if (ps[m].getBoundingClientRect().top <= y) { r = m; a = m + 1; } else b = m - 1; } return +ps[r].dataset.n; };
  at(i, find(innerHeight * .24), end ? PASSAGES[i].paras.length - 1 : find(innerHeight * .72)); if (i === PASSAGES.length - 1 && S.done[PASSAGES[i].id]) S.finished = true;
}

/* ----- 14b. Book Mode ----- */
const B = { i: 0, page: 0, busy: false, faces: {}, two: false, W: 0, count: {} };
function openBook() {
  const box = $('#bookview'), bk = $('#book'), r = box.getBoundingClientRect(), W = r.width, H = r.height;
  B.two = W > 900 && W / H > 1.05; let h = Math.min(H - (B.two ? 26 : 8), 900), w = B.two ? Math.min((W - 130) / 2, h * .88) : Math.min(W - (W < 700 ? 14 : 80), 680);
  B.w = Math.floor(w); B.h = Math.floor(h); bk.className = 'book ' + (B.two ? 'two' : 'one'); bk.style.setProperty('--pw', B.w + 'px'); bk.style.setProperty('--phh', B.h + 'px'); B.busy = false;
  const face = (id, c) => '<div class="pg ' + c + '" data-f="' + id + '"><div class="pin-in"><div class="flow"></div></div><div class="art"></div><i class="fold"></i><u></u></div>';
  bk.innerHTML = '<div class="cover-edge"></div>' + (B.two ? face('L', 'left') : '') + face('R', 'right') + '<div class="leaf" hidden>' + face('F', 'front') + face('K', 'backf') + '</div>';
  B.faces = {}; $$('.pg', bk).forEach(f => { B.faces[f.dataset.f] = { el: f, flow: $('.flow', f), art: $('.art', f), num: $('u', f), i: -1 }; }); B.count = {};
  const pin = $('.pin-in', bk), cs = getComputedStyle(pin); B.cw = pin.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); B.gap = Math.ceil(pin.clientWidth - B.cw) + 24;
  $$('.flow', bk).forEach(f => { f.style.columnWidth = B.cw + 'px'; f.style.columnGap = B.gap + 'px'; });
  B.i = S.last.i; const n = pagesOf(B.i); B.key = B.w + 'x' + B.h + ':' + S.set.fontSize; B.page = S.last.key === B.key && S.last.page < n ? S.last.page : S.last.p ? pageOf(B.i, S.last.p) : 0; if (B.two) B.page -= B.page % 2; paintBook();
}
function load(face, i) { if (face.i !== i) { face.i = i; const p = PASSAGES[i]; face.flow.innerHTML = bodyHtml(p, i) + endHtml(i); face.art.innerHTML = openHtml(p, i); } }
/* halaman 0 = pembuka bab (halaman kiri), halaman 1 dan seterusnya = teks, dimulai di halaman kanan */
const LEAD = 1;
function pagesOf(i) {
  if (B.count[i]) return B.count[i].n;
  const f = B.faces.R; load(f, i); f.el.classList.remove('plate'); f.flow.style.transform = 'none';
  const step = B.cw + B.gap, n = Math.max(1, Math.round((f.flow.scrollWidth + B.gap) / step)), start = $$('[data-n]', f.flow).map(e => Math.round(e.offsetLeft / step) + LEAD);
  if (isEntry(PASSAGES[i].paras[0])) start[0] = 0;
  let tot = n + LEAD; if (B.two && tot % 2) tot++;
  B.count[i] = { n: tot, text: n + LEAD - 1, start }; return tot;
}
const pageOf = (i, p) => { pagesOf(i); return p ? B.count[i].start[p] || LEAD : 0; };
function setFace(id, i, page) {
  const f = B.faces[id]; if (!f) return; load(f, i); const c = B.count[i], blank = page > c.text; f.el.classList.toggle('plate', page < LEAD); f.el.classList.toggle('blank', blank);
  f.flow.style.transform = 'translateX(' + -Math.max(0, page - LEAD) * (B.cw + B.gap) + 'px)'; f.num.textContent = page >= LEAD && !blank ? page - LEAD + 1 : '';
}
function paintBook() {
  pagesOf(B.i); const hi = B.two ? B.page + 1 : B.page; if (B.two) setFace('L', B.i, B.page); setFace('R', B.i, hi);
  const st = B.count[B.i].start; let top = st.findIndex(x => x >= B.page), low = 0; st.forEach((x, n) => { if (x <= hi) low = n; }); if (top < 0) top = st.length - 1; top = Math.min(top, low);
  S.last.page = B.page; S.last.key = B.key; at(B.i, top, low);
}
function turn(d) {
  const c = $('#curtain'); if (c.classList.contains('on')) return c.onclick();
  if (R.mode === 'typewriter') return typeStep(d); if (R.mode === 'scroll') { const v = $('#scrollview'); if (d > 0 && v.scrollTop + v.clientHeight >= v.scrollHeight - 4) return NEXT(R.built) ? nudge() : theEnd(); v.scrollBy({ top: d * innerHeight * .78, behavior: S.set.reducedMotion ? 'auto' : 'smooth' }); return; }
  if (B.busy) return; const step = B.two ? 2 : 1, oi = B.i, op = B.page; let i = B.i, g = B.page + d * step;
  if (g >= pagesOf(i)) return NEXT(i) ? nudge() : theEnd(); else if (g < 0) { if (!i) return; i--; g = pagesOf(i) - step; }

  pagesOf(i); pagesOf(oi); B.i = i; B.page = Math.max(0, g); Sound.fx('page');
  if (S.set.reducedMotion) return paintBook();
  B.busy = true; const leaf = $('.leaf', $('#book')), a = B.two ? 1 : 0; leaf.hidden = false;
  if (B.two) { if (d > 0) { setFace('F', oi, op + 1); setFace('K', i, B.page); setFace('L', oi, op); setFace('R', i, B.page + 1); } else { setFace('K', oi, op); setFace('F', i, B.page + 1); setFace('L', i, B.page); setFace('R', oi, op + 1); } }
  else { B.faces.K.el.classList.add('blank'); if (d > 0) { setFace('F', oi, op); setFace('R', i, B.page); } else { setFace('F', i, B.page); setFace('R', oi, op); } }
  const from = d > 0 ? 0 : -180, to = d > 0 ? -180 : 0, done = () => { leaf.hidden = true; B.busy = false; paintBook(); };
  if (!leaf.animate) return done();
  const an = leaf.animate([{ transform: 'rotateY(' + from + 'deg)' }, { transform: 'rotateY(' + (from + to) / 2 + 'deg) translateZ(8px)' }, { transform: 'rotateY(' + to + 'deg)' }], { duration: a ? 760 : 520, easing: 'cubic-bezier(.45,.05,.35,1)' }); an.onfinish = done; an.oncancel = done;
}
$('#pg-prev').onclick = () => turn(-1); $('#pg-next').onclick = () => turn(1);
(function bookInput() {
  const v = $('#bookview'); let x = 0, y = 0, on = false;
  v.addEventListener('pointerdown', e => { x = e.clientX; y = e.clientY; on = true; });
  v.addEventListener('pointerup', e => { if (!on) return; on = false; if (e.target.closest('button,.chend')) return; const dx = e.clientX - x, dy = e.clientY - y; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) return turn(dx < 0 ? 1 : -1); if (Math.abs(dx) + Math.abs(dy) < 8 && !String(getSelection())) turn(e.clientX < innerWidth * .38 ? -1 : 1); });
  let w = 0; v.addEventListener('wheel', e => { const t = Date.now(); if (t - w < 420 || Math.abs(e.deltaY) < 12) return; w = t; turn(e.deltaY > 0 ? 1 : -1); }, { passive: true });
})();

/* ----- 14c. Typewriter Mode ----- */
const typer = { timer: 0, nodes: [], k: 0, done: true, auto: false };
function openType() { const p = PASSAGES[S.last.i]; $('#ty-auto').classList.remove('on'); typePara(p, S.last.i, S.last.p); }
function typePara(p, i, n, skipOpen) {
  clearInterval(typer.timer); const box = $('#typetext'); box.innerHTML = paraHtml(p, i, n); box.scrollTop = 0; $('#typebox').scrollTop = 0;
  const ti = $('#type-title'); typer.ended = false; typer.open = n === 0 && !skipOpen; ti.classList.toggle('on', typer.open);
  if (typer.open) { ti.innerHTML = openHtml(p, i); box.innerHTML = ''; typer.nodes = []; typeAll(); at(i, 0, 0); return; }
  typer.nodes = []; const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), list = []; while (w.nextNode()) list.push(w.currentNode);
  list.forEach(t => { const h = el('span', 'hid'); h.textContent = t.data; t.parentNode.insertBefore(h, t.nextSibling); typer.nodes.push({ t, h, s: t.data }); t.data = ''; });
  typer.k = 0; typer.c = 0; typer.done = false; $('.ty-hint').textContent = '';
  const speed = S.set.typeSpeed; let acc = 0, last = performance.now(), snd = 0;
  if (S.set.reducedMotion || !typer.nodes.length) typeAll(); else typer.timer = setInterval(() => {
    const now = performance.now(); acc += (now - last) / 1000 * S.set.typeSpeed; last = now; let m = Math.floor(acc); acc -= m; if (!m) return;
    while (m-- > 0) { const q = typer.nodes[typer.k]; if (!q) return typeAll(); if (++typer.c >= q.s.length) { q.t.data = q.s; q.h.textContent = ''; typer.k++; typer.c = 0; } }
    const q = typer.nodes[typer.k]; if (q) { q.t.data = q.s.slice(0, typer.c); q.h.textContent = q.s.slice(typer.c); const r = q.h.getBoundingClientRect(), b = box.getBoundingClientRect(); if (r.top > b.bottom - 44) box.scrollTop += 60; }
    if (now - snd > Math.max(55, 1000 / speed * 1.6)) { snd = now; Sound.fx('type', .35); }
  }, 33);
  at(i, n, n);
}
function typeAll() { clearInterval(typer.timer); typer.nodes.forEach(q => { q.t.data = q.s; q.h.remove(); }); typer.done = true; $('.ty-hint').innerHTML = icon('wheat'); if (typer.auto) typer.timer = setTimeout(() => { if (typer.auto && screen === 'reader') typeStep(1); }, typer.open ? Math.max(0, curtain.end - Date.now()) + 5000 : 900 + $('#typetext').textContent.length * 14); }
function typeStep(d) {
  if (!typer.done && d > 0) return typeAll();
  if (typer.open && d > 0 && !isEntry(PASSAGES[S.last.i].paras[0])) return typePara(PASSAGES[S.last.i], S.last.i, 0, true);
  if (typer.ended) return d > 0 ? (NEXT(S.last.i) ? nudge() : theEnd()) : typePara(PASSAGES[S.last.i], S.last.i, S.last.p);
  let i = S.last.i, n = S.last.p + d; const skip = () => PASSAGES[i].paras[n] && /^\*\s\*\s\*$/.test(PASSAGES[i].paras[n]); if (skip()) n += d;
  if (n >= PASSAGES[i].paras.length) { const ti = $('#type-title'); typer.ended = true; typer.auto = false; $('#ty-auto').classList.remove('on'); clearInterval(typer.timer); ti.innerHTML = '<div class="opening ended">' + endHtml(i) + '</div>'; ti.classList.add('on'); Sound.fx('page'); return; } else if (n < 0) { if (!i) return; i--; n = PASSAGES[i].paras.length - 1; }
  typePara(PASSAGES[i], i, n);
}
$('#ty-next').onclick = () => typeStep(1); $('#ty-prev').onclick = () => typeStep(-1);
$('#ty-auto').onclick = e => { typer.auto = !typer.auto; e.currentTarget.classList.toggle('on', typer.auto); if (typer.auto && typer.done) typeStep(1); else if (!typer.auto && typer.done) clearTimeout(typer.timer); };
$('#typeview').addEventListener('click', e => { if (!e.target.closest('button') && !String(getSelection())) typeStep(1); });

/* ----- tombol pembaca ----- */
$('#r-mark').onclick = () => {
  const { i, p } = S.last, k = S.marks.findIndex(m => m.i === i && m.p === p);
  if (k >= 0) { S.marks.splice(k, 1); toast('Bookmark removed', PASSAGES[i].title); } else { S.marks.unshift({ i, p, t: Date.now() }); toast('Bookmark saved', PASSAGES[i].title); }
  $('#r-mark').classList.toggle('on', k < 0); save();
};
$('#r-set').onclick = () => { const s = $('#sheet'); s.innerHTML = '<div class="sheet panel"><div class="ex-top"><h3>Candlelight</h3><button class="ico" type="button" data-x aria-label="Close">' + icon('close') + '</button></div><div class="sheet-in"></div></div>'; drawSettings($('.sheet-in', s)); openOverlay(s); };
$('#r-menu').onclick = () => {
  const s = $('#sheet'); s.innerHTML = '<div class="sheet menu panel"><div class="ex-top"><h3>' + esc(C.title) + '</h3><button class="ico" type="button" data-x aria-label="Close">' + icon('close') + '</button></div><nav>' + TABS.map(t => '<button type="button" class="shine" data-go="' + t[0] + '">' + icon(t[3]) + '<span><b>' + t[1] + '</b><small>' + t[2] + '</small></span></button>').join('') + '<button type="button" class="shine" data-go="title">' + icon('home') + '<span><b>Title Screen</b><small>Save and leave</small></span></button></nav></div>'; openOverlay(s);
};
function theEnd() {
  const z = PASSAGES.length - 1; advance(z, PASSAGES[z].paras.length - 1); S.finished = true; S.done[PASSAGES[z].id] = 1; saveNow(); const m = $('#modal'); Sound.fx('light');
  m.innerHTML = '<div class="endcard"><i class="flame"></i><h2>' + esc(C.title) + '</h2><p>' + esc(C.ending) + '</p><small>' + esc(C.author) + '</small><div class="acts"><button type="button" class="gbtn shine" data-go="names">Book of Names</button><button type="button" class="gbtn" data-go="title">Title Screen</button></div></div>'; openOverlay(m);
}

/* ------------------------------------------------------------
   15. LAPISAN ATAS, PESAN, DAN PAPAN TIK
   ------------------------------------------------------------ */
let lastFocus = null;
function openOverlay(o) { lastFocus = lastFocus || document.activeElement; o.hidden = false; requestAnimationFrame(() => o.classList.add('on')); const f = $('[data-x],.gbtn,.envelope', o); if (f) f.focus({ preventScroll: true }); }
function closeOverlay(o) { if (o.hidden) return; o.classList.remove('on'); o.hidden = true; o.innerHTML = ''; if (!$('.overlay.on') && lastFocus) { if (lastFocus.isConnected) lastFocus.focus({ preventScroll: true }); lastFocus = null; } }
function closeOverlays() { $$('.overlay').forEach(closeOverlay); }
$$('.overlay').forEach(o => o.addEventListener('click', e => { if (e.target === o || e.target.closest('[data-x]')) closeOverlay(o); }));
function ask(title, text, yes, no, fn) {
  const m = $('#modal'); m.innerHTML = '<div class="dialog panel"><h3>' + title + '</h3><p>' + text + '</p><div class="acts"><button type="button" class="gbtn" data-no>' + no + '</button><button type="button" class="gbtn shine" data-yes>' + yes + '</button></div></div>'; openOverlay(m);
  $('[data-no]', m).onclick = () => closeOverlay(m); $('[data-yes]', m).onclick = () => { closeOverlay(m); fn(); };
}
/* kabar kecil di sudut layar. fn = yang terjadi saat diketuk */
const TAPS = [[/^(Relic|Item)/, 'Examine'], [/^Place/, 'See the place'], [/^New in/, 'Meet them'], [/^New details/, 'Read more']];
function toast(title, sub, img, fn, sign) {
  const t = el(fn ? 'button' : 'div', 'toast'), tap = TAPS.find(x => x[0].test(sub)); if (fn) t.type = 'button';
  t.innerHTML = (img ? '<img alt="" src="' + img + '">' : '<i class="sign' + (sign ? ' ' + sign : '') + '">' + (sign ? '' : icon('wheat')) + '</i>') +
    '<span><small>' + esc(sub) + '</small><b>' + esc(title) + '</b>' + (fn ? '<u>' + (tap ? tap[1] : 'Open') + '</u>' : '') + '</span>';
  const box = $('#toasts'); while (box.children.length > 2) box.firstChild.remove(); box.appendChild(t); if (fn) t.onclick = () => { t.remove(); fn(); };
  requestAnimationFrame(() => t.classList.add('on')); setTimeout(() => { t.classList.remove('on'); setTimeout(() => t.remove(), 500); }, fn ? 5500 : 3400);
}
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return; const open = $$('.overlay').filter(o => !o.hidden).pop();
  if (e.key === 'Escape') { if (open) return closeOverlay(open); if (screen === 'person') return go('named'); if (screen === 'realm' && !$('#placecard').hidden) return $('.x', $('#placecard')).click(); if (screen !== 'title') return go(screen === 'reader' ? 'thread' : 'title'); }
  if (/INPUT/.test(e.target.tagName)) return;
  if (e.key === 'm' || e.key === 'M') return toggleMute();
  if (screen === 'title' && !awake) { $('#title').click(); return; }
  if (open || screen !== 'reader') { if (!open && screen === 'person' && /^Arrow(Left|Right)$/.test(e.key)) $$('.pn button')[e.key === 'ArrowRight' ? 1 : 0].click(); return; }
  if (e.key === 'b' || e.key === 'B') return $('#r-mark').click();
  const btn = e.target.closest && e.target.closest('button');
  if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !btn)) { e.preventDefault(); turn(1); }
  if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); turn(-1); }
});
let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (screen === 'reader' && R.mode === 'book') openReader(); if (screen === 'realm') fitMap(true); }, 220); });

/* ------------------------------------------------------------
   16. MULAI
   ------------------------------------------------------------ */
applySettings(); paintMute(); Motes.run();
const h0 = location.hash.slice(1); if (h0 && h0 !== 'title') { awake = true; screen = ''; route = ''; fromHash(); } else show('title');
})();
