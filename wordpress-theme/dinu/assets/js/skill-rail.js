/* =====================================================================
   Skills rail: the same motion as the projects section. While the
   section is pinned, the skill cards ride a curved 3-D rail past the
   camera, then fly into a grid (3 + 2 on wide screens, 2 + 2 + 1 on
   phones). Cards are built here from the Skills list (window.DINU.skills).
   WordPress theme copy of lib/skillRail.js; window.dinuSkillRail() is
   called by initMotion() and returns its cleanup.
   ===================================================================== */
(function () {
function initSkillRail() {
  const SKILLS = (window.DINU || {}).skills || [], TOOLS = (window.DINU || {}).tools || [], M = (window.DINU || {}).motion || {};
  const world = document.getElementById("sWorld"), scene = document.getElementById("sScene"), sec = document.getElementById("skills"), prog = document.getElementById("sProg");
  if (!world || !scene || !sec) return () => {};
  let alive = true;
  const ac = new AbortController(), on = (t, e, f, o) => t.addEventListener(e, f, { ...(o || {}), signal: ac.signal });
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches || M.on === false;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), sat = x => clamp(x, 0, 1);
  const easeIO = e => e < .5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const logo = n => (TOOLS.find(t => t.name === n) || {}).logo;

  const FOV = 42, CAM_Z = 9, CARD_W = 3.4, AR = 16 / 10, GAP = .2, RAIL_LEN = 1.7, FLY_LEN = .35, HOLD = .14;
  const RAIL_WIDE = [[0, 3, -60], [-10, 2, -34], [-12, .5, -14], [-7, -.4, -1], [0, -.8, 3.2], [7, -.4, -1], [12, .6, -12], [9, 1.6, -26], [2, 2.2, -34]];
  const RAIL_NARROW = [[0, 3, -50], [-4, 1.5, -26], [-3.5, 0, -8], [0, -.6, 2.5], [3.5, 0, -8], [4, 1.5, -24], [1, 2.4, -32]];
  const N = SKILLS.length, SPAN = RAIL_LEN + FLY_LEN + (N - 1) * GAP + HOLD;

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

  /* ---------- the cards ---------- */
  const face = (s, i) => `
    <span class="sk-glow"></span><span class="sk-grid"></span>
    <span class="sk-top"><b class="sk-n">${String(i + 1).padStart(2, "0")}</b><span class="sk-lvl">${esc(s.level || "")}</span></span>
    <span class="sk-title">${esc(s.title)}</span>
    <span class="sk-sub">${esc(s.sub || "")}</span>
    ${s.line ? `<span class="sk-line">${esc(s.line)}</span>` : ""}
    <span class="sk-tools">${(s.tools || []).map(n => logo(n) ? `<img src="${esc(logo(n))}" alt="" title="${esc(n)}" loading="lazy">` : "").join("")}
      ${(s.tools || []).length ? `<em>${esc(s.tools.slice(0, 3).join(" · "))}</em>` : ""}</span>`;
  const cards = SKILLS.map((s, i) => {
    const el = document.createElement("div"); el.className = "p-card sk-card";
    el.innerHTML = `<div class="face">${face(s, i)}</div><div class="face back" aria-hidden="true">${face(s, i)}</div>`;
    el.style.opacity = 0; world.appendChild(el);
    const c = { el, i, hover: 0, hv: 0 };
    on(el, "pointerenter", () => { c.hv = 1; });
    on(el, "pointerleave", () => { c.hv = 0; });
    on(el, "pointermove", e => { const r = el.getBoundingClientRect(); el.style.setProperty("--mx", (e.clientX - r.left) / r.width * 100 + "%"); el.style.setProperty("--my", (e.clientY - r.top) / r.height * 100 + "%"); }, { passive: true });
    return c;
  });
  world.setAttribute("aria-hidden", "true");   // the same content is in the section's .sr-only list

  /* ---------- layout: final grid, rows centred so 5 cards read as 3 + 2 ---------- */
  let K = 100, cells = [], cellH = 1, secTop = 0, secH = 0, VH = innerHeight;
  function layout() {
    VH = innerHeight;
    const vw = scene.clientWidth || innerWidth, vh = scene.clientHeight || innerHeight, asp = vw / vh;
    const d = vh / 2 / Math.tan(FOV / 2 * Math.PI / 180); K = d / CAM_Z;
    scene.style.perspective = d + "px";
    const w0 = CARD_W * K, h0 = w0 / AR;
    cards.forEach(c => { Object.assign(c.el.style, { width: w0 + "px", height: h0 + "px", margin: `${-h0 / 2}px 0 0 ${-w0 / 2}px`, fontSize: (w0 / 21).toFixed(2) + "px" }); c.el.style.setProperty("--r", (.07 * h0) + "px"); });
    const viewH = 2 * CAM_Z * Math.tan(FOV / 2 * Math.PI / 180), viewW = viewH * asp, cols = asp < .8 ? 2 : 3, rows = Math.ceil(N / cols);
    const top = viewH * (asp < .8 ? .26 : .3), avail = viewH - top - viewH * .07, gap = Math.min(viewW, viewH) * .03;
    const cw = Math.max(Math.min((viewW * .9 - gap * (cols - 1)) / cols, (avail - gap * (rows - 1)) / rows * AR), .5);
    const ch = cw / AR, th = rows * ch + (rows - 1) * gap, y0 = viewH / 2 - top - (avail - th) / 2;
    cellH = ch;
    cells = cards.map((c, i) => {
      const row = Math.floor(i / cols), col = i % cols, inRow = Math.min(cols, N - row * cols), rw = inRow * cw + (inRow - 1) * gap;
      return { x: -rw / 2 + cw / 2 + col * (cw + gap), y: y0 - ch / 2 - row * (ch + gap), side: inRow > 1 && col === 0 ? -1 : +(inRow > 1 && col === inRow - 1), vert: row === 0 ? 1 : row === rows - 1 ? -1 : 0 };
    });
    buildRail();
  }
  const measure = () => { secTop = sec.getBoundingClientRect().top + scrollY; secH = sec.offsetHeight; };
  const relayout = () => { layout(); measure(); };
  relayout();
  let lw = innerWidth, lh = innerHeight;
  on(window, "resize", () => { if (innerWidth === lw && Math.abs(innerHeight - lh) < 140) return; lw = innerWidth; lh = innerHeight; relayout(); }, { passive: true });
  on(window, "load", relayout);
  const ro = new ResizeObserver(measure); ro.observe(document.body);           // sections above can change height (fonts, images)

  /* ---------- per frame ---------- */
  const baseH = CARD_W / AR;
  let D = reduce ? 1 : 0, last = performance.now();
  const set = (el, k, v) => { const c = el._s || (el._s = {}); if (c[k] !== v) { c[k] = v; el.style[k] = v; } };
  (function frame(now) {
    if (!alive) return;
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, .05) || .016; last = now;
    const rTop = secTop - scrollY, run = secH - VH, E = reduce ? 1 : run > 0 ? sat(-rTop / run) : 0;
    D += (E - D) * (1 - Math.exp(-(M.railEase > 0 ? M.railEase : 7) * dt)); if (Math.abs(E - D) < 1e-5) D = E;
    if (prog) set(prog, "width", (D * 100).toFixed(3) + "%");
    if (rTop + secH <= 0 || rTop >= VH) return;
    for (const c of cards) {
      const r = sat(D) * SPAN - c.i * GAP, onRail = sat(r / RAIL_LEN), fly = sat((r - RAIL_LEN) / FLY_LEN), op = r <= 0 ? 0 : Math.min(1, r / .12);
      const g = railAt(onRail);
      let tx = g.t[0], tz = g.t[2]; if (Math.hypot(tx, tz) < 1e-2) { tx = 1; tz = 0; }
      let nx = -tz, nz = tx; if (nz < 0) { nx = -nx; nz = -nz; }
      let yaw = Math.atan2(nx, nz), roll = 0, pos = g.p, sc = baseH;
      if (fly > 0) {
        const cell = cells[c.i], t = easeIO(fly), n = 1 - t, end = railAt(1).p;
        const mid = [cell.x + cell.side * cellH * AR * .9, cell.y + cell.vert * cellH * 1.6, 1.2], dst = [cell.x, cell.y, 0];
        pos = [0, 1, 2].map(k => n * n * end[k] + 2 * n * t * mid[k] + t * t * dst[k]);
        yaw *= (1 - t);
        roll = Math.sin(Math.PI * t) * .18 * (cell.side || cell.vert || 1);
        sc = baseH + (cellH - baseH) * t;
      }
      c.hover += (c.hv - c.hover) * (1 - Math.exp(-10 * dt));
      const scale = sc / baseH * (1 + c.hover * .04);
      set(c.el, "transform", `translate3d(${(pos[0] * K).toFixed(2)}px,${(-pos[1] * K).toFixed(2)}px,${(pos[2] * K).toFixed(2)}px) rotateY(${yaw.toFixed(4)}rad) rotateZ(${(-roll).toFixed(4)}rad) scale(${scale.toFixed(4)})`);
      set(c.el, "opacity", op.toFixed(4));
      set(c.el, "visibility", op > .001 ? "visible" : "hidden");
      set(c.el, "pointerEvents", op > .3 && fly > .2 ? "auto" : "none");
    }
  })(performance.now());

  return () => { alive = false; ac.abort(); ro.disconnect(); cards.forEach(c => c.el.remove()); };
}
window.dinuSkillRail = initSkillRail;
})();
