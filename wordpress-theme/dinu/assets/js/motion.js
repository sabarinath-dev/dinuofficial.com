/* =====================================================================
   Dinu portfolio — motion & interaction (WordPress theme copy of lib/motion.js)
   Markup comes from the theme templates; content and the Customizer's motion
   settings arrive in window.DINU (inc/assets.php). Changes from the Next.js
   file are marked "WP:".
   initMotion() starts everything and returns a cleanup function. Sections:
   1 helpers + frame loop   6 hero glass shards     11 skills meters
   2 (content: React)          7 nav                   12 contact form
   3 loader                 8 stats count-up        13 liquid button
   4 reveal on scroll       9 projects 3D rail
   5 background + cursor   10 about hanging frame     14 new sections: process line,
                                                         tilt cards, parallax, reading bar
   Every block checks that its elements exist, so the same function runs on
   the home page and on every sub-page (work, blog, contact).
   ===================================================================== */
(function () {
const D = window.DINU || {}, M = D.motion || {};                 // WP: content + motion settings
const SITE = { heroArt: D.heroArt }, PROJECTS = D.projects || [];
const initSkillRail = () => (window.dinuSkillRail ? window.dinuSkillRail() : () => {});

function initMotion() {
let alive = true;
const ac = new AbortController(), observers = [], timers = [];
const on = (t, type, fn, opts) => t.addEventListener(type, fn, { ...(typeof opts === "object" ? opts : {}), signal: ac.signal });
const IO = (cb, opt) => { const o = new IntersectionObserver(cb, opt); observers.push(o); return o; };
const later = (fn, ms) => { const id = setTimeout(() => alive && fn(), ms); timers.push(id); return id; };
const raf = fn => requestAnimationFrame(t => { if (alive) fn(t); });

/* ---------- 1. helpers + one shared frame loop ---------- */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
/* palette comes from the CSS variables in app/globals.css (:root) */
const cssVar = (k, f) => getComputedStyle(document.documentElement).getPropertyValue(k).trim() || f;
const GLOW = cssVar("--glow-rgb", "255,59,59"), ACC = cssVar("--accent-rgb", "225,29,46"), DEEP = cssVar("--deep-rgb", "138,14,24");
const EMBER = cssVar("--ember-rgb", "255,122,69"), TINT = cssVar("--tint-rgb", "255,143,135");
const MONO = cssVar("--font-mono", "ui-monospace, monospace");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches || M.on === false;   // WP: "Motion on" off = reduced motion
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const ptr = { x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0 };
let scrollY = window.scrollY, VW = innerWidth, VH = innerHeight;

const tasks = [];
const onFrame = f => tasks.push(f);
(function tick(t) { scrollY = window.scrollY; for (const f of tasks) f(t); raf(tick); })(performance.now());
on(window, "scroll", () => { scrollY = window.scrollY; }, { passive: true });
on(window, "pointermove", e => {
  ptr.x = e.clientX; ptr.y = e.clientY;
  ptr.nx = e.clientX / innerWidth * 2 - 1; ptr.ny = e.clientY / innerHeight * 2 - 1;
}, { passive: true });

/* style writes are skipped when the value is unchanged */
const setStyle = (el, k, v) => { const c = el._s || (el._s = {}); if (c[k] !== v) { c[k] = v; el.style[k] = v; } };
const setAttr = (el, k, v) => { const c = el._a || (el._a = {}); if (c[k] !== v) { c[k] = v; el.setAttribute(k, v); } };

const resizers = [], measurers = [];
const onResize = f => resizers.push(f), onMeasure = f => measurers.push(f);
const measureAll = () => measurers.forEach(f => f());
let lastW = innerWidth, lastH = innerHeight;
on(window, "resize", () => {
  VW = innerWidth; VH = innerHeight;
  if (VW === lastW && Math.abs(VH - lastH) < 140) return;   // ignore mobile URL-bar jiggle
  lastW = VW; lastH = VH; resizers.forEach(f => f()); measureAll();
}, { passive: true });
on(window, "load", measureAll);
/* where an element sits in the page, measured once (and again when the layout changes) instead of
   calling getBoundingClientRect every frame, which forced a full style recalc after each frame's writes */
const docBox = el => { const r = el.getBoundingClientRect(); return { top: r.top + window.scrollY, h: r.height }; };
const layoutRO = new ResizeObserver(() => alive && measureAll());
layoutRO.observe(document.body); observers.push(layoutRO);

/* ---------- 2. content is rendered by components/Portfolio.jsx ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- 3. loader: emblem draws itself, tagline rises, veil splits into the hero ----------
   The choreography is CSS (app/globals.css, "loader"); this starts it, runs the counter,
   and ends it after DUR ms or as soon as the visitor skips (button, Esc/Enter/Space, click). */
let heroStart = Infinity;
$$("[data-hero]").forEach(el => el.setAttribute("data-reveal", ""));
function showHero() {
  document.body.classList.remove("loading");
  measureAll();
  $$("[data-hero]").forEach((el, i) => { el.style.setProperty("--d", (.12 * i) + "s"); raf(() => raf(() => el.classList.add("in"))); });
  heroStart = performance.now();
}
(function loader() {
  const L = $("#loader");
  let seen = false; try { seen = M.loaderOnce !== false && sessionStorage.getItem("dinu-intro") === "1"; } catch {}
  if (!L || seen || reduce || M.loader === false) { if (L) L.style.display = "none"; showHero(); return; }   // intro plays once per visit
  const pct = $("#ldPct"), bar = $("#ldBar"), DUR = Math.max(800, M.loaderMs || 3000), t0 = performance.now();
  let done = false;
  L.classList.add("play");
  (function step(t) {
    if (done) return;
    const p = clamp((t - t0) / (DUR - 300), 0, 1), e = 1 - Math.pow(1 - p, 2.4);
    pct.textContent = String(Math.round(e * 100)).padStart(3, "0");
    bar.style.transform = `scaleX(${e.toFixed(4)})`;
    if (p < 1) raf(step);
  })(t0);
  const auto = later(exit, DUR);
  on($("#ldSkip"), "click", e => { e.stopPropagation(); exit(); });
  on(L, "click", () => exit());
  on(window, "keydown", e => { if (!done && ["Escape", "Enter", " "].includes(e.key)) { e.preventDefault(); exit(); } });
  function exit() {
    if (done) return; done = true; clearTimeout(auto);
    try { sessionStorage.setItem("dinu-intro", "1"); } catch {}
    L.classList.add("out");
    document.body.classList.remove("loading");
    measureAll();
    later(showHero, 380);                                  // shards fly in as the veil parts
    later(() => { L.style.display = "none"; }, 1500);
  }
})();

/* ---------- 4. reveal on scroll ---------- */
const revealIO = IO(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const t = e.target;
  if (t.hasAttribute("data-reveal")) t.classList.add("in");
  if (t._rv) t._rv.forEach(c => c.classList.add("in"));
  revealIO.unobserve(t);
}), { threshold: .15, rootMargin: "0px 0px -6% 0px" });
/* wire() hooks up any element that needs motion; it runs now and again for
   elements React adds later (blog filter, testimonial slides...) */
const wired = new WeakMap(), wirers = [];          // per-run, so a re-run (dev / hot reload) wires again
const onWire = (sel, fn) => wirers.push([sel, fn]);
function wire(root) {
  wirers.forEach(([sel, fn], k) => {
    const list = root.matches?.(sel) ? [root] : [];
    root.querySelectorAll?.(sel).forEach(el => list.push(el));
    list.forEach(el => { let done = wired.get(el); if (!done) wired.set(el, done = new Set()); if (done.has(k)) return; done.add(k); fn(el); });
  });
}
/* clip-path reveals (fully clipped before they show) can't be seen by the observer, so watch their parent */
const CLIPPED = ".h2, .about-h, .toolkit h3, .art-body h2, .faq-list>div, .cs-quote";
onWire("[data-reveal]:not([data-hero])", el => {
  if (M.reveal === false) { el.classList.add("in"); if (el.matches(CLIPPED) && el.parentElement) el.parentElement.classList.add("in"); return; }   // WP: reveal off
  if (!reduce && el.matches(CLIPPED) && el.parentElement) { const p = el.parentElement; (p._rv || (p._rv = [])).push(el); revealIO.observe(p); }
  else revealIO.observe(el);
});

/* ---------- 5a. background: particles drifting toward the viewer ---------- */
if (M.particles !== false) (function particles() {                // WP: can be switched off
  const cv = $("#particles"), cx = cv.getContext("2d");
  let pts = [], W = 1, H = 1, lastT = 0, lastSY = scrollY;
  const respawn = (p, far) => { p.X = Math.random() * 2 - 1; p.Y = Math.random() * 2 - 1; p.Z = far ? .92 + Math.random() * .2 : .08 + Math.random() * .95; };
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(clamp(W * H / 7500, 70, 210) * (M.particleK > 0 ? M.particleK : 1));
    pts = Array.from({ length: n }, () => {
      const k = Math.random(), tier = k < .62 ? 0 : k < .9 ? 1 : 2;
      const p = { tier, r: tier === 0 ? .9 + Math.random() * 1.1 : tier === 1 ? 2.2 + Math.random() * 2.6 : 7 + Math.random() * 7,
        sp: .0006 + Math.random() * .0012, tw: Math.random() * 6.28, ts: .01 + Math.random() * .02, a: tier === 2 ? .16 + Math.random() * .16 : .6 + Math.random() * .4 };
      respawn(p, false); return p;
    });
  }
  size(); onResize(size);
  /* each glow is pre-drawn once into a sprite and stamped with drawImage + globalAlpha:
     the same gradients as before, without building 70-210 gradients every frame */
  const SPR = 128;
  const sprite = (stops, r0) => {
    const c = document.createElement("canvas"); c.width = c.height = SPR * 2; const g2 = c.getContext("2d");
    const g = g2.createRadialGradient(SPR, SPR, r0 * SPR, SPR, SPR, SPR); stops.forEach(([o, col]) => g.addColorStop(o, col));
    g2.fillStyle = g; g2.beginPath(); g2.arc(SPR, SPR, SPR, 0, 6.2832); g2.fill(); return c;
  };
  const dot = c0 => sprite([[0, `rgba(${c0},1)`], [.22, `rgba(${GLOW},.75)`], [1, `rgba(${ACC},0)`]], 0);
  const SPRITES = { s0: dot("255,170,160"), s1: dot("255,150,140"), s1e: dot(EMBER),
    s2: sprite([[0, `rgba(${GLOW},.5)`], [.82, `rgba(${ACC},.8)`], [1, `rgba(${ACC},0)`]], .15) };
  function draw(now) {
    const dt = Math.min((now - lastT) / 16.7 || 1, 3); lastT = now;
    const dsy = Math.abs(scrollY - lastSY); lastSY = scrollY;           // scrolling pushes particles faster
    const ox = W / 2 - ptr.nx * 26, oy = H / 2 - ptr.ny * 18, F = Math.max(W, H) * .52;
    cx.clearRect(0, 0, W, H); cx.globalCompositeOperation = "lighter";
    for (const p of pts) {
      p.Z -= p.sp * dt + dsy * .00035; p.tw += p.ts;
      if (p.Z < .07) respawn(p, true);
      const s = 1 / p.Z, x = ox + p.X * F * s * .55, y = oy + p.Y * F * s * .55;
      if (x < -80 || x > W + 80 || y < -80 || y > H + 80) { respawn(p, true); continue; }
      const fade = clamp((1.05 - p.Z) / .25, 0, 1) * clamp((p.Z - .07) / .12, 0, 1);
      const a = p.a * fade * (.75 + .25 * Math.sin(p.tw));
      if (a < .005) continue;
      const R = Math.min(p.r * Math.pow(s, .95), p.tier === 2 ? 90 : 42);
      const RR = p.tier === 2 ? R : R * (p.tier ? 3.2 : 2.8);
      cx.globalAlpha = Math.min(a, 1);
      cx.drawImage(p.tier === 2 ? SPRITES.s2 : p.tier === 0 ? SPRITES.s0 : p.sp > .0015 ? SPRITES.s1e : SPRITES.s1, x - RR, y - RR, RR * 2, RR * 2);
    }
    cx.globalAlpha = 1;
  }
  if (reduce) draw(performance.now()); else onFrame(draw);
})();

/* ---------- 5b. cursor: sparks, lightning flickers, short trail, glow, click ripple ---------- */
if (fine && !reduce && M.cursor !== false) (function cursor() {
  const cv = $("#cursorFx"), cx = cv.getContext("2d"), rnd = Math.random;
  const sparks = Array.from({ length: 160 }, () => ({ life: 0 })), bolts = Array.from({ length: 24 }, () => ({ life: 0, pts: [] })), trail = [];
  let si = 0, bi = 0, mx = -1e4, my = -1e4, lx = -1e4, ly = -1e4, energy = 0, glow = 0, running = false, last = 0, dpr = 1;
  const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr); };
  size(); onResize(size);
  function addSpark(x, y, dx, dy, e) {
    const p = sparks[si]; si = (si + 1) % sparks.length;
    const a = Math.atan2(dy, dx) + Math.PI + (rnd() - .5) * 2.6, v = .05 + rnd() * .25 * (.5 + e);
    Object.assign(p, { x, y, vx: Math.cos(a) * v + dx * .02, vy: Math.sin(a) * v + dy * .02, size: .6 + rnd() * 1.6, hot: rnd() < .15 });
    p.max = p.life = 250 + rnd() * 400;
  }
  function addBolt(x, y, e, big) {
    const b = bolts[bi]; bi = (bi + 1) % bolts.length;
    const n = 4 + (rnd() * 4 | 0), len = (10 + rnd() * 28) * (big ? 1.8 : 1) * (.6 + e * .6), ang = rnd() * 6.2832;
    b.pts = [x, y]; let px = x, py = y;
    for (let i = 0; i < n; i++) { const a = ang + (rnd() - .5) * 1.1; px += Math.cos(a) * len / n; py += Math.sin(a) * len / n; b.pts.push(px, py); }
    b.max = b.life = big ? 160 : 70 + rnd() * 80; b.width = big ? 1.6 : .6 + rnd() * .8; b.big = big;
  }
  const start = () => { if (!running) { running = true; last = performance.now(); raf(frame); } };
  on(window, "pointermove", e => {
    if (e.pointerType !== "mouse") return;
    mx = e.clientX; my = e.clientY; if (lx < -999) { lx = mx; ly = my; }
    const dx = mx - lx, dy = my - ly, d = Math.hypot(dx, dy), now = performance.now();
    energy = Math.min(1.5, energy * .6 + d / 40);
    trail.push({ x: mx, y: my, t: now }); if (trail.length > 14) trail.shift();
    const n = Math.min(8, Math.floor(d / 6) + (rnd() < .4 ? 1 : 0));
    for (let i = 0; i < n; i++) { const f = rnd(); addSpark(lx + dx * f, ly + dy * f, dx, dy, energy); }
    if (rnd() < .15 + energy * .4) addBolt(mx, my, energy, false);
    if (d > 45 && rnd() < .25) addBolt(mx, my, energy, true);
    glow = Math.min(1, glow + d / 120); lx = mx; ly = my; start();
  }, { passive: true });
  window.sparkBurst = (x, y, n = 24) => {
    for (let i = 0; i < n; i++) { const a = rnd() * 6.2832, v = .1 + rnd() * .4, p = sparks[si]; si = (si + 1) % sparks.length;
      Object.assign(p, { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, size: .8 + rnd() * 1.8, hot: rnd() < .3 }); p.max = p.life = 300 + rnd() * 500; }
    for (let i = 0; i < 6; i++) addBolt(x, y, 1.2, true);
    glow = 1; start();
  };
  on(window, "pointerdown", e => {
    if (e.pointerType !== "mouse") return;
    const r = document.createElement("span"); r.className = "ripple"; r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px";
    document.body.appendChild(r); later(() => r.remove(), 600);
  }, { passive: true });
  function frame(now) {
    const dt = Math.min(48, now - last); last = now;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, innerWidth, innerHeight); cx.globalCompositeOperation = "lighter";
    let live = false;
    glow *= Math.pow(.992, dt);
    if (glow > .02) { live = true; const g = cx.createRadialGradient(mx, my, 0, mx, my, 70);
      g.addColorStop(0, `rgba(${ACC},${.16 * glow})`); g.addColorStop(1, `rgba(${ACC},0)`); cx.fillStyle = g; cx.fillRect(mx - 70, my - 70, 140, 140); }
    while (trail.length && now - trail[0].t > 220) trail.shift();
    if (trail.length > 1) { live = true; cx.lineCap = "round";
      for (let i = 1; i < trail.length; i++) { const r = 1 - (now - trail[i].t) / 220;
        cx.beginPath(); cx.moveTo(trail[i - 1].x, trail[i - 1].y); cx.lineTo(trail[i].x, trail[i].y);
        cx.strokeStyle = `rgba(${DEEP},${r * .6})`; cx.lineWidth = 3 * r; cx.stroke();
        cx.strokeStyle = `rgba(${GLOW},${r * .5})`; cx.lineWidth = .8 * r; cx.stroke(); } }
    for (const b of bolts) { if (b.life <= 0) continue; b.life -= dt; live = true;
      const r = Math.max(0, b.life / b.max) * (rnd() < .25 ? .4 : 1);           // flicker
      cx.beginPath(); cx.moveTo(b.pts[0], b.pts[1]); for (let i = 2; i < b.pts.length; i += 2) cx.lineTo(b.pts[i], b.pts[i + 1]);
      cx.shadowBlur = b.big ? 14 : 8; cx.shadowColor = `rgba(${ACC},.35)`; cx.strokeStyle = `rgba(${GLOW},${r * .85})`; cx.lineWidth = b.width * 2; cx.stroke();
      cx.shadowBlur = 0; cx.strokeStyle = `rgba(255,255,255,${r * (b.big ? .8 : .45)})`; cx.lineWidth = b.width * .5; cx.stroke(); }
    const damp = Math.pow(.985, dt / 16.7);
    for (const p of sparks) { if (p.life <= 0) continue; p.life -= dt; live = true;
      const r = Math.max(0, p.life / p.max), ox = p.x, oy = p.y; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= damp; p.vy *= damp;
      cx.strokeStyle = p.hot ? `rgba(255,255,255,${r * .9})` : `rgba(${p.size % 1 < .3 ? EMBER : GLOW},${r * .9})`; cx.lineWidth = p.size * r;
      cx.beginPath(); cx.moveTo(ox - p.vx * 18, oy - p.vy * 18); cx.lineTo(p.x, p.y); cx.stroke(); }
    energy *= Math.pow(.95, dt / 16);
    if (live) raf(frame); else { running = false; cx.clearRect(0, 0, innerWidth, innerHeight); }
  }
})();

/* ---------- 6. hero: banner cut into glass shards ----------
   Shards fly in after the loader, tilt toward the pointer, glint where the light hits,
   can be dragged (they spring back), and break apart in 3D as you scroll down. */
const SHARD_CUTS = [                          // polygons in % of banner (x, y); neighbours share edges
  [[0, 0], [22, 0], [45, 60], [33, 100], [0, 100]],
  [[22, 0], [52, 0], [69, 46], [45, 60]],
  [[52, 0], [80, 0], [69, 46]],
  [[80, 0], [100, 0], [100, 100], [85, 100], [69, 46]],
  [[45, 60], [69, 46], [85, 100], [33, 100]],
];
/* phones: the banner is a tall poster cropped around Dinu, so it gets its own cut.
   The cracks run either side of his face; the same five shards, the same motion. */
const SHARD_CUTS_TALL = [
  [[0, 0], [20, 0], [24, 50], [14, 100], [0, 100]],
  [[20, 0], [84, 0], [78, 42], [24, 50]],
  [[84, 0], [100, 0], [100, 28], [78, 42]],
  [[100, 28], [100, 100], [68, 100], [78, 42]],
  [[24, 50], [78, 42], [68, 100], [14, 100]],
];
const ART_W = D.heroW || 1775, ART_H = D.heroH || 785, ART_FOCUS = (D.heroFocus || 1235) / ART_W;   // WP: from Dinu Site > Images   // hero art size and where Dinu's face is in it (x)
const SHARD_GAP = M.shardGap >= 0 ? M.shardGap : 5;                         // px each shard is inset at rest -> visible crack = 2 x this
const banner = $("#banner"), heroCopy = $("#heroCopy"), hero = $("#hero"), stage = $(".stage");
const shards = [];
function roundPoly(pts, r) {
  let d = ""; const n = pts.length;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n];
    const a = [p0[0] - p1[0], p0[1] - p1[1]], b = [p2[0] - p1[0], p2[1] - p1[1]];
    const la = Math.hypot(...a), lb = Math.hypot(...b), rr = Math.min(r, la / 2.2, lb / 2.2);
    const s = [p1[0] + a[0] / la * rr, p1[1] + a[1] / la * rr], e = [p1[0] + b[0] / lb * rr, p1[1] + b[1] / lb * rr];
    d += `${i ? "L" : "M"}${s[0].toFixed(1)} ${s[1].toFixed(1)}Q${p1[0].toFixed(1)} ${p1[1].toFixed(1)} ${e[0].toFixed(1)} ${e[1].toFixed(1)}`;
  }
  return d + "Z";
}
function shrinkPoly(pts, g) {                  // offset every edge inward by g px
  const n = pts.length; let area = 0;
  for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; area += a[0] * b[1] - b[0] * a[1]; }
  const sg = area > 0 ? 1 : -1;
  const edges = pts.map((a, i) => { const b = pts[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l * sg, ny = dx / l * sg;
    return [[a[0] + nx * g, a[1] + ny * g], [b[0] + nx * g, b[1] + ny * g]]; });
  return edges.map((e2, i) => {
    const e1 = edges[(i - 1 + n) % n], d1 = [e1[1][0] - e1[0][0], e1[1][1] - e1[0][1]], d2 = [e2[1][0] - e2[0][0], e2[1][1] - e2[0][1]];
    const den = d1[0] * d2[1] - d1[1] * d2[0]; if (Math.abs(den) < 1e-6) return e2[0];
    const t = ((e2[0][0] - e1[0][0]) * d2[1] - (e2[0][1] - e1[0][1]) * d2[0]) / den;
    return [e1[0][0] + d1[0] * t, e1[0][1] + d1[1] * t];
  });
}
function buildShards() {
  shards.forEach(s => s.el.remove()); shards.length = 0;
  const W = banner.offsetWidth, H = banner.offsetHeight, small = innerWidth < 768, NS = "http://www.w3.org/2000/svg";
  /* the art keeps its own aspect: on a wide banner it fills it, on a tall poster it is
     scaled to the poster's height and slid so Dinu sits in the middle */
  const tall = small || H > W * .9, iw = tall ? H * ART_W / ART_H : W, ih = tall ? H : W * ART_H / ART_W;
  const ix = tall ? clamp(W / 2 - iw * ART_FOCUS, W - iw, 0) : 0, iy = tall ? 0 : (H - ih) / 2;
  const art = tall ? `x="${ix.toFixed(1)}" y="${iy.toFixed(1)}" width="${iw.toFixed(1)}" height="${ih.toFixed(1)}"` : `x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice"`;
  (tall ? SHARD_CUTS_TALL : SHARD_CUTS).forEach((cut, i) => {
    const pts = shrinkPoly(cut.map(([x, y]) => [x / 100 * W, y / 100 * H]), small ? SHARD_GAP * .7 : SHARD_GAP);
    const d = roundPoly(pts, small ? 14 : 22), d2 = roundPoly(shrinkPoly(pts, small ? 2.5 : 3.5), small ? 10 : 18);
    const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    const id = "sh" + i, svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "shard"); svg.setAttribute("width", W); svg.setAttribute("height", H); svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.style.transformOrigin = `${cx}px ${cy}px`;
    svg.innerHTML = `<defs>
      <clipPath id="${id}c"><path d="${d}"/></clipPath>
      <linearGradient id="${id}e" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity=".08"/><stop offset=".7" stop-color="rgb(${GLOW})" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></linearGradient>
      <linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${i === 1 || i === 2 ? .22 : .1}"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".85" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#ff6070" stop-opacity=".08"/></linearGradient>
      <linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".18" stop-color="#fff" stop-opacity=".34"/><stop offset=".5" stop-color="#FFE3D6" stop-opacity=".1"/><stop offset=".82" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <radialGradient id="${id}r" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="${Math.round(Math.max(W, H) * .3)}"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#fff" stop-opacity=".85"/><stop offset=".6" stop-color="rgb(${EMBER})" stop-opacity=".4"/><stop offset="1" stop-color="rgb(${GLOW})" stop-opacity="0"/></radialGradient>
      <filter id="${id}f" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000" flood-opacity=".7"/></filter>
    </defs>
    <path d="${d}" fill="#0a0608" filter="url(#${id}f)"/>
    <g clip-path="url(#${id}c)">
      <image href="${esc(SITE.heroArt)}" ${art}/>
      <rect class="sheen" x="${-W}" y="0" width="${W * 3}" height="${H}" fill="url(#${id}s)"/>
      <rect class="glint" x="0" y="0" width="${W}" height="${H}" fill="url(#${id}g)" opacity="0" style="mix-blend-mode:screen"/>
    </g>
    <path d="${d}" fill="none" stroke="url(#${id}e)" stroke-width="1.4"/>
    <path d="${d}" fill="none" stroke="rgb(${GLOW})" stroke-opacity=".12" stroke-width="4" style="filter:blur(3px)"/>
    <path class="caR" d="${d}" fill="none" stroke="rgb(${GLOW})" stroke-width="1.1" opacity="0" transform="translate(-1 0)" style="mix-blend-mode:screen"/>
    <path class="caB" d="${d}" fill="none" stroke="#38d0ff" stroke-width="1.1" opacity="0" transform="translate(1 0)" style="mix-blend-mode:screen"/>
    <path class="bevel" d="${d2}" fill="none" stroke="url(#${id}r)" stroke-width="1" opacity="0"/>
    <path class="rimGlow" d="${d}" fill="none" stroke="url(#${id}r)" stroke-width="8" stroke-linejoin="round" opacity="0" style="filter:blur(5px)"/>
    <path class="rim" d="${d}" fill="none" stroke="url(#${id}r)" stroke-width="2.4" stroke-linejoin="round" opacity="0"/>
    <path class="hit" d="${d}" fill="transparent"/>`;
    banner.insertBefore(svg, banner.firstChild);
    const seed = (i * .37 + .21) % 1, rx = cx / W - .5, ry = cy / H - .5;
    const s = { el: svg, i, rx, ry, px: cx, py: cy, pts, W, H, dx: 0, dy: 0, vx: 0, vy: 0, drag: false, ox: 0, oy: 0, hover: false, hv: 0, gx: W / 2, gy: H / 2, ux: -.6, uy: -.8,
      fly: { x: rx * 900 + (seed - .5) * 200, y: ry * 500 + (seed - .5) * 120, rz: (seed - .5) * 40, ry: rx * -50, rx: ry * 40, z: 150 + seed * 350 },
      sheen: svg.querySelector(".sheen"), glint: svg.querySelector(".glint"), rim: svg.querySelector(".rim"), rimGlow: svg.querySelector(".rimGlow"),
      bevel: svg.querySelector(".bevel"), caR: svg.querySelector(".caR"), caB: svg.querySelector(".caB"),
      gLin: svg.querySelector(`#${id}g`), gRad: svg.querySelector(`#${id}r`) };
    shards.push(s);
    const hit = svg.querySelector(".hit");
    on(hit, "pointerenter", () => s.hover = true);
    on(hit, "pointerleave", () => s.hover = false);
    on(hit, "pointerdown", e => { s.drag = true; s.ox = e.clientX - s.dx; s.oy = e.clientY - s.dy; hit.setPointerCapture(e.pointerId); svg.classList.add("dragging"); });
    on(hit, "pointermove", e => { if (!s.drag) return; const nx = e.clientX - s.ox, ny = e.clientY - s.oy; s.vx = nx - s.dx; s.vy = ny - s.dy; s.dx = nx; s.dy = ny; });
    const up = () => { s.drag = false; svg.classList.remove("dragging"); };
    on(hit, "pointerup", up); on(hit, "pointercancel", up);
  });
}
if (banner) {
buildShards();
let shardT; onResize(() => { clearTimeout(shardT); shardT = later(buildShards, 150); });

let heroVis = true, heroH = hero.offsetHeight, bL = 0, bT = 0, bBox = { left: 0, top: 0 }, split = 0, lastHT = 0;
const tilt = { x: 0, y: 0 };
IO(es => { heroVis = es[0].isIntersecting; setStyle(stage, "visibility", heroVis ? "" : "hidden"); }, { rootMargin: "600px 0px" }).observe(hero);
const measureBanner = () => { const r = banner.getBoundingClientRect(); bBox = { left: r.left, top: r.top + window.scrollY }; };
measureBanner();
onMeasure(() => { heroH = hero.offsetHeight; measureBanner(); });
onFrame(t => {
  if (!heroVis) { lastHT = t; return; }
  bL = bBox.left; bT = bBox.top - scrollY;                         // cached: no layout read inside the frame
  const dt = clamp((t - lastHT) / 1000, 0, .05); lastHT = t;
  const TILT = M.heroTilt >= 0 ? M.heroTilt : 6, SCATTER = M.scatter > 0 ? M.scatter : 1.8, SPRING = M.spring > 0 ? M.spring : .07;   // WP
  const target = clamp(scrollY / heroH, 0, 1.2);                  // scroll progress, followed with inertia
  split += (target - split) * (1 - Math.exp(-dt * 5.5)); if (Math.abs(target - split) < .0004) split = target;
  tilt.x = lerp(tilt.x, ptr.nx, .05); tilt.y = lerp(tilt.y, ptr.ny, .05);
  const intro = clamp((t - heroStart) / 1500, 0, 1), ie = 1 - Math.pow(1 - intro, 3), enter = 1 - ie;
  setStyle(banner, "transform", `rotateY(${(tilt.x * TILT).toFixed(3)}deg) rotateX(${(-tilt.y * TILT * 5 / 6).toFixed(3)}deg)`);
  for (const s of shards) {
    const ps = Math.max(split - s.i * .035, 0), k = SCATTER * (ps < 1 ? ps * ps * (3 - 2 * ps) : 1 + (ps - 1) * .6);   // staggered smoothstep
    if (!s.drag) { s.vx += -s.dx * SPRING; s.vy += -s.dy * SPRING; s.vx *= .82; s.vy *= .82; s.dx += s.vx; s.dy += s.vy; }      // spring back
    const f = s.fly, bob = Math.sin(t / 1000 * 1.1 + s.i * 1.7) * 3, sep = 6 + Math.abs(s.vx) * .4;
    const tx = s.dx + f.x * k + s.rx * enter * 700 + tilt.x * s.rx * 14;
    const ty = s.dy + f.y * k + bob + s.ry * enter * 300 + tilt.y * s.ry * 10;
    const tz = s.i * sep + f.z * k - enter * 500;
    const rz = f.rz * (k + enter * .6) + s.vx * .12, ry = f.ry * (k + enter * .4) + s.vx * .25, rx = f.rx * (k + enter * .4) - s.vy * .25;
    setStyle(s.el, "transform", `translate3d(${tx.toFixed(2)}px,${ty.toFixed(2)}px,${tz.toFixed(2)}px) rotateZ(${rz.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) rotateX(${rx.toFixed(3)}deg)`);
    setStyle(s.el, "opacity", clamp(ie * 1.2 * (1.1 - ps * .9), 0, 1).toFixed(4));
    /* light: glint enters from the side nearest the pointer, rim lights up on hover */
    const lx = ptr.x - bL - s.dx, ly = ptr.y - bT - s.dy;
    s.gx = lerp(s.gx, lx, .2); s.gy = lerp(s.gy, ly, .2); s.hv = lerp(s.hv, s.hover || s.drag ? 1 : 0, .1);
    let vx = s.gx - s.px, vy = s.gy - s.py; const vl = Math.hypot(vx, vy);
    if (vl < 10) { vx = -.6; vy = -.8; } else { vx /= vl; vy /= vl; }
    s.ux = lerp(s.ux, vx, .12); s.uy = lerp(s.uy, vy, .12);
    const ul = Math.hypot(s.ux, s.uy) || 1, ux = s.ux / ul, uy = s.uy / ul;
    let ext = 1; for (const p of s.pts) ext = Math.max(ext, (p[0] - s.px) * ux + (p[1] - s.py) * uy);
    setAttr(s.gLin, "x1", (s.px + ux * ext).toFixed(2)); setAttr(s.gLin, "y1", (s.py + uy * ext).toFixed(2));
    setAttr(s.gLin, "x2", (s.px - ux * ext * .15).toFixed(2)); setAttr(s.gLin, "y2", (s.py - uy * ext * .15).toFixed(2));
    const near = clamp(1 - Math.hypot(lx - s.px, ly - s.py) / (s.W * .5), 0, 1);
    setAttr(s.glint, "opacity", clamp(.3 + s.hv * .7 + near * .3, 0, 1).toFixed(4));
    setAttr(s.gRad, "cx", s.gx.toFixed(2)); setAttr(s.gRad, "cy", s.gy.toFixed(2));
    const ro = clamp(s.hv * .9 + near * .4, 0, 1);
    setAttr(s.rim, "opacity", ro.toFixed(4)); setAttr(s.rimGlow, "opacity", (ro * .6).toFixed(4)); setAttr(s.bevel, "opacity", (ro * .6).toFixed(4));
    setAttr(s.caR, "opacity", (s.hv * .3).toFixed(4)); setAttr(s.caB, "opacity", (s.hv * .3).toFixed(4));
    setAttr(s.sheen, "transform", `translate(${((tilt.x * .5 + .1) * s.W * .6).toFixed(2)} 0)`);
  }
  const cp = clamp(split * 1.4, 0, 1);                               // copy slides off as you scroll
  setStyle(heroCopy, "transform", `translate3d(${(-cp * 120).toFixed(2)}px,${(-cp * 40).toFixed(2)}px,${(40 + cp * 90).toFixed(2)}px)`);
  setStyle(heroCopy, "opacity", (1 - cp).toFixed(4));
});
}

/* ---------- 7. nav: hide on scroll down, highlight current section ---------- */
(function nav() {
  const el = $("#nav"), links = $$(".links a").filter(a => a.getAttribute("href").startsWith("#"));
  const secs = links.map(a => a.getAttribute("href").slice(1)).concat("contact").map(id => ({ id, el: document.getElementById(id), top: 0 })).filter(s => s.el);
  if (!el) return;
  const measure = () => secs.forEach(s => s.top = s.el.getBoundingClientRect().top + scrollY);
  measure(); onMeasure(measure);
  let ly = scrollY, hidden = false, cur = null;
  onFrame(() => {
    const y = scrollY; if (y === ly) return;
    const h = y > ly && y > 300 && !el.hasAttribute("data-open"); ly = y;
    if (h !== hidden) { hidden = h; el.classList.toggle("hide", h); }
    let c = ""; for (const s of secs) if (s.top - y < VH * .4) c = s.id;
    if (c !== cur && links.length) { cur = c; links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + c)); }
  });
})();

/* ---------- 8. stats count-up + spotlight that follows the pointer ---------- */
const countIO = IO(es => es.forEach(e => {
  if (!e.isIntersecting) return; countIO.unobserve(e.target);
  const el = e.target, to = +el.dataset.count, t0 = performance.now();
  (function f(t) { const p = clamp((t - t0) / 1800, 0, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))); if (p < 1) raf(f); })(t0);
}), { threshold: .6 });
onWire("[data-count]", el => countIO.observe(el));
function spotlight(el) {
  on(el, "pointermove", e => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", Math.round(e.clientX - r.left) + "px");
    el.style.setProperty("--my", Math.round(e.clientY - r.top) + "px");
  }, { passive: true });
}
onWire(".stat, .card", spotlight);

/* ---------- 9. projects: cards ride a curved 3D rail past the camera, then settle into a grid ---------- */
(function projects() {
  const world = $("#pWorld"), scene = $("#pScene"), sec = $("#projects"), tip = $("#pTip"), prog = $("#pProg");
  if (!world) return;
  const FOV = 42, CAM_Z = 9, CARD_W = 3.4, AR = 16 / 9, GAP = .13, RAIL_LEN = 1.7, FLY_LEN = .35, HOLD = .12;
  const RAIL_WIDE = [[0, 3, -60], [-10, 2, -34], [-12, .5, -14], [-7, -.4, -1], [0, -.8, 3.2], [7, -.4, -1], [12, .6, -12], [9, 1.6, -26], [2, 2.2, -34]];
  const RAIL_NARROW = [[0, 3, -50], [-4, 1.5, -26], [-3.5, 0, -8], [0, -.6, 2.5], [3.5, 0, -8], [4, 1.5, -24], [1, 2.4, -32]];
  const N = PROJECTS.length, SPAN = RAIL_LEN + FLY_LEN + (N - 1) * GAP + HOLD;
  const sat = x => clamp(x, 0, 1), easeIO = e => e < .5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2;

  /* Catmull-Rom spline through the rail points, resampled to even spacing */
  let rail = [];
  function cr(P, t) {
    const n = P.length - 1, f = t * n, i = Math.min(Math.floor(f), n - 1), u = f - i;
    const p0 = P[Math.max(i - 1, 0)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(i + 2, n)];
    return [0, 1, 2].map(k => .5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u * u + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * u * u * u));
  }
  function buildRail() {
    const P = innerWidth <= 768 ? RAIL_NARROW : RAIL_WIDE, S = 1200, raw = [], len = [0];
    for (let i = 0; i <= S; i++) raw.push(cr(P, i / S));
    for (let i = 1; i <= S; i++) len[i] = len[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1], raw[i][2] - raw[i - 1][2]);
    rail = []; let j = 0;
    for (let i = 0; i <= 400; i++) {
      const target = len[S] * i / 400; while (j < S - 1 && len[j + 1] < target) j++;
      const f = (target - len[j]) / ((len[j + 1] - len[j]) || 1);
      rail.push(raw[j].map((v, k) => v + (raw[j + 1][k] - v) * f));
    }
  }
  function railAt(u) {
    const r = sat(u) * 400, i = Math.min(Math.floor(r), 399), f = r - i, A = rail[i], B = rail[i + 1];
    const a = rail[Math.max(0, i - 1)], b = rail[Math.min(400, i + 2)];
    return { p: A.map((v, k) => v + (B[k] - v) * f), t: [b[0] - a[0], b[1] - a[1], b[2] - a[2]] };
  }

  const cards = PROJECTS.map((p, i) => {
    const el = document.createElement("a"); el.className = "p-card"; el.href = p.url || "/work/" + p.slug;
    el.setAttribute("aria-label", p.title + " — case study");
    const face = `<div class="thumb" style="background-image:url('${esc(p.img)}')"></div><div class="shade"></div>
      <span class="cat chip">${esc(p.cat)}</span>
      <span class="go chip"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
      <span class="lbl">${esc(p.title)}</span>`;
    el.innerHTML = `<div class="face">${face}</div><div class="face back">${face}</div>`;
    el.style.opacity = 0; world.appendChild(el);
    const c = { el, i, hover: 0, hv: 0 };
    on(el, "pointerenter", () => { c.hv = 1; tip.querySelector(".c").textContent = p.cat; tip.querySelector(".t").textContent = p.title; tip.querySelector(".s").textContent = p.sub; tip.style.opacity = 1; });
    on(el, "pointerleave", () => { c.hv = 0; tip.style.opacity = 0; });
    on(el, "pointermove", e => tip.style.transform = `translate(${e.clientX + 18}px,${e.clientY + 18}px)`, { passive: true });
    return c;
  });

  let K = 100, cells = [], cellH = 1, secTop = 0, secH = 0;
  function layout() {
    const vw = scene.clientWidth || innerWidth, vh = scene.clientHeight || innerHeight, asp = vw / vh;
    const d = vh / 2 / Math.tan(FOV / 2 * Math.PI / 180); K = d / CAM_Z;          // px per world unit at z = 0
    scene.style.perspective = d + "px";
    const w0 = CARD_W * K, h0 = w0 / AR;
    cards.forEach(c => { Object.assign(c.el.style, { width: w0 + "px", height: h0 + "px", margin: `${-h0 / 2}px 0 0 ${-w0 / 2}px` }); c.el.style.setProperty("--r", (.07 * h0) + "px"); });
    /* final grid, in world units, below the heading */
    const viewH = 2 * CAM_Z * Math.tan(FOV / 2 * Math.PI / 180), viewW = viewH * asp, cols = asp < .8 ? 2 : 3, rows = Math.ceil(N / cols);
    const top = viewH * (asp < .8 ? .34 : .4), avail = viewH - top - viewH * .04, gap = Math.min(viewW, viewH) * .025;
    let cw = Math.max(Math.min((viewW * .92 - gap * (cols - 1)) / cols, (avail - gap * (rows - 1)) / rows * AR), .5);
    const ch = cw / AR, tw = cols * cw + (cols - 1) * gap, th = rows * ch + (rows - 1) * gap, y0 = viewH / 2 - top - (avail - th) / 2;
    cellH = ch;
    cells = cards.map((c, i) => { const col = i % cols, row = Math.floor(i / cols);
      return { x: -tw / 2 + cw / 2 + col * (cw + gap), y: y0 - ch / 2 - row * (ch + gap), side: cols > 1 && col === 0 ? -1 : +(cols > 1 && col === cols - 1), vert: row === 0 ? 1 : row === rows - 1 ? -1 : 0 }; });
    buildRail();
  }
  const measure = () => { secTop = sec.getBoundingClientRect().top + scrollY; secH = sec.offsetHeight; };
  const relayout = () => { layout(); measure(); };
  relayout(); onResize(relayout); onMeasure(measure); on(window, "load", relayout);

  const baseH = CARD_W / AR;
  let D = 0, last = performance.now();
  onFrame(now => {
    const dt = Math.min((now - last) / 1000, .05) || .016; last = now;
    const rTop = secTop - scrollY, run = secH - VH, E = run > 0 ? sat(-rTop / run) : 0;
    D += (E - D) * (1 - Math.exp(-(M.railEase > 0 ? M.railEase : 7) * dt)); if (Math.abs(E - D) < 1e-5) D = E;       // smoothed progress
    setStyle(prog, "width", (D * 100).toFixed(3) + "%");
    if (rTop + secH <= 0 || rTop >= VH) return;
    for (const c of cards) {
      const r = sat(D) * SPAN - c.i * GAP, onRail = sat(r / RAIL_LEN), fly = sat((r - RAIL_LEN) / FLY_LEN), op = r <= 0 ? 0 : Math.min(1, r / .12);
      const g = railAt(onRail);
      /* card faces the camera side, turned perpendicular to the rail direction */
      let tx = g.t[0], tz = g.t[2]; if (Math.hypot(tx, tz) < 1e-2) { tx = 1; tz = 0; }
      let nx = -tz, nz = tx; if (nz < 0) { nx = -nx; nz = -nz; }
      let yaw = Math.atan2(nx, nz), roll = 0, pos = g.p, sc = baseH;
      if (fly > 0) {                                                       // curve from rail end into grid cell
        const cell = cells[c.i], t = easeIO(fly), n = 1 - t, end = railAt(1).p;
        const mid = [cell.x + cell.side * cellH * AR * .9, cell.y + cell.vert * cellH * 1.6, 1.2], dst = [cell.x, cell.y, 0];
        pos = [0, 1, 2].map(k => n * n * end[k] + 2 * n * t * mid[k] + t * t * dst[k]);
        yaw *= (1 - t);
        roll = Math.sin(Math.PI * t) * .18 * (cell.side || cell.vert || 1);
        sc = baseH + (cellH - baseH) * t;
      }
      c.hover += (c.hv - c.hover) * (1 - Math.exp(-10 * dt));
      const scale = sc / baseH * (1 + c.hover * .05);
      setStyle(c.el, "transform", `translate3d(${(pos[0] * K).toFixed(2)}px,${(-pos[1] * K).toFixed(2)}px,${(pos[2] * K).toFixed(2)}px) rotateY(${yaw.toFixed(4)}rad) rotateZ(${(-roll).toFixed(4)}rad) scale(${scale.toFixed(4)})`);
      setStyle(c.el, "opacity", op.toFixed(4));
      setStyle(c.el, "visibility", op > .001 ? "visible" : "hidden");
      setStyle(c.el, "pointerEvents", op > .3 && (fly > .2 || (onRail > .3 && onRail < .95)) ? "auto" : "none");
    }
  });
})();

/* ---------- 10. about: framed photo hanging on strings (pendulum) ---------- */
(function hang() {
  const sw = $("#swing"), frame = $("#frame"), glare = $("#frameGlare"), svg = $("#strings"), L = $("#strL"), R = $("#strR");
  if (!sw) return;
  let a = 0, v = 0, rx = 0, rv = 0, drag = false, startX = 0, startA = 0;
  function strings() {
    const w = sw.offsetWidth, h = svg.getBoundingClientRect().height, fw = frame.offsetWidth, fl = (w - fw) / 2;
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    [[L, fl + fw * .12], [R, fl + fw * .88]].forEach(([ln, x]) => { ln.setAttribute("x1", w / 2); ln.setAttribute("y1", 0); ln.setAttribute("x2", x); ln.setAttribute("y2", h - 2); });
  }
  strings(); onResize(strings); onMeasure(strings);
  on(sw, "pointerdown", e => { drag = true; startX = e.clientX; startA = a; sw.setPointerCapture(e.pointerId); sw.classList.add("grab"); }, { passive: true });
  on(sw, "pointermove", e => {
    if (drag) { const na = clamp(startA + (e.clientX - startX) * .12, -38, 38); v = na - a; a = na; }
    else { v += clamp(e.movementX || 0, -40, 40) * .02; rv = clamp(rv + clamp(e.movementY || 0, -40, 40) * .02, -3, 3); }   // brushing past nudges it
  });
  const up = () => { drag = false; sw.classList.remove("grab"); };
  on(sw, "pointerup", up); on(sw, "pointercancel", up);
  if (M.swing === false) return;                                   // WP: swing can be switched off
  let lastSY = scrollY, vis = true;
  IO(es => vis = es[0].isIntersecting, { rootMargin: "100px" }).observe(sw);
  onFrame(t => {
    const ds = scrollY - lastSY; lastSY = scrollY;
    if (!vis) return;
    if (!drag) { v += -a * .012; v *= .985; v += clamp(ds, -60, 60) * .004; v = clamp(v, -2.5, 2.5); a = clamp(a + v, -30, 30); }   // scrolling sways it
    rv += -rx * .03; rv *= .93; rx += rv;
    const idle = Math.sin(t / 1600) * 1.2;
    setStyle(sw, "transform", `rotateZ(${(a + idle).toFixed(3)}deg) rotateY(${(a * .6).toFixed(3)}deg) rotateX(${rx.toFixed(3)}deg)`);
    setStyle(glare, "transform", `translateX(${(-a * 3).toFixed(3)}%)`);
  });
})();

/* ---------- 11. skills meters fill when visible ---------- */
const meterIO = IO(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); meterIO.unobserve(e.target); } }), { threshold: .5 });
$$(".meter").forEach(m => meterIO.observe(m));

/* ---------- 12. contact form: handled in components/Sections.jsx (ContactForm) ---------- */

/* ---------- 13. liquid-chrome button: wobbling outline that reaches toward the pointer ---------- */
const DPR = Math.min(devicePixelRatio || 1, 2);
$$("[data-liquid]").forEach(el => {
  const label = el.dataset.liquid;
  const sr = document.createElement("span"); sr.className = "sr"; sr.textContent = label; el.appendChild(sr);
  const c = document.createElement("canvas"); el.appendChild(c); const x = c.getContext("2d");
  const W = el.offsetWidth || 220, H = el.offsetHeight || 60, PW = W + 120, PH = H + 120;
  c.width = PW * DPR; c.height = PH * DPR; c.style.width = PW + "px"; c.style.height = PH + "px"; x.scale(DPR, DPR);
  let hov = 0, hovT = 0, press = 0, vis = true; const m = { x: PW / 2, y: PH / 2 };
  IO(es => vis = es[0].isIntersecting).observe(el);
  on(el, "pointerenter", () => hovT = 1); on(el, "pointerleave", () => hovT = 0);
  on(el, "pointerdown", () => press = 1);
  on(el, "pointermove", e => { const r = c.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; }, { passive: true });
  const N = 140, cx = PW / 2, cy = PH / 2, rr = H / 2, hw = W / 2 - rr, per = 2 * Math.PI * rr + 4 * hw;
  function outline(t) {
    const out = [];
    for (let i = 0; i < N; i++) {
      let s = i / N * per, px, py, nx, ny;
      if (s < 2 * hw) { px = cx - hw + s; py = cy - rr; nx = 0; ny = -1; }
      else if ((s -= 2 * hw) < Math.PI * rr) { const a = -Math.PI / 2 + s / rr; px = cx + hw + Math.cos(a) * rr; py = cy + Math.sin(a) * rr; nx = Math.cos(a); ny = Math.sin(a); }
      else if ((s -= Math.PI * rr) < 2 * hw) { px = cx + hw - s; py = cy + rr; nx = 0; ny = 1; }
      else { s -= 2 * hw; const a = Math.PI / 2 + s / rr; px = cx - hw + Math.cos(a) * rr; py = cy + Math.sin(a) * rr; nx = Math.cos(a); ny = Math.sin(a); }
      const wob = Math.sin(i * .31 + t * 2.1) * 1.2 + Math.sin(i * .13 - t * 1.4) * 1.4 + Math.sin(i * .7 + t * 3.3) * .6 * hov;
      const dx = m.x - px, dy = m.y - py, d = Math.hypot(dx, dy);
      const pull = hov * Math.max(0, (dx * nx + dy * ny) / (d || 1)) * 22 * Math.exp(-d * d / 2600);
      const tendril = hov * Math.pow(Math.max(0, Math.sin(i * .9 + t * 1.7)), 18) * 14;
      const off = wob * (1 + hov * 1.6) + pull + tendril + press * 6;
      out.push([px + nx * off, py + ny * off]);
    }
    return out;
  }
  onFrame(t => {
    if (!vis) return;
    t /= 1000; hov = lerp(hov, hovT, .08); press = lerp(press, 0, .1);
    x.clearRect(0, 0, PW, PH);
    const p = outline(t);
    x.beginPath();
    for (let i = 0; i < N; i++) { const a = p[i], b = p[(i + 1) % N], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; i ? x.quadraticCurveTo(a[0], a[1], mx, my) : x.moveTo(mx, my); }
    x.closePath();
    x.save(); x.shadowColor = `rgba(${ACC},${.25 + hov * .55})`; x.shadowBlur = 18 + hov * 22;
    const g = x.createLinearGradient(0, cy - rr, 0, cy + rr);
    g.addColorStop(0, "#5a5a62"); g.addColorStop(.18, "#1c1c21"); g.addColorStop(.55, "#0b0b0e"); g.addColorStop(.82, "#26262c"); g.addColorStop(1, "#46464e");
    x.fillStyle = g; x.fill(); x.restore();
    x.save(); x.clip();
    const hx = cx - hw - rr + ((t * .35) % 1.6) * (W + 2 * rr) + (hov ? (m.x - cx) * .3 : 0);          // sweeping highlight
    const sg = x.createLinearGradient(hx - 60, 0, hx + 60, 0);
    sg.addColorStop(0, "rgba(255,255,255,0)"); sg.addColorStop(.5, "rgba(255,255,255,.22)"); sg.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = sg; x.fillRect(0, 0, PW, PH);
    x.save(); x.translate(cx, cy - rr * .62); x.scale((W / 2 - 10) / (rr * .5), 1);
    const tg = x.createRadialGradient(0, 0, 0, 0, 0, rr * .5); tg.addColorStop(0, "rgba(255,255,255,.26)"); tg.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = tg; x.beginPath(); x.arc(0, 0, rr * .5, 0, Math.PI * 2); x.fill(); x.restore();
    const rg = x.createRadialGradient(m.x, m.y, 0, m.x, m.y, 90); rg.addColorStop(0, `rgba(${GLOW},${.35 * hov})`); rg.addColorStop(1, `rgba(${GLOW},0)`);
    x.fillStyle = rg; x.fillRect(0, 0, PW, PH);
    x.restore();
    x.lineWidth = 1; x.strokeStyle = `rgba(${TINT},${.25 + hov * .5})`; x.stroke();
    x.font = `600 14px ${MONO}`; x.textAlign = "center"; x.textBaseline = "middle";
    if ("letterSpacing" in x) x.letterSpacing = "1.2px";
    x.fillStyle = "#F4F1EE"; x.shadowColor = "rgba(0,0,0,.6)"; x.shadowBlur = 6;
    x.fillText(label.toUpperCase(), cx + (hov ? (m.x - cx) * .03 : 0), cy + 1 + (hov ? (m.y - cy) * .05 : 0)); x.shadowBlur = 0;
  });
});

/* ---------- 14a. process: the red line draws as the timeline scrolls through view, steps light up ---------- */
$$("[data-proc]").forEach(pr => {
  const fill = pr.querySelector(".proc-track i"), steps = [...pr.querySelectorAll(".step")];
  let vis = false, lit = -1, box = docBox(pr);
  IO(es => vis = es[0].isIntersecting, { rootMargin: "100px" }).observe(pr);
  onMeasure(() => box = docBox(pr));
  onFrame(() => {
    if (!vis) return;
    const top = box.top - scrollY, vert = innerWidth < 900;
    const p = clamp((VH * .72 - top) / (box.h * .85), 0, 1);
    setStyle(fill, "transform", vert ? `scaleY(${p.toFixed(4)})` : `scaleX(${p.toFixed(4)})`);
    let n = -1; steps.forEach((s, i) => { if (p > .02 && p >= i / Math.max(1, steps.length - 1) - .02) n = i; });
    if (n !== lit) { lit = n; steps.forEach((s, i) => s.classList.toggle("lit", i <= n)); }
  });
});

/* ---------- 14b. tilt: cards lean toward the pointer, the image inside drifts the other way ---------- */
if (fine && !reduce) onWire("[data-tilt]", el => {
  let tx = 0, ty = 0, cx = 0, cy = 0, on_ = false, run = false;
  const loop = () => {
    cx = lerp(cx, tx, .14); cy = lerp(cy, ty, .14);
    el.style.setProperty("--rx", (-cy * 6).toFixed(3) + "deg"); el.style.setProperty("--ry", (cx * 8).toFixed(3) + "deg");
    el.style.setProperty("--ix", (-cx * 10).toFixed(2) + "px"); el.style.setProperty("--iy", (-cy * 8).toFixed(2) + "px");
    if (on_ || Math.abs(cx) + Math.abs(cy) > .002) raf(loop); else run = false;
  };
  const kick = () => { if (!run) { run = true; raf(loop); } };
  on(el, "pointermove", e => { const r = el.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width * 2 - 1; ty = (e.clientY - r.top) / r.height * 2 - 1; on_ = true; kick(); }, { passive: true });
  on(el, "pointerleave", () => { tx = ty = 0; on_ = false; kick(); });
});

/* ---------- 14c. parallax images (case study / article covers) ---------- */
const para = [];
onWire("[data-parallax]", el => para.push({ el, k: +el.dataset.parallax || .1, box: docBox(el.parentElement) }));
onMeasure(() => para.forEach(p => { if (p.el.isConnected) p.box = docBox(p.el.parentElement); }));
if (!reduce) onFrame(() => {
  for (const p of para) {
    const top = p.box.top - scrollY; if (top + p.box.h < -100 || top > VH + 100) continue;
    const c = (top + p.box.h / 2 - VH / 2) / VH;
    setStyle(p.el, "transform", `translate3d(0,${(c * p.k * 100).toFixed(2)}%,0) scale(${1 + Math.abs(p.k) * 1.6})`);
  }
});

/* ---------- 14d. article reading progress ---------- */
const readBar = $("#readBar"), artBody = $("#artBody");
if (readBar && artBody) {
  let box = docBox(artBody); onMeasure(() => box = docBox(artBody));
  onFrame(() => setStyle(readBar, "transform", `scaleX(${clamp((VH * .3 - (box.top - scrollY)) / (box.h - VH * .5), 0, 1).toFixed(4)})`));
}

/* ---------- 15. power-up extras (CSS in the POWER-UP MOTION block of globals.css) ---------- */
/* 15a. numbers decode from random digits when they scroll into view */
if (!reduce) {
  const GL = "0123456789#%&$@";
  const scramble = el => {
    const node = [...el.childNodes].find(n => n.nodeType === 3 && n.nodeValue.trim()); if (!node) return;
    const final = node.nodeValue, t0 = performance.now(), dur = 900;
    (function f(t) {
      const p = clamp((t - t0) / dur, 0, 1), keep = Math.floor(p * final.length * 1.2);
      node.nodeValue = p >= 1 ? final : [...final].map((c, i) => i < keep || c === " " ? c : GL[(Math.random() * GL.length) | 0]).join("");
      if (p < 1) raf(f);
    })(t0);
  };
  const scrIO = IO(es => es.forEach(e => { if (e.isIntersecting) { scrIO.unobserve(e.target); later(() => scramble(e.target), 250); } }), { threshold: .6 });
  onWire(".why-n, .faq-n, .cs-label span, .wk-n, .cs-sn", el => scrIO.observe(el));
}
/* 15b. toolkit marquees speed up and lean with scroll speed */
const marqs = $$(".marquee");
if (marqs.length && !reduce && M.marqueeBoost !== false) {
  let last = scrollY, vel = 0;
  const mIO = IO(es => es.forEach(e => e.target._vis = e.isIntersecting), { rootMargin: "100px" });
  marqs.forEach(m => mIO.observe(m));
  onFrame(() => {
    const dy = scrollY - last; last = scrollY;
    vel = lerp(vel, clamp(dy, -60, 60), .12);
    marqs.forEach((m, i) => {
      if (!m._vis) return;
      const tr = m.firstElementChild, a = tr && tr.getAnimations ? tr.getAnimations()[0] : null;
      const want = 1 + Math.abs(vel) * .18;               // only nudge the rate when it really changes, and never while the
      if (a && !a.pending && !m.matches(":hover") && (Math.abs(a.playbackRate - want) > .02 || (want < 1.005 && a.playbackRate !== 1))) a.updatePlaybackRate(want < 1.005 ? 1 : want);   // hover pause is resuming (that froze the strip)
      setStyle(m, "transform", `skewX(${(vel * (i % 2 ? .18 : -.18)).toFixed(2)}deg)`);
    });
  });
}
/* 15c. the soft red halos drift against the scroll for depth */
if (!reduce) {
  const halos = $$(".halo").map(el => ({ el, box: docBox(el.parentElement) }));
  onMeasure(() => halos.forEach(h => h.box = docBox(h.el.parentElement)));
  if (halos.length) onFrame(() => {
    for (const { el: h, box } of halos) {
      const top = box.top - scrollY; if (top + box.h < -200 || top > VH + 200) continue;
      const c = (top + box.h / 2 - VH / 2) / VH;
      setStyle(h, "transform", `translate3d(${(c * -30).toFixed(1)}px,${(c * 90).toFixed(1)}px,0) scale(${(1 + Math.abs(c) * .25).toFixed(3)})`);
    }
  });
}
/* 15d. footer arrow is magnetic */
if (fine && !reduce) onWire(".foot-big", el => {
  const ar = el.querySelector(".fb-ar"); if (!ar) return;
  on(el, "pointermove", e => { const r = ar.getBoundingClientRect(); ar.style.translate = `${((e.clientX - r.left - r.width / 2) * .25).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * .25).toFixed(1)}px`; });
  on(el, "pointerleave", () => { ar.style.translate = "0 0"; });
});
/* 15e. stagger index for the blog filter chips */
onWire(".filters", el => [...el.children].forEach((c, i) => c.style.setProperty("--fi", i)));

/* ---------- 16. skills: the projects rail motion, with the skill cards (lib/skillRail.js) ---------- */
const stopSkillRail = initSkillRail();

/* ---------- wire everything now, and anything React renders later ---------- */
wire(document.body);
const mo = new MutationObserver(ms => { for (const m of ms) m.addedNodes.forEach(n => n.nodeType === 1 && wire(n)); });
mo.observe(document.body, { childList: true, subtree: true });
observers.push(mo);

/* ---------- cleanup (unmount / hot reload) ---------- */
return () => {
  alive = false; ac.abort(); observers.forEach(o => o.disconnect()); timers.forEach(clearTimeout);
  shards.forEach(s => s.el.remove()); $$(".p-card").forEach(el => el.remove()); $$(".liquid canvas, .liquid .sr").forEach(el => el.remove());
  delete window.sparkBurst;
  stopSkillRail();
};
}
window.dinuInitMotion = initMotion;
})();
