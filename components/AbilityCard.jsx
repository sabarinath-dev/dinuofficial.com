"use client";
import { useEffect, useRef, useState } from "react";
import { SITE, ABILITY, SKILLS } from "@/content/site";

const CARD_SRC = "/ability-card/index.html";   // the 3-D card (public/ability-card), shown in a frame
/* the 3-D card's files, fetched ahead of time so the card opens without waiting on the network */
const CARD_FILES = ["/ability-card/card.js", "/ability-card/vendor/three/build/three.module.min.js", "/ability-card/vendor/three/build/three.core.min.js",
  "/ability-card/vendor/three/examples/jsm/postprocessing/EffectComposer.js", "/ability-card/vendor/three/examples/jsm/postprocessing/RenderPass.js",
  "/ability-card/vendor/three/examples/jsm/postprocessing/ShaderPass.js", "/ability-card/vendor/three/examples/jsm/postprocessing/OutputPass.js",
  "/ability-card/vendor/three/examples/jsm/postprocessing/Pass.js", "/ability-card/vendor/three/examples/jsm/postprocessing/MaskPass.js",
  "/ability-card/vendor/three/examples/jsm/shaders/CopyShader.js", "/ability-card/fonts/syne.woff2", "/ability-card/fonts/geist.woff2", "/ability-card/fonts/jbmono.woff2"];
let warmed = false;
export function warmAbility() {
  if (warmed || typeof window === "undefined") return; warmed = true;
  [...CARD_FILES, SITE.cardFront, SITE.cardBack].filter(Boolean).forEach(u => { try { fetch(u, { priority: "low" }).catch(() => {}); } catch (e) {} });
}
const hasWebGL = () => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; } };
/* what the 3-D card prints: everything comes from content/site.js */
const cardData = () => ({
  name: SITE.name, cls: ABILITY.cls, location: SITE.location, no: ABILITY.no, element: ABILITY.element,
  stats: SKILLS.map(s => ({ k: s.title, v: s.pct })), special: ABILITY.special,
  pills: ABILITY.pills || [["Based", SITE.location.split(",")[0]], ["Works", "Remotely"], ["Replies", "Within a day"]],
  backLine: ABILITY.backLine, email: SITE.email, portrait: SITE.cardFront, back: SITE.cardBack, logo: SITE.logo,
});

export function openAbility() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event("ability:open"));
}

export function AbilityButton({ className = "", children = "My ability card" }) {
  return (
    <button type="button" className={"ab-open " + className} onClick={openAbility} onPointerDown={warmAbility} onFocus={warmAbility}>
      <span className="ab-open-ic" aria-hidden="true"><i /><i /></span>{children}
    </button>
  );
}

export default function AbilityCard() {
  const [phase, setPhase] = useState("closed"); // closed | loading | open | closing
  const [mode, setMode] = useState("3d");        // 3d (the WebGL card) | lite (the CSS card, only without WebGL)
  const [up, setUp] = useState(false);           // the 3-D card's frame is showing
  const [pct, setPct] = useState(0);
  const frameRef = useRef(null);
  const openedAt = useRef(0);
  const [flip, setFlip] = useState(false);
  const wrap = useRef(null);
  const card = useRef(null);
  const overall = Math.round(ABILITY.stats.reduce((a, s) => a + s.v, 0) / ABILITY.stats.length);

  // warm the 3-D card's files once the page has settled, unless the visitor is saving data
  useEffect(() => {
    const c = navigator.connection || {};
    if (c.saveData || /(^|-)2g$|^3g$/.test(c.effectiveType || "")) return;
    const id = setTimeout(() => (window.requestIdleCallback || (f => f()))(warmAbility), 3500);
    return () => clearTimeout(id);
  }, []);

  // open via window event
  useEffect(() => {
    const on = () => { setFlip(false); setPct(0); setUp(false); setMode(hasWebGL() ? "3d" : "lite"); openedAt.current = performance.now(); setPhase("loading"); };
    window.addEventListener("ability:open", on);
    return () => window.removeEventListener("ability:open", on);
  }, []);

  // the 3-D card talks to this page: it asks for its content, reports progress, says when it is ready, asks to close
  useEffect(() => {
    if (phase === "closed" || mode !== "3d") return;
    /* if the 3-D card stalls (no word from it for a while) or takes too long overall, show the CSS card instead */
    const toLite = () => { if (!frameRef.current || !frameRef.current.dataset.up) setMode("lite"); };
    let stall = setTimeout(toLite, 7000);
    const fail = setTimeout(toLite, 15000);
    const onMsg = e => {
      const f = frameRef.current, m = e.data || {};
      if (!f || e.source !== f.contentWindow || e.origin !== location.origin || !m.holo) return;
      clearTimeout(stall); stall = setTimeout(toLite, 7000);
      if (m.holo === "hello") f.contentWindow.postMessage({ holo: "data", card: cardData() }, location.origin);
      else if (m.holo === "progress") setPct(p => Math.max(p, Math.round((m.p || 0) * 100)));
      else if (m.holo === "ready") {
        setPct(100); clearTimeout(fail); clearTimeout(stall);
        setTimeout(() => {                                    // the loader line finishes, then the card takes over
          f.dataset.up = "1"; setUp(true); setPhase("open");
          f.contentWindow.postMessage({ holo: "go" }, location.origin);
          f.focus();
        }, Math.max(200, 700 - (performance.now() - openedAt.current)));
      }
      else if (m.holo === "close") close();
      else if (m.holo === "fail") setMode("lite");
    };
    window.addEventListener("message", onMsg);
    return () => { window.removeEventListener("message", onMsg); clearTimeout(fail); clearTimeout(stall); };
  }, [phase === "closed", mode]); // eslint-disable-line react-hooks/exhaustive-deps

  // loader counter (CSS card only)
  useEffect(() => {
    if (phase !== "loading" || mode !== "lite") return;
    let raf, t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / 950);
      setPct(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(step); else setTimeout(() => setPhase("open"), 160);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [phase, mode]);

  // scroll lock + Esc
  useEffect(() => {
    if (phase === "closed") return;
    const html = document.documentElement, prev = html.style.overflow;
    html.style.overflow = "hidden";
    const key = (e) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", key);
    return () => { html.style.overflow = prev; window.removeEventListener("keydown", key); };
  }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

  // tilt / drag / idle sway
  useEffect(() => {
    if (phase !== "open" || mode !== "lite" || !wrap.current || !card.current) return;
    const el = card.current, box = wrap.current;
    const cur = { rx: 0, ry: 0, px: 50, py: 50 }, tgt = { rx: 0, ry: 0, px: 50, py: 50 };
    let raf, active = false, idle = 0, drag = null;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const aim = (x, y) => {
      const r = el.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, (x - r.left) / r.width));
      const ny = Math.max(0, Math.min(1, (y - r.top) / r.height));
      tgt.px = nx * 100; tgt.py = ny * 100;
      tgt.ry = (nx - .5) * 30; tgt.rx = (.5 - ny) * 26;
      active = true;
    };
    const move = (e) => {
      if (e.pointerType === "touch" && !drag) return;
      if (drag) { drag.moved = drag.moved || Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8; }
      aim(e.clientX, e.clientY);
    };
    const down = (e) => { drag = { x: e.clientX, y: e.clientY, moved: false }; aim(e.clientX, e.clientY); };
    const up = () => { if (drag && drag.moved) el.dataset.dragged = "1"; drag = null; if (!matchMedia("(hover:hover)").matches) active = false; };
    const leave = () => { active = false; };
    box.addEventListener("pointermove", move);
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    el.addEventListener("pointerleave", leave);
    const loop = (t) => {
      if (!active) {
        idle = t / 1000;
        const s = reduce ? 0 : 1;
        tgt.ry = Math.sin(idle * .7) * 9 * s; tgt.rx = Math.cos(idle * .55) * 5 * s;
        tgt.px = 50 + Math.sin(idle * .7) * 28 * s; tgt.py = 50 + Math.cos(idle * .55) * 20 * s;
      }
      for (const k in cur) cur[k] += (tgt[k] - cur[k]) * .09;
      const lift = Math.min(1, Math.hypot(cur.rx, cur.ry) / 20);
      el.style.setProperty("--rx", cur.rx.toFixed(2) + "deg");
      el.style.setProperty("--ry", cur.ry.toFixed(2) + "deg");
      el.style.setProperty("--px", cur.px.toFixed(1) + "%");
      el.style.setProperty("--py", cur.py.toFixed(1) + "%");
      el.style.setProperty("--dx", ((cur.px - 50) / 50).toFixed(3));
      el.style.setProperty("--dy", ((cur.py - 50) / 50).toFixed(3));
      el.style.setProperty("--lift", lift.toFixed(3));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      box.removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      el.removeEventListener("pointerleave", leave);
    };
  }, [phase, mode]);

  function close() {
    setPhase((p) => (p === "closed" ? p : "closing"));
    setTimeout(() => setPhase("closed"), 380);
  }
  function onCard() {
    const el = card.current;
    if (el && el.dataset.dragged) { delete el.dataset.dragged; return; }
    setFlip((f) => !f);
  }

  if (phase === "closed") return null;
  const name = SITE.name.split(" ");

  return (
    <div className={"ab-ov is-" + phase} ref={wrap} role="dialog" aria-modal="true" aria-label="Ability card"
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <button type="button" className={"ab-close" + (mode === "3d" ? " on3d" : "")} onClick={close}>Close <span aria-hidden="true">×</span></button>

      {mode === "3d" && (
        <iframe ref={frameRef} className={"ab-frame" + (up ? " up" : "")} src={CARD_SRC} title={SITE.name + "'s ability card"} />
      )}

      {(phase === "loading" || (mode === "3d" && phase !== "closed")) && (
        <div className={"ab-load" + (up ? " out" : "")} aria-hidden={up}>
          <span className="ab-load-name">{SITE.name}</span>
          <span className="ab-load-line"><i style={{ width: pct + "%" }} /></span>
          <span className="ab-load-row"><span>Loading the card</span><b>{String(pct).padStart(3, "0")}%</b></span>
        </div>
      )}

      {mode === "lite" && (phase === "open" || phase === "closing") && (
        <div className="ab-scene">
          <div className="ab-aura" aria-hidden="true" />
          <div className={"ab-card" + (flip ? " flip" : "")} ref={card} onClick={onCard}
            role="button" tabIndex={0} aria-label="Flip card" onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFlip((f) => !f); } }}>
            <div className="ab-in">
              {/* FRONT */}
              <div className="ab-face ab-front">
                <div className="ab-top">
                  <span className="ab-no">{ABILITY.no}</span>
                  <span className="ab-ovr"><b>{overall}</b><small>OVR</small></span>
                </div>
                <div className="ab-art">
                  <div className="ab-art-bg" />
                  <div className="ab-art-grid" />
                  <img className="ab-art-img" src={SITE.cardFront} alt={SITE.name} draggable="false" />
                  <span className="ab-el">{ABILITY.element}</span>
                </div>
                <div className="ab-plate">
                  <div className="ab-name">{name[0]}<span>{name.slice(1).join(" ")}</span></div>
                  <div className="ab-cls">{ABILITY.cls} · {SITE.location}</div>
                  <ul className="ab-stats">
                    {ABILITY.stats.map((s, i) => (
                      <li key={s.k} style={{ "--i": i, "--v": s.v + "%" }}>
                        <span>{s.k}</span><i><em /></i><b>{s.v}</b>
                      </li>
                    ))}
                  </ul>
                  <div className="ab-special"><b>★ {ABILITY.special.name}</b><span>{ABILITY.special.text}</span></div>
                </div>
                <div className="ab-foil" /><div className="ab-sheen" /><div className="ab-glare" /><div className="ab-rim" />
              </div>
              {/* BACK */}
              <div className="ab-face ab-back">
                <div className="ab-back-rings" />
                {SITE.cardBack
                  ? <img className="ab-back-photo" src={SITE.cardBack} alt="" draggable="false" />
                  : <img className="ab-back-logo" src={SITE.logo} alt="" draggable="false" />}
                <div className="ab-back-name">{SITE.name}</div>
                <div className="ab-back-line">{ABILITY.backLine}</div>
                <div className="ab-back-meta">{SITE.email}</div>
                <div className="ab-foil" /><div className="ab-glare" /><div className="ab-rim" />
              </div>
            </div>
          </div>
          <p className="ab-hint">{ABILITY.hint}</p>
        </div>
      )}
    </div>
  );
}
