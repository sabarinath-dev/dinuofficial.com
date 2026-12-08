/* =====================================================================
   Dinu's ability card: a real 3-D card drawn with three.js.
   - The card is a thick plate with a window cut into it; behind the window
     sit layers at different depths (backdrop, smoke, Dinu, cinders), seen
     through a stencil so they only show inside the window.
   - Gilded line work is embossed and reflects a small studio; a prismatic
     band sweeps over the foil as the card turns, metal flakes glitter.
   - Opening: the card rises and spins in on a spring while a pulse of
     light sweeps across it, burning the line work white-gold, then ember.
   - Hover tilts it, drag spins it with inertia, double-click flips it.
   Content (name, skills, etc.) comes from the parent page (content/site.js).
   ===================================================================== */
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

const $ = id => document.getElementById(id);
const inFrame = window.parent !== window;
const post = m => { if (inFrame) window.parent.postMessage({ holo: m.holo, ...m }, location.origin); };
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const breathe = () => sleep(0);                          // let the page paint its loader between the heavy steps
/* phones and small tablets get a lighter card: no bloom pass, textures painted at 3/4 size,
   a lower pixel ratio. It looks the same at phone size and opens several times faster. */
const LITE = /[?&]lite=1/.test(location.search) || (!/[?&]lite=0/.test(location.search) &&
  (matchMedia("(pointer:coarse)").matches || Math.min(screen.width, screen.height) < 700 || (navigator.hardwareConcurrency || 8) <= 4));
const PS = LITE ? .75 : 1;                               // paint scale for the card-face canvases

const CARD_W = 6.3, CARD_H = 8.8, TH = 0.075;          // world units (63 x 88 mm card)
const TW = 1260, TH_PX = 1760;                          // texture size, 200 px per unit
const WIN = { x0: 107, x1: 1153, y0: 238, y1: 880 };    // window cut, in texture px
const MED = { x: 1062, y: 300, r: 84 };                 // overall-rating medallion
const px2w = (x, y) => [(x / TW - 0.5) * CARD_W, (0.5 - y / TH_PX) * CARD_H];

const DEFAULT = {
  name: "DINU SHIBU", cls: "Digital Marketer", location: "Trivandrum, Kerala", no: "No. 001", element: "Growth",
  stats: [{ k: "SEO & Search Marketing", v: 90 }, { k: "Social Media Marketing", v: 90 }, { k: "Content Marketing", v: 85 }, { k: "Google Ads", v: 80 }, { k: "Digital Strategy", v: 90 }],
  special: { name: "Data Sense", text: "Turns raw numbers into the next move, so every campaign gets sharper than the last." },
  pills: [["Based", "Trivandrum"], ["Works", "Remotely"], ["Replies", "Within a day"]],
  backLine: "Results that speak through data.", email: "", portrait: "/assets/dinu-front.webp", back: "/assets/dinu-back.webp", logo: "/assets/brand-emblem.svg",
};

let progressP = 0;
const progress = p => { progressP = Math.max(progressP, p); post({ holo: "progress", p: progressP }); };

/* ---------------------------------------------------------------------
   1. wait for the card's content from the page, fonts and images
   --------------------------------------------------------------------- */
const data = await new Promise(res => {
  if (!inFrame) return res(DEFAULT);
  const on = e => { if (e.origin === location.origin && e.data && e.data.holo === "data") { removeEventListener("message", on); res({ ...DEFAULT, ...e.data.card }); } };
  addEventListener("message", on);
  post({ holo: "hello" });
  setTimeout(() => res(DEFAULT), 2500);
});
$("markName").textContent = data.name;
progress(.08);

const loadImg = src => new Promise(res => { const im = new Image(); im.decoding = "async"; im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
const [portrait, logo, backImg] = await Promise.all([
  loadImg(data.portrait), loadImg(data.logo), data.back ? loadImg(data.back) : null,
  document.fonts.load("800 80px Syne"), document.fonts.load("600 40px Geist"), document.fonts.load("400 30px Geist"), document.fonts.load("700 30px JBMono"),
]);
progress(.22);

/* ---------------------------------------------------------------------
   2. paint the card faces on canvases
      color = what you see; mask: R = gilding, G = foil, B = line work ("wire")
   --------------------------------------------------------------------- */
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function mkCanvas(w = TW, h = TH_PX) {
  const c = document.createElement("canvas"); c.width = Math.round(w * PS); c.height = Math.round(h * PS);
  if (PS !== 1) c.getContext("2d").scale(PS, PS);      // callers keep drawing in full-size coordinates
  return c;
}

/* one painter, three passes. kinds: body, panel, gild, foil, gildfoil, ink, soft, dim, ember, red */
function painter(ctx, mode) {
  const g = ctx.createLinearGradient(0, 0, TW, TH_PX);
  g.addColorStop(0, "#ffb08f"); g.addColorStop(.28, "#e0573f"); g.addColorStop(.5, "#ffc9a8"); g.addColorStop(.72, "#c2302a"); g.addColorStop(1, "#ff9a78");
  const COLOR = { body: "#120a0c", panel: "rgba(30,14,18,.92)", gild: g, foil: "#ff3b3b", gildfoil: g, ink: "#F4F1EE", soft: "#C9C5C0", dim: "#6B6B74", ember: "#FF7A45", red: "#E11D2E", dark: "#07040a" };
  const MASK = { gild: "#ff0000", foil: "#00ff00", gildfoil: "#ffff00", ember: "#008000", red: "#004000" };
  const fillOf = k => mode === "color" ? COLOR[k] : (MASK[k] || "#000000");
  return {
    mode,
    fill(path, k) { path(); if (mode === "wire") { ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke(); } else { ctx.fillStyle = fillOf(k); ctx.fill(); } },
    stroke(path, k, lw) { path(); ctx.lineWidth = mode === "wire" ? Math.max(2, Math.min(lw, 3)) : lw; ctx.strokeStyle = mode === "wire" ? "#fff" : fillOf(k); ctx.stroke(); },
    text(s, x, y, font, k, align = "left", ls = 0) {
      ctx.font = font; ctx.textAlign = align; ctx.textBaseline = "alphabetic";
      if ("letterSpacing" in ctx) ctx.letterSpacing = ls + "px";
      if (mode === "wire") { ctx.lineWidth = 1.6; ctx.strokeStyle = "#fff"; ctx.strokeText(s, x, y); }
      else { ctx.fillStyle = fillOf(k); ctx.fillText(s, x, y); }
      if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
    },
    measure(s, font, ls = 0) { ctx.font = font; if ("letterSpacing" in ctx) ctx.letterSpacing = ls + "px"; const w = ctx.measureText(s).width; if ("letterSpacing" in ctx) ctx.letterSpacing = "0px"; return w; },
  };
}

function diamond(p, x, y, s, k) { p.fill(() => { const c = p.ctx; c.beginPath(); c.moveTo(x, y - s); c.lineTo(x + s, y); c.lineTo(x, y + s); c.lineTo(x - s, y); c.closePath(); }, k); }

function wrap(p, text, font, maxW) {
  const words = text.split(" "), lines = []; let line = "";
  for (const w of words) { const t = line ? line + " " + w : w; if (p.measure(t, font) > maxW && line) { lines.push(line); line = w; } else line = t; }
  if (line) lines.push(line); return lines;
}

function frame(p, ctx) {                     // border + corner filigree, shared by both faces
  p.stroke(() => rr(ctx, 20, 20, TW - 40, TH_PX - 40, 58), "gild", 10);
  p.stroke(() => rr(ctx, 42, 42, TW - 84, TH_PX - 84, 40), "gild", 3);
  for (const [cx, cy, sx, sy] of [[42, 42, 1, 1], [TW - 42, 42, -1, 1], [42, TH_PX - 42, 1, -1], [TW - 42, TH_PX - 42, -1, -1]]) {
    p.stroke(() => { ctx.beginPath(); ctx.arc(cx + sx * 54, cy + sy * 54, 30, 0, Math.PI * 2); }, "gild", 3);
    p.stroke(() => { ctx.beginPath(); ctx.moveTo(cx + sx * 92, cy + sy * 14); ctx.lineTo(cx + sx * 190, cy + sy * 14); ctx.moveTo(cx + sx * 14, cy + sy * 92); ctx.lineTo(cx + sx * 14, cy + sy * 190); }, "gild", 3);
    diamond(p, cx + sx * 54, cy + sy * 54, 12, "gildfoil");
  }
}

function paintFront(mode) {
  const cv = mkCanvas(), ctx = cv.getContext("2d"), p = painter(ctx, mode); p.ctx = ctx;
  if (mode !== "color") { ctx.fillStyle = "#000"; ctx.fillRect(0, 0, TW, TH_PX); }
  // body
  if (mode === "color") {
    rr(ctx, 0, 0, TW, TH_PX, 70); ctx.save(); ctx.clip();
    const bg = ctx.createLinearGradient(0, 0, 0, TH_PX); bg.addColorStop(0, "#1d0b10"); bg.addColorStop(.5, "#110a0d"); bg.addColorStop(1, "#1a080c");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, TW, TH_PX);
    // fine engraved diagonal hatch + speckle so the body has a material
    ctx.globalAlpha = .05; ctx.strokeStyle = "#ff8f87"; ctx.lineWidth = 1;
    for (let i = -TH_PX; i < TW; i += 9) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + TH_PX, TH_PX); ctx.stroke(); }
    ctx.globalAlpha = 1;
    let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 2600; i++) { ctx.fillStyle = `rgba(255,${120 + r() * 80 | 0},${100 + r() * 60 | 0},${r() * .06})`; ctx.fillRect(r() * TW, r() * TH_PX, 2, 2); }
    ctx.restore();
  } else if (mode === "mask") { /* body stays black in the mask */ }
  frame(p, ctx);

  // name banner
  const banner = () => { ctx.beginPath(); ctx.moveTo(170, 70); ctx.lineTo(1090, 70); ctx.lineTo(1132, 128); ctx.lineTo(1090, 186); ctx.lineTo(170, 186); ctx.lineTo(128, 128); ctx.closePath(); };
  p.fill(banner, "panel");
  p.stroke(banner, "gild", 5);
  p.stroke(() => { ctx.beginPath(); ctx.moveTo(186, 84); ctx.lineTo(1074, 84); ctx.lineTo(1110, 128); ctx.lineTo(1074, 172); ctx.lineTo(186, 172); ctx.lineTo(150, 128); ctx.closePath(); }, "gild", 2);
  p.text(data.name.toUpperCase(), TW / 2, 160, "800 88px Syne", "gildfoil", "center", 2);
  p.text(data.no.toUpperCase(), 180, 222, "600 22px JBMono", "dim", "left", 4);
  p.text(data.cls.toUpperCase(), 940, 222, "600 22px JBMono", "dim", "right", 4);

  // window frame (the hole is cut after)
  p.stroke(() => rr(ctx, WIN.x0 - 14, WIN.y0 - 14, WIN.x1 - WIN.x0 + 28, WIN.y1 - WIN.y0 + 28, 26), "gild", 12);
  p.stroke(() => rr(ctx, WIN.x0 - 26, WIN.y0 - 26, WIN.x1 - WIN.x0 + 52, WIN.y1 - WIN.y0 + 52, 32), "gild", 2);
  if (mode === "color") { ctx.save(); ctx.globalCompositeOperation = "destination-out"; rr(ctx, WIN.x0, WIN.y0, WIN.x1 - WIN.x0, WIN.y1 - WIN.y0, 18); ctx.fill(); ctx.restore(); }
  else if (mode === "wire") p.stroke(() => rr(ctx, WIN.x0, WIN.y0, WIN.x1 - WIN.x0, WIN.y1 - WIN.y0, 18), "gild", 2);
  for (const [x, y] of [[WIN.x0 - 14, WIN.y0 - 14], [WIN.x1 + 14, WIN.y0 - 14], [WIN.x0 - 14, WIN.y1 + 14], [WIN.x1 + 14, WIN.y1 + 14]]) diamond(p, x, y, 16, "gildfoil");

  // overall medallion over the window's top-right corner
  const ovr = Math.round(data.stats.reduce((a, s) => a + s.v, 0) / data.stats.length);
  p.fill(() => { ctx.beginPath(); ctx.arc(MED.x, MED.y, MED.r, 0, Math.PI * 2); }, "panel");
  p.stroke(() => { ctx.beginPath(); ctx.arc(MED.x, MED.y, MED.r, 0, Math.PI * 2); }, "gild", 8);
  p.stroke(() => { ctx.beginPath(); ctx.arc(MED.x, MED.y, MED.r - 14, 0, Math.PI * 2); }, "gild", 2);
  p.text(String(ovr), MED.x, MED.y + 18, "800 64px Syne", "gildfoil", "center");
  p.text("OVR", MED.x, MED.y + 50, "700 18px JBMono", "ember", "center", 4);

  // element tag on the window's bottom-left edge
  const tagF = "700 22px JBMono", tw = p.measure(data.element.toUpperCase(), tagF, 5) + 56;
  p.fill(() => rr(ctx, WIN.x0 + 30, WIN.y1 - 26, tw, 52, 26), "panel");
  p.stroke(() => rr(ctx, WIN.x0 + 30, WIN.y1 - 26, tw, 52, 26), "gild", 3);
  p.text(data.element.toUpperCase(), WIN.x0 + 30 + tw / 2 + 2, WIN.y1 + 8, tagF, "ember", "center", 5);

  // class line
  const cl = `${data.cls}  ·  ${data.location}`.toUpperCase();
  p.text(cl, TW / 2, 966, "600 27px JBMono", "soft", "center", 5);
  p.stroke(() => { ctx.beginPath(); ctx.moveTo(150, 990); ctx.lineTo(TW - 150, 990); }, "gild", 2);
  diamond(p, TW / 2, 990, 9, "gildfoil");

  // stats panel
  const P0 = 1020, P1 = 1480;
  p.fill(() => rr(ctx, WIN.x0, P0, WIN.x1 - WIN.x0, P1 - P0, 26), "panel");
  p.stroke(() => rr(ctx, WIN.x0, P0, WIN.x1 - WIN.x0, P1 - P0, 26), "gild", 4);
  p.stroke(() => rr(ctx, WIN.x0 + 12, P0 + 12, WIN.x1 - WIN.x0 - 24, P1 - P0 - 24, 18), "gild", 1.5);
  const rows = data.stats.slice(0, 5), rh = (P1 - P0 - 60) / rows.length;
  rows.forEach((s, i) => {
    const y = P0 + 30 + rh * i + rh / 2;
    let lf = 600, lab = s.k; while (p.measure(lab, `${lf} 38px Geist`) > 500 && lf > 0) { lab = lab.slice(0, -2) + "…"; }
    p.text(lab, 150, y + 13, "600 38px Geist", "ink");
    for (let d = 0; d < 10; d++) {
      const x = 690 + d * 34, on = s.v / 10 - d;
      if (on >= .99) p.fill(() => { ctx.beginPath(); ctx.arc(x, y, 9.5, 0, Math.PI * 2); }, d >= 7 ? "ember" : "red");
      else if (on > 0) { p.stroke(() => { ctx.beginPath(); ctx.arc(x, y, 8.5, 0, Math.PI * 2); }, "dim", 2); p.fill(() => { ctx.beginPath(); ctx.arc(x, y, 9.5, Math.PI / 2, Math.PI * 1.5); }, "ember"); }
      else p.stroke(() => { ctx.beginPath(); ctx.arc(x, y, 8.5, 0, Math.PI * 2); }, "dim", 2);
    }
    p.text(String(s.v), 1112, y + 17, "800 46px Syne", "gildfoil", "right");
    if (i < rows.length - 1) p.stroke(() => { ctx.setLineDash([3, 9]); ctx.beginPath(); ctx.moveTo(150, y + rh / 2); ctx.lineTo(1110, y + rh / 2); }, "dim", 2), ctx.setLineDash([]);
  });

  // special ability
  p.text("★ " + data.special.name.toUpperCase(), 150, 1538, "700 26px JBMono", "ember", "left", 5);
  wrap(p, data.special.text, "400 29px Geist", 960).slice(0, 2).forEach((l, i) => p.text(l, 150, 1580 + i * 36, "400 29px Geist", "soft"));

  // footer pills
  const pf = "600 21px JBMono", vf = "600 24px Geist";
  const widths = data.pills.map(([k, v]) => p.measure(k.toUpperCase(), pf, 3) + p.measure(v, vf) + 66);
  const gap = 18, total = widths.reduce((a, b) => a + b, 0) + gap * (widths.length - 1);
  let x = (TW - total) / 2;
  data.pills.forEach(([k, v], i) => {
    const w = widths[i], y = 1648;
    p.fill(() => rr(ctx, x, y, w, 50, 25), "panel"); p.stroke(() => rr(ctx, x, y, w, 50, 25), "gild", 2);
    p.text(k.toUpperCase(), x + 24, y + 33, pf, "dim", "left", 3);
    p.text(v, x + 24 + p.measure(k.toUpperCase(), pf, 3) + 16, y + 34, vf, "ink");
    x += w + gap;
  });
  return cv;
}

function paintBack(mode) {
  const cv = mkCanvas(), ctx = cv.getContext("2d"), p = painter(ctx, mode); p.ctx = ctx;
  if (mode !== "color") { ctx.fillStyle = "#000"; ctx.fillRect(0, 0, TW, TH_PX); }
  const cx = TW / 2, cy = 760;
  if (mode === "color") {
    rr(ctx, 0, 0, TW, TH_PX, 70); ctx.save(); ctx.clip();
    const bg = ctx.createRadialGradient(cx, cy, 40, cx, cy, 1100); bg.addColorStop(0, "#4a0c13"); bg.addColorStop(.45, "#1a080c"); bg.addColorStop(1, "#0c0709");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, TW, TH_PX); ctx.restore();
  }
  frame(p, ctx);
  // rose window: rings and spokes
  for (let i = 0; i < 9; i++) p.stroke(() => { ctx.beginPath(); ctx.arc(cx, cy, 120 + i * 52, 0, Math.PI * 2); }, i % 3 === 0 ? "gildfoil" : "gild", i % 3 === 0 ? 4 : 1.6);
  for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2, r0 = i % 2 ? 172 : 224, r1 = 536; p.stroke(() => { ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); }, "gild", 1.4); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; diamond(p, cx + Math.cos(a) * 536, cy + Math.sin(a) * 536, 14, "gildfoil"); }
  if (backImg) backFigure(ctx, mode, cx);       // Dinu from behind, the D logo on the shirt takes the medallion's place
  else p.fill(() => { ctx.beginPath(); ctx.arc(cx, cy, 150, 0, Math.PI * 2); }, "panel");
  if (!backImg) p.stroke(() => { ctx.beginPath(); ctx.arc(cx, cy, 150, 0, Math.PI * 2); }, "gild", 6);
  if (logo && !backImg) {
    const h = 190, w = h * logo.width / logo.height;
    if (mode === "color") ctx.drawImage(logo, cx - w / 2, cy - h / 2, w, h);
    else { // logo silhouette as foil (mask) or outline (wire)
      const t = mkCanvas(TW, TH_PX), tc = t.getContext("2d"); tc.drawImage(logo, cx - w / 2, cy - h / 2, w, h);
      tc.globalCompositeOperation = "source-in"; tc.fillStyle = mode === "mask" ? "#ffff00" : "#ffffff"; tc.fillRect(0, 0, TW, TH_PX);
      ctx.drawImage(t, 0, 0, TW, TH_PX);
    }
  }
  p.text(data.name.toUpperCase(), cx, 1430, "800 92px Syne", "gildfoil", "center", 3);
  wrap(p, data.backLine, "400 38px Geist", 900).slice(0, 2).forEach((l, i) => p.text(l, cx, 1500 + i * 48, "400 38px Geist", "soft", "center"));
  if (data.email) p.text(data.email, cx, 1640, "600 24px JBMono", "dim", "center", 3);
  p.text("ABILITY CARD  ·  " + data.no.toUpperCase(), cx, 150, "600 24px JBMono", "dim", "center", 6);
  return cv;
}

/* back-face figure: printed over the rose window, fading out at the waist.
   In the mask and wire passes it is a black silhouette, so no gilding or line work shows through it. */
function backFigure(ctx, mode, cx) {
  const w = 1060, h = w * backImg.height / backImg.width, x = cx - w / 2, y = 236;
  const t = mkCanvas(TW, TH_PX), tc = t.getContext("2d");
  tc.drawImage(backImg, x, y, w, h);
  tc.globalCompositeOperation = "destination-in";
  const f = tc.createLinearGradient(0, y, 0, y + h); f.addColorStop(0, "#000"); f.addColorStop(.7, "#000"); f.addColorStop(.97, "rgba(0,0,0,0)");
  tc.fillStyle = f; tc.fillRect(0, 0, TW, TH_PX);
  if (mode === "color") {
    const g = ctx.createRadialGradient(cx, y + h * .42, 30, cx, y + h * .42, 560);
    g.addColorStop(0, "rgba(225,29,46,.42)"); g.addColorStop(.55, "rgba(225,29,46,.12)"); g.addColorStop(1, "rgba(225,29,46,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, y + h * .42, 560, 0, Math.PI * 2); ctx.fill();
  } else { tc.globalCompositeOperation = "source-in"; tc.fillStyle = "#000"; tc.fillRect(0, 0, TW, TH_PX); }
  ctx.drawImage(t, 0, 0, TW, TH_PX);
}

/* merge the mask and wire passes into one RGB texture */
function buildMask(paint) {
  const m = paint("mask"), w = paint("wire");
  const W = m.width, H = m.height, mc = m.getContext("2d"), md = mc.getImageData(0, 0, W, H), wd = w.getContext("2d").getImageData(0, 0, W, H).data, d = md.data;
  for (let i = 0; i < d.length; i += 4) { d[i + 2] = wd[i]; d[i + 3] = 255; }
  mc.putImageData(md, 0, 0); return m;
}

/* the scene behind the window: crimson sky, a burning ring, a skyline */
function paintWindowBg() {
  const W = 1400, H = 900, cv = mkCanvas(W, H), c = cv.getContext("2d");
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#1a0306"); g.addColorStop(.55, "#3a0a0f"); g.addColorStop(.78, "#16050a"); g.addColorStop(1, "#060204");
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const sx = W * .66, sy = H * .4;
  let rg = c.createRadialGradient(sx, sy, 0, sx, sy, 520); rg.addColorStop(0, "rgba(255,90,60,.6)"); rg.addColorStop(.25, "rgba(225,29,46,.3)"); rg.addColorStop(1, "rgba(225,29,46,0)");
  c.fillStyle = rg; c.fillRect(0, 0, W, H);
  c.strokeStyle = "rgba(255,170,130,.9)"; c.lineWidth = 6; c.beginPath(); c.arc(sx, sy, 150, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = "rgba(255,90,70,.5)"; c.lineWidth = 2; for (const r of [185, 230, 300]) { c.beginPath(); c.arc(sx, sy, r, 0, Math.PI * 2); c.stroke(); }
  // big ghosted monogram
  c.font = "800 520px Syne"; c.textAlign = "center"; c.fillStyle = "rgba(255,59,59,.07)"; c.fillText("DX", W * .3, H * .72);
  // perspective grid floor
  c.strokeStyle = "rgba(255,59,59,.22)"; c.lineWidth = 1.5;
  const hz = H * .72;
  for (let i = -20; i <= 20; i++) { c.beginPath(); c.moveTo(W / 2 + i * 22, hz); c.lineTo(W / 2 + i * 190, H); c.stroke(); }
  for (let k = 0; k < 9; k++) { const y = hz + (H - hz) * Math.pow(k / 8, 2); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  // skyline
  let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let x = 0; x < W;) {
    const w = 30 + r() * 70, h = 60 + r() * 220 * (1 - Math.abs(x / W - .66) * .8), y = hz - h;
    c.fillStyle = "#0a0306"; c.fillRect(x, y, w, h + 2);
    for (let wy = y + 12; wy < hz - 8; wy += 16) for (let wx = x + 8; wx < x + w - 8; wx += 14) if (r() < .18) { c.fillStyle = `rgba(255,${110 + r() * 80 | 0},70,${.3 + r() * .5})`; c.fillRect(wx, wy, 4, 6); }
    x += w + 4 + r() * 10;
  }
  return cv;
}

const frontCol = paintFront("color"); await breathe();
const frontMask = buildMask(paintFront);
progress(.36); await breathe();
const backCol = paintBack("color"); await breathe();
const backMask = buildMask(paintBack);
const winBg = paintWindowBg();
progress(.5); await breathe();

/* ---------------------------------------------------------------------
   3. renderer, scene, camera
   --------------------------------------------------------------------- */
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, stencil: true, powerPreference: "high-performance" });
} catch (e) { post({ holo: "fail" }); throw e; }
renderer.domElement.addEventListener("webglcontextlost", e => { e.preventDefault(); post({ holo: "fail" }); });
const DPR = Math.min(devicePixelRatio || 1, LITE ? 1.5 : 1.75);
renderer.setPixelRatio(DPR);
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
$("scene").appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(24, innerWidth / innerHeight, .5, 200);
const root = new THREE.Group(); scene.add(root);

const tex = (cv, srgb = true) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true; return t; };

const U = {
  uTime: { value: 0 }, uHover: { value: 0 }, uLightDir: { value: new THREE.Vector3(0, .4, 1).normalize() },
  uRootRot: { value: new THREE.Matrix3() }, uCardO: { value: new THREE.Vector3() },
  uScanC: { value: new THREE.Vector4(0, 0, 0, 1) }, uScanQ: { value: new THREE.Vector4(1, 0, 1, 0) },
};

const COMMON = /* glsl */`
uniform float uTime, uHover;
uniform vec3 uLightDir, uCardO;
uniform mat3 uRootRot;
uniform vec4 uScanC, uScanQ;
float hash12(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
vec2 hash22(vec2 p){vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.xx+p3.yz)*p3.zy);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x),mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vnoise(p);p=p*2.03+vec2(17.3,9.1);a*=.5;}return s;}
vec3 axisT(){return normalize(uRootRot*vec3(1.,0.,0.));}
vec3 axisB(){return normalize(uRootRot*vec3(0.,1.,0.));}
vec3 axisN(){return normalize(uRootRot*vec3(0.,0.,1.));}
/* prismatic colour, pulled toward the crimson/ember palette */
vec3 holo(float x){ vec3 c=.5+.5*cos(6.28318*(x+vec3(0.,.33,.67))); return mix(c,vec3(1.,.42,.32),.3); }
/* a small studio: dark floor, a warm ember bounce low left, a cool rim right, and the softbox that follows the pointer */
vec3 studio(vec3 R){
  vec3 c=mix(vec3(.012,.008,.009),vec3(.08,.05,.05),smoothstep(-.4,.7,R.y));
  c+=vec3(1.,.32,.16)*.34*pow(max(dot(R,normalize(vec3(-.45,-.6,.6))),0.),4.);
  c+=vec3(.6,.62,.75)*.18*pow(max(dot(R,normalize(vec3(.85,.35,.35))),0.),6.);
  float l=max(dot(R,uLightDir),0.);
  c+=vec3(1.,.94,.86)*(2.4*pow(l,48.)+.16*pow(l,8.));
  return c;
}
/* one prismatic band that crosses the whole card as it turns */
float sweepX(vec2 uv,vec3 V){
  vec2 v2=vec2(dot(V,axisT()),dot(V,axisB()));
  vec2 l2=vec2(dot(uLightDir,axisT()),dot(uLightDir,axisB()));
  return dot(uv-.5,vec2(.85,.53))-(v2.x*1.35+v2.y*.9+l2.x*.45);
}
/* metal flakes that flash only when their own normal meets the light */
vec3 glitter(vec2 p,vec3 N,vec3 V,vec3 T,vec3 B,float density,float power){
  vec2 id=floor(p),f=fract(p);
  float on=step(1.-density,hash12(id+7.7));
  float d=length(f-(.25+.5*hash22(id)));
  float flake=smoothstep(.32,.0,d);
  vec2 tilt=(hash22(id+3.3)-.5)*.9;
  vec3 fn=normalize(N+T*tilt.x+B*tilt.y);
  float s=pow(max(dot(fn,normalize(uLightDir+V)),0.),power);
  return holo(hash12(id+1.9))*mix(.5,1.,hash12(id))*s*flake*on;
}
/* the opening pulse: a sphere grows from behind the lower-left of the card.
   Ahead of it the card is dark; at its front the line work burns white-gold;
   behind it the card fades up and the lines cool to embers. */
vec3 scanFlat(vec3 wp){ vec3 N=axisN(); return wp-N*dot(wp-uCardO,N); }
float scanAhead(vec3 wp){
  float D=length(scanFlat(wp)-uScanC.xyz);
  float R=uScanC.w*pow(max(uScanQ.y,0.),uScanQ.x);
  return D-R;
}
`;

/* ---------- the plate (front and back faces) ---------- */
const PLATE_VERT = /* glsl */`
varying vec2 vUv; varying vec3 vW; varying vec3 vN, vT, vB;
void main(){
  vUv=uv;
  vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz;
  vN=normalize(mat3(modelMatrix)*normal); vT=normalize(mat3(modelMatrix)*vec3(1.,0.,0.)); vB=normalize(mat3(modelMatrix)*vec3(0.,1.,0.));
  gl_Position=projectionMatrix*viewMatrix*w;
}`;
const PLATE_FRAG = /* glsl */`
${COMMON}
uniform sampler2D tCol, tMask; uniform vec2 uTexel; uniform float uSide;
varying vec2 vUv; varying vec3 vW; varying vec3 vN, vT, vB;
float hgt(vec2 uv){ vec3 m=texture2D(tMask,uv).rgb; return m.r*.8+m.g*.35+m.b*.25; }
void main(){
  vec4 col=texture2D(tCol,vUv);
  if(col.a<.5) discard;
  vec3 m=texture2D(tMask,vUv).rgb; float gild=m.r, foil=m.g, wire=m.b;
  vec3 T=vT*uSide, B=vB, N0=vN;
  float hx=hgt(vUv+vec2(uTexel.x,0.))-hgt(vUv-vec2(uTexel.x,0.));
  float hy=hgt(vUv+vec2(0.,uTexel.y))-hgt(vUv-vec2(0.,uTexel.y));
  vec3 N=normalize(N0-(T*hx-B*hy)*1.6);
  vec3 V=normalize(cameraPosition-vW), L=normalize(uLightDir), R=reflect(-V,N);
  vec3 base=col.rgb;
  float diff=.3+.7*max(dot(N,L),0.);
  vec3 env=studio(R);
  vec3 c=base*diff*.85+env*.06;
  vec3 metal=base*(env*2.6+.12);
  c=mix(c,metal,gild);
  // broad foil rainbow by viewing angle, and the sweeping prismatic band
  float sx=sweepX(vUv,V);
  float band=exp(-sx*sx/(.075*.075));
  c+=holo(dot(V,T)*.9+dot(V,B)*.7+vUv.x*.6+vUv.y*.3)*foil*(.2+.25*uHover);
  c+=holo(sx*2.2+vUv.y*.4)*band*(foil*1.6+gild*.6+.06)*(.75+.6*uHover);
  // flakes
  vec3 Ts=normalize(T), Bs=normalize(B);
  c+=glitter(vUv*vec2(150.,209.),N,V,Ts,Bs,.16,260.)*(.25+foil*2.4+gild*1.1)*1.4;
  // soft glare
  float g=pow(max(dot(R,L),0.),36.);
  c+=vec3(1.,.93,.86)*g*(.18+gild*1.3+foil*.5);
  // opening pulse
  if(uScanQ.w>.5){
    float a=scanAhead(vW);
    float lit=smoothstep(.05,-1.1,a);
    float behind=step(a,0.);
    float burn=behind*smoothstep(-3.2,0.,a);
    vec3 heat=mix(vec3(1.,.18,.06)*1.6,vec3(1.,.86,.66)*9.,smoothstep(-.5,0.,a));
    float front=exp(-a*a/.015);
    c=c*lit+wire*heat*burn+front*vec3(1.,.32,.16)*(.5+wire*2.);
  }
  gl_FragColor=vec4(c,1.);
}`;

const plateMat = (col, mask, side) => new THREE.ShaderMaterial({
  uniforms: { ...U, tCol: { value: tex(col) }, tMask: { value: tex(mask, false) }, uTexel: { value: new THREE.Vector2(1.2 / TW, 1.2 / TH_PX) }, uSide: { value: side } },
  vertexShader: PLATE_VERT, fragmentShader: PLATE_FRAG,
});

const frontPlate = new THREE.Mesh(new THREE.PlaneGeometry(CARD_W, CARD_H), plateMat(frontCol, frontMask, 1));
frontPlate.position.z = TH / 2 + .001; root.add(frontPlate);
const backGeo = new THREE.PlaneGeometry(CARD_W, CARD_H);
const backPlate = new THREE.Mesh(backGeo, plateMat(backCol, backMask, -1));
backPlate.rotation.y = Math.PI; backPlate.position.z = -TH / 2 - .001; root.add(backPlate);

/* ---------- the card's edge: a rounded slab with the window cut through it ---------- */
{
  const s = new THREE.Shape(), w = CARD_W / 2, h = CARD_H / 2, r = .35;
  s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h);
  s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h);
  const [ax, ay] = px2w(WIN.x0, WIN.y1), [bx, by] = px2w(WIN.x1, WIN.y0), hr = .09, hole = new THREE.Path();
  hole.moveTo(ax + hr, ay); hole.lineTo(bx - hr, ay); hole.quadraticCurveTo(bx, ay, bx, ay + hr); hole.lineTo(bx, by - hr); hole.quadraticCurveTo(bx, by, bx - hr, by);
  hole.lineTo(ax + hr, by); hole.quadraticCurveTo(ax, by, ax, by - hr); hole.lineTo(ax, ay + hr); hole.quadraticCurveTo(ax, ay, ax + hr, ay);
  s.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(s, { depth: TH, bevelEnabled: false, curveSegments: 10 });
  g.translate(0, 0, -TH / 2);
  const edge = new THREE.ShaderMaterial({
    uniforms: U, vertexShader: PLATE_VERT,
    fragmentShader: /* glsl */`${COMMON}
      varying vec2 vUv; varying vec3 vW; varying vec3 vN, vT, vB;
      void main(){ vec3 V=normalize(cameraPosition-vW), N=normalize(vN), R=reflect(-V,N);
        vec3 c=vec3(.35,.06,.07)*(studio(R)*2.2+.05)+vec3(.9,.45,.35)*pow(max(dot(R,uLightDir),0.),20.);
        if(uScanQ.w>.5) c*=smoothstep(.05,-1.1,scanAhead(vW));
        gl_FragColor=vec4(c,1.); }`,
  });
  const hidden = new THREE.MeshBasicMaterial({ visible: false });
  root.add(new THREE.Mesh(g, [hidden, edge]));
}

/* ---------- the window: a stencil portal and the layers behind it ---------- */
const [wx0, wy0] = px2w(WIN.x0, WIN.y1), [wx1, wy1] = px2w(WIN.x1, WIN.y0);
const WW = wx1 - wx0, WH = wy1 - wy0, WCX = (wx0 + wx1) / 2, WCY = (wy0 + wy1) / 2;
{
  const portal = new THREE.Mesh(new THREE.PlaneGeometry(WW, WH), new THREE.MeshBasicMaterial({
    colorWrite: false, depthWrite: false, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp,
  }));
  portal.position.set(WCX, WCY, TH / 2); portal.renderOrder = 1; root.add(portal);
}
const inWindow = m => Object.assign(m, { stencilWrite: true, stencilRef: 1, stencilFunc: THREE.EqualStencilFunc, stencilZPass: THREE.KeepStencilOp, stencilFail: THREE.KeepStencilOp });

const LAYER_VERT = /* glsl */`varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
const scanLit = /* glsl */`float scanLit(vec3 wp){ return uScanQ.w>.5 ? smoothstep(.05,-1.1,scanAhead(wp)) : 1.; }`;

// backdrop: painted sky + slowly turning rays from the burning ring + flicker
{
  const d = 1.25, k = 1.75;
  const m = inWindow(new THREE.ShaderMaterial({
    uniforms: { ...U, tBg: { value: tex(winBg) } }, vertexShader: LAYER_VERT, depthWrite: false,
    fragmentShader: /* glsl */`${COMMON}${scanLit} uniform sampler2D tBg; varying vec2 vUv; varying vec3 vW;
      void main(){ vec3 c=texture2D(tBg,vUv).rgb; vec2 sp=vec2(.66,.6); vec2 d=vUv-sp; d.x*=1.55; float a=atan(d.y,d.x), r=length(d);
        float rays=pow(.5+.5*sin(a*14.+uTime*.25),6.)*smoothstep(.75,.12,r)*smoothstep(.06,.16,r);
        float fl=.85+.15*vnoise(vec2(uTime*2.3,0.));
        c+=vec3(1.,.3,.18)*rays*.16*fl; c+=vec3(1.,.45,.3)*smoothstep(.1,0.,abs(r-.12))*.25*fl; c*=.8;
        float smoke=fbm(vUv*vec2(3.,2.)+vec2(uTime*.03,-uTime*.05)); c+=vec3(.5,.06,.08)*smoke*smoke*.4;
        gl_FragColor=vec4(c*scanLit(vW),1.); }`,
  }));
  const q = new THREE.Mesh(new THREE.PlaneGeometry(WW * k, WH * k), m);
  q.position.set(WCX, WCY, -d); q.renderOrder = 2; root.add(q);
}
// drifting smoke in between
{
  const m = inWindow(new THREE.ShaderMaterial({
    uniforms: U, vertexShader: LAYER_VERT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    fragmentShader: /* glsl */`${COMMON}${scanLit} varying vec2 vUv; varying vec3 vW;
      void main(){ float n=fbm(vUv*vec2(4.,2.6)+vec2(-uTime*.06,uTime*.02)); float s=smoothstep(.45,.9,n)*smoothstep(1.,.35,vUv.y);
        gl_FragColor=vec4(vec3(.9,.18,.14)*s*.35*scanLit(vW),1.); }`,
  }));
  const q = new THREE.Mesh(new THREE.PlaneGeometry(WW * 1.5, WH * 1.5), m);
  q.position.set(WCX, WCY, -.62); q.renderOrder = 3; root.add(q);
}
// Dinu, cut out, standing in front of the sky, with an ember rim light
if (portrait) {
  const h = WH * 1.06, w = h * portrait.width / portrait.height;
  const t = new THREE.Texture(portrait); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; t.anisotropy = 8;
  const m = inWindow(new THREE.ShaderMaterial({
    uniforms: { ...U, tSub: { value: t }, uTx: { value: new THREE.Vector2(1 / portrait.width, 1 / portrait.height) } }, vertexShader: LAYER_VERT, transparent: true, depthWrite: false,
    fragmentShader: /* glsl */`${COMMON}${scanLit} uniform sampler2D tSub; uniform vec2 uTx; varying vec2 vUv; varying vec3 vW;
      void main(){ vec4 s=texture2D(tSub,vUv); if(s.a<.02) discard;
        vec2 lo=normalize(vec2(dot(uLightDir,axisT()),dot(uLightDir,axisB()))+vec2(.001))*uTx*9.;
        float rim=clamp(s.a-texture2D(tSub,vUv+lo).a,0.,1.);
        float rim2=clamp(s.a-texture2D(tSub,vUv-vec2(-.6,.3)*uTx*12.).a,0.,1.);
        vec3 c=s.rgb*(.82+.25*uHover)+vec3(1.,.42,.25)*rim*1.6+vec3(1.,.2,.15)*rim2*.8;
        c*=mix(.55,1.,smoothstep(0.,.35,vUv.y));
        gl_FragColor=vec4(c*scanLit(vW),s.a); }`,
  }));
  const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
  q.position.set(WCX - WW * .1, wy0 + h / 2 - WH * .04, -.28); q.renderOrder = 4; root.add(q);
}
// cinders rising inside the window
{
  const n = 140, P = [], S = [];
  let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) { P.push(WCX + (r() - .5) * WW, wy0 + r() * WH, -.15 - r() * .9); S.push(r(), r()); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("aSeed", new THREE.Float32BufferAttribute(S, 2));
  const m = inWindow(new THREE.ShaderMaterial({
    uniforms: { ...U, uPx: { value: DPR } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`uniform float uTime, uPx; attribute vec2 aSeed; varying float vA;
      void main(){ vec3 p=position; float t=fract(aSeed.x+uTime*(.05+.08*aSeed.y)); p.y+=t*${WH.toFixed(3)}; p.y=mod(p.y-${wy0.toFixed(3)},${WH.toFixed(3)})+${wy0.toFixed(3)}; p.x+=sin(uTime*.7+aSeed.y*20.)*.08;
        vA=sin(t*3.14159)*(.4+.6*aSeed.y); vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv; gl_PointSize=uPx*(1.6+3.2*aSeed.x)*(14./-mv.z); }`,
    fragmentShader: /* glsl */`varying float vA; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,0.,d); gl_FragColor=vec4(vec3(1.,.42,.2)*2.2*a*vA,1.); }`,
  }));
  const pts = new THREE.Points(g, m); pts.renderOrder = 5; pts.frustumCulled = false; root.add(pts);
}
// the window's glass: a faint film that catches the light and the sweep
{
  const m = inWindow(new THREE.ShaderMaterial({
    uniforms: U, vertexShader: PLATE_VERT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    fragmentShader: /* glsl */`${COMMON} varying vec2 vUv; varying vec3 vW; varying vec3 vN, vT, vB;
      void main(){ vec3 V=normalize(cameraPosition-vW), N=normalize(vN), R=reflect(-V,N);
        float fr=pow(1.-max(dot(N,V),0.),3.);
        float sx=sweepX(vec2(mix(${(WIN.x0 / TW).toFixed(4)},${(WIN.x1 / TW).toFixed(4)},vUv.x),mix(${(1 - WIN.y1 / TH_PX).toFixed(4)},${(1 - WIN.y0 / TH_PX).toFixed(4)},vUv.y)),V);
        vec3 c=studio(R)*.16+vec3(1.,.5,.4)*fr*.12+holo(sx*2.+vUv.y*.3)*exp(-sx*sx/.006)*.12;
        c+=vec3(1.,.95,.88)*pow(max(dot(R,uLightDir),0.),90.)*.9;
        if(uScanQ.w>.5) c*=smoothstep(.05,-1.1,scanAhead(vW));
        gl_FragColor=vec4(c,1.); }`,
  }));
  const q = new THREE.Mesh(new THREE.PlaneGeometry(WW, WH), m);
  q.position.set(WCX, WCY, TH / 2 + .002); q.renderOrder = 6; root.add(q);
}

/* ---------- cinders thrown off the card by the opening pulse ---------- */
{
  const n = 700, P = [], S = [];
  let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) { const [x, y] = px2w(r() * TW, r() * TH_PX); P.push(x, y, TH / 2 + .03); S.push(r(), r()); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("aSeed", new THREE.Float32BufferAttribute(S, 2));
  const m = new THREE.ShaderMaterial({
    uniforms: { ...U, uPx: { value: DPR } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`${COMMON} uniform float uPx; attribute vec2 aSeed; varying float vAge, vA;
      void main(){ vec3 w=(modelMatrix*vec4(position,1.)).xyz;
        float D=length(scanFlat(w)-uScanC.xyz), life=mix(.6,1.6,aSeed.x);
        float age=uScanQ.y-pow(D/uScanC.w,1./uScanQ.x)-aSeed.y*.2;
        vAge=age/life; vA=uScanQ.w*step(0.,age)*step(age,life)*step(.45,fract(aSeed.x*5.3+aSeed.y*2.1));
        vec3 N=axisN(); vec3 p=w+N*(.05+.5*age*(.5+aSeed.y))+vec3(0.,1.1*age+.9*age*age,0.); p.x+=sin(age*5.+aSeed.x*40.)*.12*age;
        vec4 mv=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv; gl_PointSize=vA>0.?uPx*mix(3.2,1.2,vAge)*(.7+.6*aSeed.y):0.; }`,
    fragmentShader: /* glsl */`varying float vAge, vA; void main(){ if(vA<=0.) discard; float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.1,d);
      vec3 c=mix(vec3(1.,.85,.6)*6.,vec3(1.,.2,.06)*1.5,clamp(vAge*1.4,0.,1.)); gl_FragColor=vec4(c*a*(1.-vAge),1.); }`,
  });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 7; root.add(pts);
}

/* ---------- the room around the card: deep crimson smoke and floating embers ---------- */
{
  const m = new THREE.ShaderMaterial({
    uniforms: U, depthWrite: false,
    vertexShader: LAYER_VERT,
    fragmentShader: /* glsl */`${COMMON} varying vec2 vUv;
      void main(){ vec2 p=vUv-vec2(.5,.47); p.x*=1.6; float r=length(p);
        vec3 c=mix(vec3(.034,.011,.012),vec3(.004,.003,.004),smoothstep(0.,.5,r));
        float s=fbm(vUv*vec2(3.,2.)+vec2(uTime*.012,-uTime*.02)); c+=vec3(.05,.01,.012)*s*s*smoothstep(.9,.1,r);
        gl_FragColor=vec4(c,1.); }`,
  });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(150, 90), m); q.position.z = -40; scene.add(q);
}
const embers = (() => {
  const n = 260, P = [], S = [];
  let s = 9; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) { P.push((r() - .5) * 46, (r() - .5) * 30, -26 + r() * 30); S.push(r(), r()); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("aSeed", new THREE.Float32BufferAttribute(S, 2));
  const m = new THREE.ShaderMaterial({
    uniforms: { ...U, uPx: { value: DPR } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`uniform float uTime, uPx; attribute vec2 aSeed; varying float vA, vB;
      void main(){ vec3 p=position; p.y=mod(p.y+15.+uTime*(.25+.5*aSeed.x),30.)-15.; p.x+=sin(uTime*.3+aSeed.y*30.)*.8;
        vec4 mv=modelViewMatrix*vec4(p,1.); float z=-mv.z; vB=clamp(abs(z-30.)/22.,0.,1.);
        vA=(.35+.65*fract(sin(aSeed.x*91.)*43758.))*(.6+.4*sin(uTime*(1.+aSeed.y*2.)+aSeed.x*30.));
        gl_Position=projectionMatrix*mv; gl_PointSize=uPx*(2.+aSeed.y*3.+vB*16.)*(30./z); }`,
    fragmentShader: /* glsl */`varying float vA, vB; void main(){ float d=length(gl_PointCoord-.5); float a=mix(smoothstep(.5,.15,d),smoothstep(.5,.42,d)*.55+smoothstep(.42,0.,d)*.2,vB);
      gl_FragColor=vec4(vec3(1.,.38,.16)*a*vA*mix(1.6,.5,vB),1.); }`,
  });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; scene.add(pts); return pts;
})();

progress(.66);

/* ---------- post: bloom, then a finish pass (intro fade, vignette, grain), then tone mapping ---------- */
const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: true, stencilBuffer: true });
const composer = new EffectComposer(renderer, rt);
composer.addPass(new RenderPass(scene, camera));
let bloom = null;                                       // the glow pass is skipped on the light (phone) path
if (!LITE) {
  try { const { UnrealBloomPass } = await import("three/addons/postprocessing/UnrealBloomPass.js"); bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), .42, .4, 1.1); composer.addPass(bloom); } catch (e) {}
}
const finish = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uIntro: { value: 0 }, uTime: { value: 0 }, uAspect: { value: 1 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: /* glsl */`uniform sampler2D tDiffuse; uniform float uIntro, uTime, uAspect; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
    void main(){ vec3 c=texture2D(tDiffuse,vUv).rgb; vec2 p=(vUv-.5)*vec2(uAspect,1.);
      float vig=smoothstep(1.25,.25,length(p)); c*=mix(.55,1.,vig);
      c*=smoothstep(0.,.35,uIntro);
      c+=(h(vUv*vec2(913.,577.)+fract(uTime*7.))-.5)*.018;
      gl_FragColor=vec4(c,1.); }`,
});
composer.addPass(finish);
composer.addPass(new OutputPass());

/* ---------- layout: the card fills about two thirds of the height, or most of the width on phones ---------- */
const state = {
  rot: new THREE.Vector2(0, Math.PI + 1.1), vel: new THREE.Vector2(), face: 0, drag: false, inertia: false, spin: -1,
  ptr: { x: 0, y: 0, t: -99, inside: false }, hover: 0, time: 0, introT: 0, scanT: -1, lastInput: 0, zoom: 1, last: { x: 0, y: 0, t: 0 }, started: false,
};
function layout() {
  const w = innerWidth, h = innerHeight, asp = w / h;
  renderer.setSize(w, h); composer.setSize(w, h); if (bloom) bloom.setSize(w / 2, h / 2);
  camera.aspect = asp;
  const fov = 24, t = Math.tan(THREE.MathUtils.degToRad(fov / 2));
  const fillH = asp < .8 ? .6 : .66, fillW = .8;
  const dH = CARD_H / fillH / 2 / t, dW = CARD_W / fillW / 2 / (t * asp);
  camera.fov = fov; camera.position.set(0, 0, Math.max(dH, dW) / state.zoom); camera.lookAt(0, 0, 0);
  camera.updateProjectionMatrix();
  finish.uniforms.uAspect.value = asp;
}
addEventListener("resize", layout);
layout();

/* ---------- input: hover tilts, drag spins with inertia, double-click flips ---------- */
const touch = () => { state.lastInput = state.time; };
const hideHint = () => $("hint").classList.add("gone");
const nearestFace = y => Math.round(y / Math.PI) * Math.PI;
const nearestFront = y => Math.round(y / (2 * Math.PI)) * 2 * Math.PI;
const isFront = y => Math.abs(Math.round(y / Math.PI)) % 2 === 0;
function flip() { state.face = nearestFace(state.rot.y) + Math.PI; state.inertia = false; state.spin = -1; touch(); hideHint(); }
{
  const el = renderer.domElement, C = THREE.MathUtils.clamp;
  const toN = e => ({ x: C((e.clientX / innerWidth - .5) / .45, -1.3, 1.3), y: C(-(e.clientY / innerHeight - .5) / .5, -1.3, 1.3) });
  addEventListener("pointermove", e => {
    const n = toN(e);
    if (state.drag) {
      const dx = e.clientX - state.last.x, dy = e.clientY - state.last.y, now = performance.now(), dt = Math.max((now - state.last.t) / 1e3, 1 / 120);
      state.rot.y += dx * .0085;
      state.rot.x = C(state.rot.x + dy * .0065, -.95, .95);
      state.vel.x = C(state.vel.x * .55 + dy * .0065 / dt * .45, -3, 3);
      state.vel.y = C(state.vel.y * .55 + dx * .0085 / dt * .45, -7.5, 7.5);
      state.last = { x: e.clientX, y: e.clientY, t: now };
      if (Math.hypot(e.clientX - state.down.x, e.clientY - state.down.y) > 8) { state.moved = true; hideHint(); }
    }
    if (e.pointerType === "mouse" || state.drag) state.ptr = { x: n.x, y: n.y, t: state.time, inside: e.pointerType === "mouse" };
    if (state.spin >= 0) { state.face = nearestFace(state.rot.y); state.spin = -1; }
    touch();
  });
  const out = () => { state.ptr.inside = false; };
  document.addEventListener("mouseleave", out); addEventListener("blur", out);
  let lastTap = { t: 0, x: 0, y: 0 };
  el.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    state.drag = true; state.inertia = false; state.spin = -1; state.moved = false; touch();
    state.last = { x: e.clientX, y: e.clientY, t: performance.now() }; state.down = { x: e.clientX, y: e.clientY };
    state.vel.set(0, 0); el.setPointerCapture(e.pointerId); document.body.classList.add("dragging");
  });
  const up = e => {
    if (!state.drag) return;
    state.drag = false; state.inertia = true;
    if (performance.now() - state.last.t > 90) state.vel.set(0, 0);
    document.body.classList.remove("dragging"); touch();
    if (e && e.pointerType !== "mouse" && !state.moved) {                 // double-tap flips on touch screens
      const now = performance.now();
      if (now - lastTap.t < 340 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 40) { flip(); lastTap.t = 0; }
      else lastTap = { t: now, x: e.clientX, y: e.clientY };
    }
    if (e && e.pointerType !== "mouse") state.ptr.inside = false;
  };
  el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up); el.addEventListener("lostpointercapture", () => up());
  el.addEventListener("dblclick", flip);
  el.addEventListener("wheel", e => { e.preventDefault(); state.zoom = C(state.zoom * Math.exp(-e.deltaY * .0012), .8, 1.35); layout(); touch(); }, { passive: false });
  addEventListener("keydown", e => {
    const k = e.key.toLowerCase(); touch();
    if (k === "escape") { post({ holo: "close" }); return; }
    if (k === "f" || k === "enter" || k === " ") { e.preventDefault(); flip(); return; }
    if (k === "r") { state.face = nearestFront(state.rot.y); state.inertia = false; state.zoom = 1; layout(); return; }
    if (k === "arrowleft") state.vel.y -= 2.2; else if (k === "arrowright") state.vel.y += 2.2;
    else if (k === "arrowup") state.vel.x -= 1.6; else if (k === "arrowdown") state.vel.x += 1.6; else return;
    state.inertia = true; hideHint();
  });
}

/* ---------- motion: a spring toward the face, a slow sway of its own, the opening rise and pulse ---------- */
const ease = t => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);
const easeInOut = t => (t = Math.min(Math.max(t, 0), 1), t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const PULSE = { t0: 1.1, t1: 2.2, len: 4.2 };
const scanO = new THREE.Vector3(), tmp = new THREE.Vector3();
function aimPulse() {
  // origin: behind the card, low on the left; the sphere reaches the nearest corner at t0 and the farthest at t1
  scanO.set(-CARD_W * .38, -CARD_H * .32, -6);
  let dmin = 1e9, dmax = 0;
  for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) { tmp.set((i / 6 - .5) * CARD_W, (j / 6 - .5) * CARD_H, 0); const d = tmp.distanceTo(scanO); dmin = Math.min(dmin, d); dmax = Math.max(dmax, d); }
  const a = Math.max(dmin - .6, .5), b = dmax + .9, e = Math.log(b / a) / Math.log(PULSE.t1 / PULSE.t0), K = a / Math.pow(PULSE.t0, e);
  U.uScanC.value.set(scanO.x, scanO.y, scanO.z, K); U.uScanQ.value.x = e;
}
function step(dt) {
  state.time += dt; const t = state.time;
  const since = t - state.ptr.t, wantHover = state.ptr.inside && since < 2.6 && !state.drag;
  state.hover += ((wantHover ? 1 : 0) - state.hover) * (1 - Math.exp(-dt * (wantHover ? 5 : 1.4)));
  const sway = reduced ? 0 : 1;
  const autoX = .1 * Math.sin(t * .53 + .6) * sway, autoY = .36 * Math.sin(t * .37) * sway;
  const hovX = -state.ptr.y * .36, hovY = state.ptr.x * .52;
  const idle = t - state.lastInput, busy = state.drag || state.inertia;
  if (!busy && !reduced && idle > 6 && !isFront(state.face) && state.spin < 0) state.face += Math.PI;                       // back to the front after a while
  if (!busy && !reduced && idle > 15 && isFront(state.face) && state.spin < 0 && state.introT > 3) state.spin = 0;          // and now and then a slow full turn
  let spinOff = 0;
  if (state.spin >= 0) { state.spin += dt / 6; spinOff = easeInOut(state.spin) * Math.PI * 2; if (state.spin >= 1) { state.face += Math.PI * 2; spinOff = 0; state.spin = -1; touch(); } }
  const tx = THREE.MathUtils.lerp(autoX, hovX, state.hover), ty = state.face + spinOff + THREE.MathUtils.lerp(autoY, hovY, state.hover);
  if (state.drag) { /* the pointer moves it directly */ }
  else if (state.inertia) {
    state.rot.x = THREE.MathUtils.clamp(state.rot.x + state.vel.x * dt, -.95, .95); state.rot.y += state.vel.y * dt;
    state.vel.multiplyScalar(Math.exp(-dt * 2.6));
    if (state.vel.length() < .9) { state.inertia = false; state.face = nearestFace(state.rot.y); }
  } else {
    const k = state.introT < 2.2 ? 16 : 34, c = 2 * Math.sqrt(k) * .72;
    state.vel.x += (k * (tx - state.rot.x) - c * state.vel.x) * dt; state.vel.y += (k * (ty - state.rot.y) - c * state.vel.y) * dt;
    state.rot.x += state.vel.x * dt; state.rot.y += state.vel.y * dt;
  }
  state.introT += dt;
  const rise = ease(state.introT / 1.9);
  root.position.y = THREE.MathUtils.lerp(-3.2, 0, rise) + (reduced ? 0 : Math.sin(t * .8) * .07);
  root.scale.setScalar(THREE.MathUtils.lerp(.86, 1, rise));
  root.rotation.set(state.rot.x, state.rot.y, reduced ? 0 : Math.sin(t * .31) * .012);
  root.updateMatrixWorld(true);
  U.uRootRot.value.setFromMatrix4(root.matrixWorld);
  U.uCardO.value.setFromMatrixPosition(root.matrixWorld);
  const la = new THREE.Vector3(Math.sin(t * .29) * .75, .42 + .3 * Math.sin(t * .21 + 1.2), 1);
  const lh = new THREE.Vector3(state.ptr.x * 1.15, .48 + state.ptr.y * .85, .9);
  U.uLightDir.value.copy(la.lerp(lh, state.hover)).normalize();
  U.uTime.value = t; U.uHover.value = state.hover; finish.uniforms.uTime.value = t;
  backPlate.visible = true;
  // the pulse
  if (state.scanT < 0 && state.introT > .05) { state.scanT = 0; aimPulse(); }
  if (state.scanT >= 0 && state.scanT < 99) state.scanT += dt;
  const st = state.scanT, on = st >= 0 && st < PULSE.len;
  U.uScanQ.value.y = Math.max(st, 0); U.uScanQ.value.w = on ? 1 : 0;
  finish.uniforms.uIntro.value = st < 0 ? 0 : Math.min(st / .5, 1);
}

/* ---------- warm up, tell the page we're ready, then play when asked ---------- */
progress(.7);
try { await renderer.compileAsync(scene, camera); } catch (e) { renderer.compile(scene, camera); }   // shaders compile off the main thread where the browser can
progress(.82); await breathe();
step(0); composer.render();
progress(1);
post({ holo: "ready" });

let last = 0, running = false;
function frameLoop(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 20) : 0; last = now;
  step(dt); composer.render();
}
function start() {
  if (running) return; running = true;
  if (reduced) { state.rot.set(.02, 0); state.introT = 99; state.scanT = 99; }
  state.time = 0; state.introT = reduced ? 99 : 0; state.lastInput = 0; last = 0;
  document.body.classList.add("go");
  renderer.setAnimationLoop(frameLoop);
}
if (!inFrame) start();
addEventListener("message", e => { if (e.origin === location.origin && e.data && e.data.holo === "go") start(); });
document.addEventListener("visibilitychange", () => { if (!running) return; if (document.hidden) renderer.setAnimationLoop(null); else { last = 0; renderer.setAnimationLoop(frameLoop); } });
