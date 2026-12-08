/* =====================================================================
   Dinu portfolio — motion & interaction
   Content comes from js/content.js. Sections:
   1 helpers + frame loop   6 hero glass shards     11 skills meters + marquee
   2 fill content           7 nav                   12 contact form
   3 loader                 8 stats count-up        13 liquid button
   4 reveal on scroll       9 projects 3D rail
   5 background + cursor   10 about hanging frame
   ===================================================================== */
(() => {
"use strict";

/* ---------- 1. helpers + one shared frame loop ---------- */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const ptr = { x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0 };
let scrollY = window.scrollY, VW = innerWidth, VH = innerHeight;

const tasks = [];
const onFrame = f => tasks.push(f);
(function tick(t) { scrollY = window.scrollY; for (const f of tasks) f(t); requestAnimationFrame(tick); })(performance.now());
addEventListener("scroll", () => { scrollY = window.scrollY; }, { passive: true });
addEventListener("pointermove", e => {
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
addEventListener("resize", () => {
  VW = innerWidth; VH = innerHeight;
  if (VW === lastW && Math.abs(VH - lastH) < 140) return;   // ignore mobile URL-bar jiggle
  lastW = VW; lastH = VH; resizers.forEach(f => f()); measureAll();
}, { passive: true });
addEventListener("load", measureAll);

/* ---------- 2. fill content ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
(function fill() {
  const full = SITE.name.trim(), words = full.split(/\s+/), first = words[0];
  const set = (sel, v) => $$(sel).forEach(e => e.textContent = v);
  set("[data-name-full]", full);
  set("[data-name-short]", SITE.shortName);
  set("[data-name-initial]", first[0]);
  set("[data-name-rest]", first.slice(1) + (words.length > 1 ? " ." + words.slice(1).join("")[0] : "."));
  set("[data-kicker]", SITE.kicker);
  set("[data-role1]", SITE.role1);
  set("[data-role2]", SITE.role2);
  set("[data-tagline]", SITE.tagline);
  set("[data-bio]", SITE.bio);
  set("[data-footer-line]", SITE.footerLine);
  set("[data-phone]", SITE.phoneDisplay);
  $("#yr").textContent = new Date().getFullYear();
  $("#portrait").src = SITE.portrait;
  $("#callLink").href = "tel:" + SITE.phoneTel;
  $("#waLink").href = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(SITE.whatsappGreeting)}`;
  const more = $("#moreLink"); more.href = SITE.moreLink;
  if (/^https?:/.test(SITE.moreLink)) { more.target = "_blank"; more.rel = "noopener noreferrer"; }

  $("#statsWrap").innerHTML = STATS.map(s => `<div class="stat"><div class="stat-light"></div>
    <div class="stat-fig"><span data-count="${s.value}">0</span><span class="stat-suf">${esc(s.suffix)}</span></div>
    <div class="stat-line"></div><div class="stat-label">${esc(s.label)}</div></div>`).join("");

  $("#pills").innerHTML = PILLS.map((p, i) => `<span class="pill chip" data-reveal style="--d:${(.3 + i * .06).toFixed(2)}s">${esc(p)}</span>`).join("");

  const arrow = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M7 17 17 7M8 7h9v9"/></svg>`;
  $("#svcList").innerHTML = SERVICES.map((s, i) => `<li data-reveal style="--d:${(i * .08).toFixed(2)}s"><a href="#contact" class="svc glass card"><span class="spot"></span>
    <span class="num chip">${String(i + 1).padStart(2, "0")}</span>
    <div class="svc-body"><div><h3>${esc(s.title)}</h3>${s.badge ? `<span class="badge chip-red">${esc(s.badge)}</span>` : ""}<p class="svc-d">${esc(s.desc)}</p></div>
    <div class="price-w"><span class="price-l">Pricing</span><span class="price chip">${esc(s.price)}</span></div></div>
    <span class="arrow chip">${arrow}</span></a></li>`).join("");

  $("#skillGrid").innerHTML = SKILLS.map((s, i) => `<div class="skill glass card" data-reveal style="--d:${(i * .06).toFixed(2)}s"><span class="spot"></span>
    <div><h3>${esc(s.title)}</h3><small>${esc(s.sub)}</small></div><span class="lvl chip">${esc(s.level)}</span>
    <span class="meter"><i style="--w:${s.pct}%"></i></span></div>`).join("");

  const row = list => list.concat(list).map(([n, a, c, b]) =>
    `<div class="tool chip"><span class="ic" style="background:${b};color:${c};box-shadow:inset 0 0 0 1.5px ${c}55">${esc(a)}</span>${esc(n)}</div>`).join("");
  const half = Math.ceil(TOOLS.length / 2);
  $("#mq1").innerHTML = row(TOOLS.slice(0, half));
  $("#mq2").innerHTML = row(TOOLS.slice(half));
})();

/* ---------- 3. loader: rolling counter, words light up, glitch exit ---------- */
let heroStart = Infinity;
$$("[data-hero]").forEach(el => el.setAttribute("data-reveal", ""));
(function loader() {
  const L = $("#loader"), count = $("#ldCount"), words = $("#ldWords"), bar = $("#ldBar");
  const W = SITE.loaderWords;
  words.innerHTML = W.map((w, i) => `<span class="ld-word${i === W.length - 1 ? " red" : ""}">${esc(w)}</span>`).join("");
  for (let i = 0; i < 5; i++) { const p = document.createElement("p"); p.className = "ld-frag"; p.textContent = W.join(" "); words.parentElement.appendChild(p); }
  const strip = () => `<div class="ld-digit"><div class="ld-strip">${"0123456789".split("").map(d => `<span>${d}</span>`).join("")}</div></div>`;
  count.innerHTML = strip() + strip() + strip() + `<span class="ld-pct">%</span>`;
  const strips = $$(".ld-strip"), digits = $$(".ld-digit");
  strips[2].style.transition = "none";                     // ones digit snaps, tens/hundreds roll
  const show = n => {
    const s = String(n).padStart(3, "0");
    digits[0].style.display = n >= 100 ? "" : "none";
    digits[1].style.display = n >= 10 ? "" : "none";
    [...s].forEach((d, i) => strips[i].style.transform = `translateY(${-d}em)`);
    bar.style.width = n + "%";
  };
  show(0);
  const wordEls = [...words.children], dur = reduce ? 200 : 2000, t0 = performance.now();
  (function step(t) {
    const p = clamp((t - t0) / dur, 0, 1), e = 1 - Math.pow(1 - p, 2.2);
    show(Math.round(e * 100));
    wordEls.forEach((w, i) => w.classList.toggle("on", p > (i + .5) / (wordEls.length + 1.5)));
    if (p < 1) requestAnimationFrame(step); else setTimeout(exit, 260);
  })(t0);
  function exit() {
    L.classList.add("out");
    document.body.classList.remove("loading");
    measureAll();
    setTimeout(() => {
      $$("[data-hero]").forEach((el, i) => { el.style.setProperty("--d", (.12 * i) + "s"); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("in"))); });
      heroStart = performance.now();
    }, 250);
    setTimeout(() => L.remove(), 1100);
  }
})();

/* ---------- 4. reveal on scroll ---------- */
const revealIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); }
}), { threshold: .15, rootMargin: "0px 0px -6% 0px" });
$$("[data-reveal]:not([data-hero])").forEach(el => revealIO.observe(el));

/* ---------- 5a. background: particles drifting toward the viewer ---------- */
(function particles() {
  const cv = $("#particles"), cx = cv.getContext("2d");
  let pts = [], W = 1, H = 1, lastT = 0, lastSY = scrollY;
  const respawn = (p, far) => { p.X = Math.random() * 2 - 1; p.Y = Math.random() * 2 - 1; p.Z = far ? .92 + Math.random() * .2 : .08 + Math.random() * .95; };
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(clamp(W * H / 7500, 70, 210));
    pts = Array.from({ length: n }, () => {
      const k = Math.random(), tier = k < .62 ? 0 : k < .9 ? 1 : 2;
      const p = { tier, r: tier === 0 ? .9 + Math.random() * 1.1 : tier === 1 ? 2.2 + Math.random() * 2.6 : 7 + Math.random() * 7,
        sp: .0006 + Math.random() * .0012, tw: Math.random() * 6.28, ts: .01 + Math.random() * .02, a: tier === 2 ? .16 + Math.random() * .16 : .6 + Math.random() * .4 };
      respawn(p, false); return p;
    });
  }
  size(); onResize(size);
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
      let g;
      if (p.tier === 2) {
        g = cx.createRadialGradient(x, y, R * .15, x, y, R);
        g.addColorStop(0, `rgba(255,25,50,${a * .5})`); g.addColorStop(.82, `rgba(255,25,50,${a * .8})`); g.addColorStop(1, "rgba(255,25,50,0)");
        cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, R, 0, 6.2832); cx.fill();
      } else {
        const RR = R * (p.tier ? 3.2 : 2.8);
        g = cx.createRadialGradient(x, y, 0, x, y, RR);
        g.addColorStop(0, `rgba(255,${p.tier ? 120 : 160},${p.tier ? 130 : 160},${a})`); g.addColorStop(.22, `rgba(255,32,56,${a * .75})`); g.addColorStop(1, "rgba(255,20,40,0)");
        cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, RR, 0, 6.2832); cx.fill();
      }
    }
  }
  if (reduce) draw(performance.now()); else onFrame(draw);
})();

/* ---------- 5b. cursor: sparks, lightning flickers, short trail, glow, click ripple ---------- */
if (fine && !reduce) (function cursor() {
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
  const start = () => { if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } };
  addEventListener("pointermove", e => {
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
  addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse") return;
    const r = document.createElement("span"); r.className = "ripple"; r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px";
    document.body.appendChild(r); setTimeout(() => r.remove(), 600);
  }, { passive: true });
  function frame(now) {
    const dt = Math.min(48, now - last); last = now;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, innerWidth, innerHeight); cx.globalCompositeOperation = "lighter";
    let live = false;
    glow *= Math.pow(.992, dt);
    if (glow > .02) { live = true; const g = cx.createRadialGradient(mx, my, 0, mx, my, 70);
      g.addColorStop(0, `rgba(255,0,30,${.14 * glow})`); g.addColorStop(1, "rgba(255,0,30,0)"); cx.fillStyle = g; cx.fillRect(mx - 70, my - 70, 140, 140); }
    while (trail.length && now - trail[0].t > 220) trail.shift();
    if (trail.length > 1) { live = true; cx.lineCap = "round";
      for (let i = 1; i < trail.length; i++) { const r = 1 - (now - trail[i].t) / 220;
        cx.beginPath(); cx.moveTo(trail[i - 1].x, trail[i - 1].y); cx.lineTo(trail[i].x, trail[i].y);
        cx.strokeStyle = `rgba(160,0,18,${r * .6})`; cx.lineWidth = 3 * r; cx.stroke();
        cx.strokeStyle = `rgba(255,32,32,${r * .5})`; cx.lineWidth = .8 * r; cx.stroke(); } }
    for (const b of bolts) { if (b.life <= 0) continue; b.life -= dt; live = true;
      const r = Math.max(0, b.life / b.max) * (rnd() < .25 ? .4 : 1);           // flicker
      cx.beginPath(); cx.moveTo(b.pts[0], b.pts[1]); for (let i = 2; i < b.pts.length; i += 2) cx.lineTo(b.pts[i], b.pts[i + 1]);
      cx.shadowBlur = b.big ? 14 : 8; cx.shadowColor = "rgba(255,0,30,.35)"; cx.strokeStyle = `rgba(255,32,32,${r * .85})`; cx.lineWidth = b.width * 2; cx.stroke();
      cx.shadowBlur = 0; cx.strokeStyle = `rgba(255,255,255,${r * (b.big ? .8 : .45)})`; cx.lineWidth = b.width * .5; cx.stroke(); }
    const damp = Math.pow(.985, dt / 16.7);
    for (const p of sparks) { if (p.life <= 0) continue; p.life -= dt; live = true;
      const r = Math.max(0, p.life / p.max), ox = p.x, oy = p.y; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= damp; p.vy *= damp;
      cx.strokeStyle = p.hot ? `rgba(255,255,255,${r * .9})` : `rgba(255,32,32,${r * .9})`; cx.lineWidth = p.size * r;
      cx.beginPath(); cx.moveTo(ox - p.vx * 18, oy - p.vy * 18); cx.lineTo(p.x, p.y); cx.stroke(); }
    energy *= Math.pow(.95, dt / 16);
    if (live) requestAnimationFrame(frame); else { running = false; cx.clearRect(0, 0, innerWidth, innerHeight); }
  }
})();

/* ---------- 6. hero: banner cut into glass shards ----------
   Shards fly in after the loader, tilt toward the pointer, glint where the light hits,
   can be dragged (they spring back), and break apart in 3D as you scroll down. */
const SHARD_CUTS = [                          // polygons in % of banner (x, y)
  [[0, 0], [22, 0], [45, 60], [33, 100], [0, 100]],
  [[23, 0], [52, 0], [68, 46], [46, 59]],
  [[53, 0], [80, 0], [69, 44]],
  [[81, 0], [100, 0], [100, 100], [85, 100], [70, 48]],
  [[46, 61], [69, 49], [84, 100], [34, 100]],
];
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
  SHARD_CUTS.forEach((cut, i) => {
    const pts = shrinkPoly(cut.map(([x, y]) => [x / 100 * W, y / 100 * H]), small ? 2.5 : 3);
    const d = roundPoly(pts, small ? 14 : 22), d2 = roundPoly(shrinkPoly(pts, small ? 2.5 : 3.5), small ? 10 : 18);
    const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    const id = "sh" + i, svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "shard"); svg.setAttribute("width", W); svg.setAttribute("height", H); svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.style.transformOrigin = `${cx}px ${cy}px`;
    svg.innerHTML = `<defs>
      <clipPath id="${id}c"><path d="${d}"/></clipPath>
      <linearGradient id="${id}e" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity=".08"/><stop offset=".7" stop-color="#ff4a5a" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></linearGradient>
      <linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${i === 1 || i === 2 ? .22 : .1}"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".85" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#ff6070" stop-opacity=".08"/></linearGradient>
      <linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".18" stop-color="#fff" stop-opacity=".34"/><stop offset=".5" stop-color="#ffdfe3" stop-opacity=".1"/><stop offset=".82" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <radialGradient id="${id}r" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="${Math.round(Math.max(W, H) * .3)}"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#fff" stop-opacity=".85"/><stop offset=".6" stop-color="#ff8a96" stop-opacity=".4"/><stop offset="1" stop-color="#ff4a5a" stop-opacity="0"/></radialGradient>
      <filter id="${id}f" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000" flood-opacity=".7"/></filter>
    </defs>
    <path d="${d}" fill="#0a0608" filter="url(#${id}f)"/>
    <g clip-path="url(#${id}c)">
      <image href="${SITE.heroArt}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice"/>
      <rect class="sheen" x="${-W}" y="0" width="${W * 3}" height="${H}" fill="url(#${id}s)"/>
      <rect class="glint" x="0" y="0" width="${W}" height="${H}" fill="url(#${id}g)" opacity="0" style="mix-blend-mode:screen"/>
    </g>
    <path d="${d}" fill="none" stroke="url(#${id}e)" stroke-width="1.4"/>
    <path d="${d}" fill="none" stroke="#ff2a3b" stroke-opacity=".12" stroke-width="4" style="filter:blur(3px)"/>
    <path class="caR" d="${d}" fill="none" stroke="#ff3b4e" stroke-width="1.1" opacity="0" transform="translate(-1 0)" style="mix-blend-mode:screen"/>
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
    hit.addEventListener("pointerenter", () => s.hover = true);
    hit.addEventListener("pointerleave", () => s.hover = false);
    hit.addEventListener("pointerdown", e => { s.drag = true; s.ox = e.clientX - s.dx; s.oy = e.clientY - s.dy; hit.setPointerCapture(e.pointerId); svg.classList.add("dragging"); });
    hit.addEventListener("pointermove", e => { if (!s.drag) return; const nx = e.clientX - s.ox, ny = e.clientY - s.oy; s.vx = nx - s.dx; s.vy = ny - s.dy; s.dx = nx; s.dy = ny; });
    const up = () => { s.drag = false; svg.classList.remove("dragging"); };
    hit.addEventListener("pointerup", up); hit.addEventListener("pointercancel", up);
  });
}
buildShards();
let shardT; onResize(() => { clearTimeout(shardT); shardT = setTimeout(buildShards, 150); });

let heroVis = true, heroH = hero.offsetHeight, bL = 0, bT = 0, split = 0, lastHT = 0;
const tilt = { x: 0, y: 0 };
new IntersectionObserver(es => { heroVis = es[0].isIntersecting; setStyle(stage, "visibility", heroVis ? "" : "hidden"); }, { rootMargin: "600px 0px" }).observe(hero);
onMeasure(() => heroH = hero.offsetHeight);
onFrame(t => {
  if (!heroVis) { lastHT = t; return; }
  const r = banner.getBoundingClientRect(); bL = r.left; bT = r.top;
  const dt = clamp((t - lastHT) / 1000, 0, .05); lastHT = t;
  const target = clamp(scrollY / heroH, 0, 1.2);                  // scroll progress, followed with inertia
  split += (target - split) * (1 - Math.exp(-dt * 5.5)); if (Math.abs(target - split) < .0004) split = target;
  tilt.x = lerp(tilt.x, ptr.nx, .05); tilt.y = lerp(tilt.y, ptr.ny, .05);
  const intro = clamp((t - heroStart) / 1500, 0, 1), ie = 1 - Math.pow(1 - intro, 3), enter = 1 - ie;
  setStyle(banner, "transform", `rotateY(${(tilt.x * 6).toFixed(3)}deg) rotateX(${(-tilt.y * 5).toFixed(3)}deg)`);
  for (const s of shards) {
    const ps = Math.max(split - s.i * .035, 0), k = 1.8 * (ps < 1 ? ps * ps * (3 - 2 * ps) : 1 + (ps - 1) * .6);   // staggered smoothstep
    if (!s.drag) { s.vx += -s.dx * .07; s.vy += -s.dy * .07; s.vx *= .82; s.vy *= .82; s.dx += s.vx; s.dy += s.vy; }      // spring back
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

/* ---------- 7. nav: hide on scroll down, highlight current section ---------- */
(function nav() {
  const el = $("#nav"), links = $$(".links a");
  const secs = ["projects", "about", "services", "skills", "contact"].map(id => ({ id, el: document.getElementById(id), top: 0 }));
  const measure = () => secs.forEach(s => s.top = s.el.getBoundingClientRect().top + scrollY);
  measure(); onMeasure(measure);
  let ly = scrollY, hidden = false, cur = null;
  onFrame(() => {
    const y = scrollY; if (y === ly) return;
    const h = y > ly && y > 300; ly = y;
    if (h !== hidden) { hidden = h; el.classList.toggle("hide", h); }
    let c = ""; for (const s of secs) if (s.top - y < VH * .4) c = s.id;
    if (c !== cur) { cur = c; links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + c)); }
  });
})();

/* ---------- 8. stats count-up + spotlight that follows the pointer ---------- */
const countIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; countIO.unobserve(e.target);
  const el = e.target, to = +el.dataset.count, t0 = performance.now();
  (function f(t) { const p = clamp((t - t0) / 1800, 0, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(f); })(t0);
}), { threshold: .6 });
$$("[data-count]").forEach(el => countIO.observe(el));
function spotlight(el) {
  el.addEventListener("pointermove", e => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", Math.round(e.clientX - r.left) + "px");
    el.style.setProperty("--my", Math.round(e.clientY - r.top) + "px");
  }, { passive: true });
}
$$(".stat, .card").forEach(spotlight);

/* ---------- 9. projects: cards ride a curved 3D rail past the camera, then settle into a grid ---------- */
(function projects() {
  const world = $("#pWorld"), scene = $("#pScene"), sec = $("#projects"), tip = $("#pTip"), prog = $("#pProg");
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
    const el = document.createElement("div"); el.className = "p-card";
    const face = `<div class="thumb" style="background-image:url('${p.img}')"></div><div class="shade"></div>
      <span class="cat chip">${esc(p.cat)}</span>
      <span class="go chip"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
      <span class="lbl">${esc(p.title)}</span>`;
    el.innerHTML = `<div class="face">${face}</div><div class="face back">${face}</div>`;
    el.style.opacity = 0; world.appendChild(el);
    const c = { el, i, hover: 0, hv: 0 };
    el.addEventListener("pointerenter", () => { c.hv = 1; tip.querySelector(".c").textContent = p.cat; tip.querySelector(".t").textContent = p.title; tip.querySelector(".s").textContent = p.sub; tip.style.opacity = 1; });
    el.addEventListener("pointerleave", () => { c.hv = 0; tip.style.opacity = 0; });
    el.addEventListener("pointermove", e => tip.style.transform = `translate(${e.clientX + 18}px,${e.clientY + 18}px)`, { passive: true });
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
  relayout(); onResize(relayout); onMeasure(measure); addEventListener("load", relayout);

  const baseH = CARD_W / AR;
  let D = 0, last = performance.now();
  onFrame(now => {
    const dt = Math.min((now - last) / 1000, .05) || .016; last = now;
    const rTop = secTop - scrollY, run = secH - VH, E = run > 0 ? sat(-rTop / run) : 0;
    D += (E - D) * (1 - Math.exp(-7 * dt)); if (Math.abs(E - D) < 1e-5) D = E;       // smoothed progress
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
  let a = 0, v = 0, rx = 0, rv = 0, drag = false, startX = 0, startA = 0;
  function strings() {
    const w = sw.offsetWidth, h = svg.getBoundingClientRect().height, fw = frame.offsetWidth, fl = (w - fw) / 2;
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    [[L, fl + fw * .12], [R, fl + fw * .88]].forEach(([ln, x]) => { ln.setAttribute("x1", w / 2); ln.setAttribute("y1", 0); ln.setAttribute("x2", x); ln.setAttribute("y2", h - 2); });
  }
  strings(); onResize(strings); onMeasure(strings);
  sw.addEventListener("pointerdown", e => { drag = true; startX = e.clientX; startA = a; sw.setPointerCapture(e.pointerId); sw.classList.add("grab"); }, { passive: true });
  sw.addEventListener("pointermove", e => {
    if (drag) { const na = clamp(startA + (e.clientX - startX) * .12, -38, 38); v = na - a; a = na; }
    else { v += clamp(e.movementX || 0, -40, 40) * .02; rv = clamp(rv + clamp(e.movementY || 0, -40, 40) * .02, -3, 3); }   // brushing past nudges it
  });
  const up = () => { drag = false; sw.classList.remove("grab"); };
  sw.addEventListener("pointerup", up); sw.addEventListener("pointercancel", up);
  let lastSY = scrollY, vis = true;
  new IntersectionObserver(es => vis = es[0].isIntersecting, { rootMargin: "100px" }).observe(sw);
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
const meterIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); meterIO.unobserve(e.target); } }), { threshold: .5 });
$$(".meter").forEach(m => meterIO.observe(m));

/* ---------- 12. contact form (demo: opens WhatsApp with the message) ---------- */
$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const n = $("#fName").value.trim(), em = $("#fEmail").value.trim(), m = $("#fMsg").value.trim();
  const toast = $("#toast"); toast.textContent = "Opening WhatsApp with your message..."; toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 4200);
  const btn = e.target.querySelector(".liquid").getBoundingClientRect();
  if (window.sparkBurst) window.sparkBurst(btn.left + btn.width / 2, btn.top + btn.height / 2);
  window.open(`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(`Hi ${SITE.shortName}, I'm ${n}${em ? " (" + em + ")" : ""}.\n\n${m}`)}`, "_blank", "noopener");
  e.target.reset();
});

/* ---------- 13. liquid-chrome button: wobbling outline that reaches toward the pointer ---------- */
const DPR = Math.min(devicePixelRatio || 1, 2);
$$("[data-liquid]").forEach(el => {
  const label = el.dataset.liquid;
  const sr = document.createElement("span"); sr.className = "sr"; sr.textContent = label; el.appendChild(sr);
  const c = document.createElement("canvas"); el.appendChild(c); const x = c.getContext("2d");
  const W = el.offsetWidth || 220, H = el.offsetHeight || 60, PW = W + 120, PH = H + 120;
  c.width = PW * DPR; c.height = PH * DPR; c.style.width = PW + "px"; c.style.height = PH + "px"; x.scale(DPR, DPR);
  let hov = 0, hovT = 0, press = 0, vis = true; const m = { x: PW / 2, y: PH / 2 };
  new IntersectionObserver(es => vis = es[0].isIntersecting).observe(el);
  el.addEventListener("pointerenter", () => hovT = 1); el.addEventListener("pointerleave", () => hovT = 0);
  el.addEventListener("pointerdown", () => press = 1);
  el.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; }, { passive: true });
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
    x.save(); x.shadowColor = `rgba(255,30,56,${.25 + hov * .55})`; x.shadowBlur = 18 + hov * 22;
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
    const rg = x.createRadialGradient(m.x, m.y, 0, m.x, m.y, 90); rg.addColorStop(0, `rgba(255,40,60,${.35 * hov})`); rg.addColorStop(1, "rgba(255,40,60,0)");
    x.fillStyle = rg; x.fillRect(0, 0, PW, PH);
    x.restore();
    x.lineWidth = 1; x.strokeStyle = `rgba(255,${120 - hov * 60 | 0},${130 - hov * 60 | 0},${.25 + hov * .5})`; x.stroke();
    x.font = "800 15px Geist, system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle";
    if ("letterSpacing" in x) x.letterSpacing = "1.2px";
    x.fillStyle = "#fff"; x.shadowColor = "rgba(0,0,0,.6)"; x.shadowBlur = 6;
    x.fillText(label.toUpperCase(), cx + (hov ? (m.x - cx) * .03 : 0), cy + 1 + (hov ? (m.y - cy) * .05 : 0)); x.shadowBlur = 0;
  });
});
})();
