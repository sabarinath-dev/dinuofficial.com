/* =====================================================================
   Dinu theme: the interactive parts that React handled in the Next.js site
   (components/Sections.jsx, Pages.jsx, AbilityCard.jsx), in plain JS:
   1 testimonials carousel   4 contact form + copy email   7 article reveal
   2 FAQ accordion           5 ability card (3-D + flat)   8 start motion
   3 blog category filter    6 back to top             9 phone menu
   Markup comes from the theme templates; content from window.DINU.
   ===================================================================== */
(function () {
  "use strict";
  const D = window.DINU || {}, T = D.i18n || {}, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const pad = n => String(n).padStart(2, "0");
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const h = html => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const ARROW_R = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';

  function toast(msg) {
    const el = $("#toast"); if (!el) return;
    el.textContent = msg; el.classList.add("show");
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("show"), 4200);
  }

  /* ---------- 1. testimonials: auto-advancing quote carousel ---------- */
  function words(text, hl) {
    const parts = hl && text.includes(hl) ? [[text.slice(0, text.indexOf(hl)), 0], [hl, 1], [text.slice(text.indexOf(hl) + hl.length), 0]] : [[text, 0]];
    let i = 0, out = "";
    parts.forEach(([t, em]) => t.split(/(\s+)/).filter(Boolean).forEach(w => {
      out += /\s/.test(w) ? " " : `<span class="qw${em ? " em" : ""}" style="--i:${i++}">${esc(w)}</span>`;
    }));
    return out;
  }
  const initials = n => n.split(/\s+/).map(w => w[0]).slice(0, 2).join("").toUpperCase();
  const av = (t, sm) => `<span class="av${sm ? " sm" : ""}">${t.img ? `<img src="${esc(t.img)}" alt="">` : esc(initials(t.name))}</span>`;
  function testimonials() {
    const box = $(".tst"), data = $("#tstData");
    if (!box || !data) return;
    const L = JSON.parse(data.textContent || "[]"), N = L.length, MS = (D.motion && D.motion.tstMs) || 7000;
    if (!N) return;
    let i = 0, paused = false, timer = 0;
    const tabs = $$(".tst-tab", box), cur = $(".tst-count .cur", box);
    const progs = () => $$(".tst-prog", box);
    const remountProg = k => { const old = $(".tst-prog", tabs[k]); if (!old) return; const n = old.cloneNode(); n.style.animationPlayState = paused ? "paused" : "running"; old.replaceWith(n); };
    function go(n) {
      const prev = i; i = (n + N) % N;
      const t = L[i];
      cur.textContent = pad(i + 1);
      $(".tst-q", box).replaceWith(h(`<blockquote class="tst-q">${words(t.quote, t.hl)}</blockquote>`));
      $(".tst-who", box).replaceWith(h(`<div class="tst-who">${av(t)}<span><b>${esc(t.name)}</b><small>${esc(t.role)}</small></span></div>`));
      tabs.forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-selected", k === i ? "true" : "false"); });
      remountProg(prev); if (prev !== i) remountProg(i);
      schedule();
    }
    function schedule() { clearTimeout(timer); if (!paused) timer = setTimeout(() => go(i + 1), MS); }
    tabs.forEach((b, k) => b.addEventListener("click", () => go(k)));
    const [prevB, nextB] = $$(".tst-btns button", box);
    prevB && prevB.addEventListener("click", () => go(i - 1));
    nextB && nextB.addEventListener("click", () => go(i + 1));
    box.addEventListener("mouseenter", () => { paused = true; progs().forEach(p => p.style.animationPlayState = "paused"); clearTimeout(timer); });
    box.addEventListener("mouseleave", () => { paused = false; progs().forEach(p => p.style.animationPlayState = "running"); schedule(); });
    schedule();
  }

  /* ---------- 2. FAQ accordion (first question open) ---------- */
  function faq() {
    $$(".faq-list").forEach(list => {
      const items = $$(".faq", list);
      items.forEach(f => $(".faq-q", f).addEventListener("click", () => {
        const open = !f.classList.contains("open");
        items.forEach(x => { x.classList.remove("open"); $(".faq-q", x).setAttribute("aria-expanded", "false"); });
        if (open) { f.classList.add("open"); $(".faq-q", f).setAttribute("aria-expanded", "true"); }
      }));
    });
  }

  /* ---------- 3. blog: category filter (the list is rebuilt so the cards animate in again) ---------- */
  function blogFilter() {
    const bar = $(".filters"), list = $(".blog-list");
    if (!bar || !list) return;
    const posts = $$("template.post-tpl").map(t => ({ id: t.dataset.id, cat: t.dataset.cat, featured: t.dataset.featured === "1", big: t.dataset.big, small: t.innerHTML }));
    const feat = posts.find(p => p.featured) || posts[0];
    $$(".flt", bar).forEach(b => b.addEventListener("click", () => {
      const cat = b.dataset.cat;
      $$(".flt", bar).forEach(x => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-selected", on ? "true" : "false"); });
      const shown = posts.filter(p => cat === "*" || p.cat === cat), f = cat === "*" ? feat : null;
      const delay = i => (i * .08).toFixed(2).replace(/\.?0+$/, "") + "s";
      const fresh = h(`<div class="blog-list">${f ? f.big : ""}<div class="blog-grid">${shown.filter(p => p !== f).map((p, i) => p.small.replace("--d:0s", "--d:" + delay(i % 3))).join("")}</div></div>`);
      list.replaceWith(fresh);
      blogFilter.list = fresh;
    }));
  }

  /* ---------- 4. contact form: writes the enquiry into WhatsApp or an email ---------- */
  function contactForm() {
    $$("form.enq").forEach(form => {
      const S = D.site || {};
      const pick = name => { const c = $(`input[name="${name}"]:checked`, form); return c ? c.value : ""; };
      $$(".pill-pick", form).forEach(g => g.addEventListener("change", () => $$(".pp", g).forEach(l => l.classList.toggle("on", $("input", l).checked))));
      const compose = () => {
        const f = new FormData(form), v = k => (f.get(k) || "").toString().trim();
        return [(T.hi || "Hi %1$s, I'm %2$s.").replace("%1$s", S.shortName).replace("%2$s", v("name")), "",
          `${T.topic || "Topic"}: ${v("topic")}`, `${T.timeline || "Timeline"}: ${pick("timeline")}`, pick("budget") && `${T.budget || "Budget"}: ${pick("budget")}`,
          `${T.emailL || "Email"}: ${v("email")}`, v("phone") && `${T.phoneL || "Phone"}: ${v("phone")}`, "", v("message")].filter(x => x !== false && x !== "").join("\n");
      };
      const burst = () => { const b = $(".liquid", form); if (b && window.sparkBurst) { const r = b.getBoundingClientRect(); window.sparkBurst(r.left + r.width / 2, r.top + r.height / 2); } };
      const reset = () => {
        form.reset();
        $$(".pill-pick", form).forEach(g => $$(".pp", g).forEach(l => { const i = $("input", l); i.checked = i.name === "timeline" && i.value === S.timelineDefault; l.classList.toggle("on", i.checked); }));
      };
      const done = msg => { toast(msg); burst(); reset(); };
      form.addEventListener("submit", e => {
        e.preventDefault();
        window.open(`https://wa.me/${S.whatsapp}?text=${encodeURIComponent(compose())}`, "_blank", "noopener");
        done(T.whatsappToast);
      });
      const mail = $(".form-end .text-link", form);
      mail && mail.addEventListener("click", () => {
        if (!form.reportValidity()) return;
        const f = new FormData(form);
        window.location.href = `mailto:${S.email}?subject=${encodeURIComponent((T.enquiry || "Enquiry") + ": " + f.get("topic"))}&body=${encodeURIComponent(compose())}`;
        done(T.emailToast);
      });
    });
    $$(".c-item .copy").forEach(b => b.addEventListener("click", () => {
      navigator.clipboard && navigator.clipboard.writeText(b.dataset.copy).then(() => {
        b.classList.add("ok"); b.textContent = T.copied;
        setTimeout(() => { b.classList.remove("ok"); b.textContent = T.copy; }, 1800);
      });
    }));
  }

  /* ---------- 5. ability card: the 3-D card in a frame, or a CSS card on devices without WebGL ---------- */
  const BASE = D.cardBase || "";
  const CARD_FILES = ["card.js", "vendor/three/build/three.module.min.js", "vendor/three/build/three.core.min.js",
    "vendor/three/examples/jsm/postprocessing/EffectComposer.js", "vendor/three/examples/jsm/postprocessing/RenderPass.js",
    "vendor/three/examples/jsm/postprocessing/ShaderPass.js", "vendor/three/examples/jsm/postprocessing/OutputPass.js",
    "vendor/three/examples/jsm/postprocessing/Pass.js", "vendor/three/examples/jsm/postprocessing/MaskPass.js",
    "vendor/three/examples/jsm/shaders/CopyShader.js", "fonts/syne.woff2", "fonts/geist.woff2", "fonts/jbmono.woff2"].map(f => BASE + f);
  let warmed = false;
  function warmAbility() {
    if (warmed) return; warmed = true;
    const C = D.card || {};
    [...CARD_FILES, C.portrait, C.back].filter(Boolean).forEach(u => { try { fetch(u, { priority: "low" }).catch(() => {}); } catch (e) {} });
  }
  const hasWebGL = () => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; } };

  function abilityCard() {
    const btns = $$(".ab-open");
    if (!btns.length) return;
    const C = D.card || {}, LITE = D.lite || {};
    btns.forEach(b => { b.addEventListener("click", open); b.addEventListener("pointerdown", warmAbility); b.addEventListener("focus", warmAbility); });
    const c = navigator.connection || {};
    if (!(c.saveData || /(^|-)2g$|^3g$/.test(c.effectiveType || ""))) setTimeout(() => (window.requestIdleCallback || (f => f()))(warmAbility), 3500);

    let ov = null, phase = "closed", mode = "3d", up = false, pct = 0, openedAt = 0, timers = [], stopLoop = null, prevOverflow = "";
    const later = (f, ms) => { const id = setTimeout(f, ms); timers.push(id); return id; };
    const setPct = p => { pct = p; if (!ov) return; const i = $(".ab-load-line i", ov), b = $(".ab-load-row b", ov); if (i) i.style.width = pct + "%"; if (b) b.textContent = String(pct).padStart(3, "0") + "%"; };
    const setPhase = p => { phase = p; if (ov) ov.className = "ab-ov is-" + p; };
    const key = e => { if (e.key === "Escape") close(); };

    function open() {
      if (phase !== "closed") return;
      mode = hasWebGL() ? "3d" : "lite"; up = false; pct = 0; openedAt = performance.now();
      ov = h(`<div class="ab-ov is-loading" role="dialog" aria-modal="true" aria-label="${esc(T.cardTitle || "Ability card")}">
        <button type="button" class="ab-close${mode === "3d" ? " on3d" : ""}">${esc(T.close || "Close")} <span aria-hidden="true">×</span></button>
        <div class="ab-load"><span class="ab-load-name">${esc(C.name)}</span><span class="ab-load-line"><i style="width:0%"></i></span><span class="ab-load-row"><span>${esc(T.loading)}</span><b>000%</b></span></div>
      </div>`);
      ov.addEventListener("click", e => { if (e.target === ov) close(); });
      $(".ab-close", ov).addEventListener("click", close);
      document.body.appendChild(ov);
      phase = "loading";
      prevOverflow = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden";
      window.addEventListener("keydown", key);
      if (mode === "3d") start3d(); else startLite();
    }

    function start3d() {
      const f = h(`<iframe class="ab-frame" src="${esc(D.cardSrc)}" title="${esc(T.cardTitle)}"></iframe>`);
      ov.insertBefore(f, $(".ab-load", ov));
      const toLite = () => { if (!f.dataset.up) toLiteMode(); };
      let stall = later(toLite, 7000);
      const fail = later(toLite, 15000);
      const onMsg = e => {
        const m = e.data || {};
        if (e.source !== f.contentWindow || e.origin !== location.origin || !m.holo) return;
        clearTimeout(stall); stall = later(toLite, 7000);
        if (m.holo === "hello") f.contentWindow.postMessage({ holo: "data", card: C }, location.origin);
        else if (m.holo === "progress") setPct(Math.max(pct, Math.round((m.p || 0) * 100)));
        else if (m.holo === "ready") {
          setPct(100); clearTimeout(fail); clearTimeout(stall);
          later(() => {
            f.dataset.up = "1"; up = true; f.classList.add("up");
            const ld = $(".ab-load", ov); if (ld) { ld.classList.add("out"); ld.setAttribute("aria-hidden", "true"); }
            setPhase("open");
            f.contentWindow.postMessage({ holo: "go" }, location.origin);
            f.focus();
          }, Math.max(200, 700 - (performance.now() - openedAt)));
        }
        else if (m.holo === "close") close();
        else if (m.holo === "fail") toLiteMode();
      };
      window.addEventListener("message", onMsg);
      timers.push(() => window.removeEventListener("message", onMsg));
    }

    function toLiteMode() {
      if (mode === "lite" || !ov) return;
      mode = "lite";
      const f = $(".ab-frame", ov); if (f) f.remove();
      $(".ab-close", ov).classList.remove("on3d");
      startLite();
    }

    function startLite() {
      setPhase("loading");
      const t0 = performance.now();
      (function step(t) {
        if (!ov || mode !== "lite") return;
        const p = Math.min(1, (t - t0) / 950);
        setPct(Math.round((1 - Math.pow(1 - p, 3)) * 100));
        if (p < 1) requestAnimationFrame(step); else later(showLite, 160);
      })(t0);
    }

    function showLite() {
      if (!ov) return;
      const ld = $(".ab-load", ov); if (ld) ld.remove();
      const stats = LITE.stats || [], overall = stats.length ? Math.round(stats.reduce((a, s) => a + s.v, 0) / stats.length) : 0;
      const name = String(C.name || "").split(" ");
      const scene = h(`<div class="ab-scene">
        <div class="ab-aura" aria-hidden="true"></div>
        <div class="ab-card" role="button" tabindex="0" aria-label="${esc(T.flip)}"><div class="ab-in">
          <div class="ab-face ab-front">
            <div class="ab-top"><span class="ab-no">${esc(C.no)}</span><span class="ab-ovr"><b>${overall}</b><small>OVR</small></span></div>
            <div class="ab-art"><div class="ab-art-bg"></div><div class="ab-art-grid"></div><img class="ab-art-img" src="${esc(C.portrait)}" alt="${esc(C.name)}" draggable="false"><span class="ab-el">${esc(C.element)}</span></div>
            <div class="ab-plate">
              <div class="ab-name">${esc(name[0])}<span>${esc(name.slice(1).join(" "))}</span></div>
              <div class="ab-cls">${esc(C.cls)} · ${esc(C.location)}</div>
              <ul class="ab-stats">${stats.map((s, i) => `<li style="--i:${i};--v:${+s.v}%"><span>${esc(s.k)}</span><i><em></em></i><b>${+s.v}</b></li>`).join("")}</ul>
              <div class="ab-special"><b>★ ${esc((C.special || {}).name)}</b><span>${esc((C.special || {}).text)}</span></div>
            </div>
            <div class="ab-foil"></div><div class="ab-sheen"></div><div class="ab-glare"></div><div class="ab-rim"></div>
          </div>
          <div class="ab-face ab-back">
            <div class="ab-back-rings"></div>
            ${C.back ? `<img class="ab-back-photo" src="${esc(C.back)}" alt="" draggable="false">` : `<img class="ab-back-logo" src="${esc(C.logo)}" alt="" draggable="false">`}
            <div class="ab-back-name">${esc(C.name)}</div><div class="ab-back-line">${esc(C.backLine)}</div><div class="ab-back-meta">${esc(C.email)}</div>
            <div class="ab-foil"></div><div class="ab-glare"></div><div class="ab-rim"></div>
          </div>
        </div></div>
        <p class="ab-hint">${esc(LITE.hint)}</p>
      </div>`);
      ov.appendChild(scene);
      setPhase("open");
      const card = $(".ab-card", scene);
      const flip = () => card.classList.toggle("flip");
      card.addEventListener("click", () => { if (card.dataset.dragged) { delete card.dataset.dragged; return; } flip(); });
      card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
      stopLoop = tiltLoop(ov, card);
    }

    /* tilt / drag / idle sway of the CSS card */
    function tiltLoop(box, el) {
      const cur = { rx: 0, ry: 0, px: 50, py: 50 }, tgt = { rx: 0, ry: 0, px: 50, py: 50 };
      let raf, active = false, drag = null;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const aim = (x, y) => {
        const r = el.getBoundingClientRect(), nx = Math.max(0, Math.min(1, (x - r.left) / r.width)), ny = Math.max(0, Math.min(1, (y - r.top) / r.height));
        tgt.px = nx * 100; tgt.py = ny * 100; tgt.ry = (nx - .5) * 30; tgt.rx = (.5 - ny) * 26; active = true;
      };
      const move = e => { if (e.pointerType === "touch" && !drag) return; if (drag) drag.moved = drag.moved || Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8; aim(e.clientX, e.clientY); };
      const down = e => { drag = { x: e.clientX, y: e.clientY, moved: false }; aim(e.clientX, e.clientY); };
      const upF = () => { if (drag && drag.moved) el.dataset.dragged = "1"; drag = null; if (!matchMedia("(hover:hover)").matches) active = false; };
      const leave = () => { active = false; };
      box.addEventListener("pointermove", move); el.addEventListener("pointerdown", down); window.addEventListener("pointerup", upF); el.addEventListener("pointerleave", leave);
      const loop = t => {
        if (!active) {
          const idle = t / 1000, s = reduce ? 0 : 1;
          tgt.ry = Math.sin(idle * .7) * 9 * s; tgt.rx = Math.cos(idle * .55) * 5 * s;
          tgt.px = 50 + Math.sin(idle * .7) * 28 * s; tgt.py = 50 + Math.cos(idle * .55) * 20 * s;
        }
        for (const k in cur) cur[k] += (tgt[k] - cur[k]) * .09;
        const lift = Math.min(1, Math.hypot(cur.rx, cur.ry) / 20);
        el.style.setProperty("--rx", cur.rx.toFixed(2) + "deg"); el.style.setProperty("--ry", cur.ry.toFixed(2) + "deg");
        el.style.setProperty("--px", cur.px.toFixed(1) + "%"); el.style.setProperty("--py", cur.py.toFixed(1) + "%");
        el.style.setProperty("--dx", ((cur.px - 50) / 50).toFixed(3)); el.style.setProperty("--dy", ((cur.py - 50) / 50).toFixed(3));
        el.style.setProperty("--lift", lift.toFixed(3));
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); box.removeEventListener("pointermove", move); el.removeEventListener("pointerdown", down); window.removeEventListener("pointerup", upF); el.removeEventListener("pointerleave", leave); };
    }

    function close() {
      if (phase === "closed" || phase === "closing") return;
      setPhase("closing");
      setTimeout(() => {
        timers.forEach(t => typeof t === "function" ? t() : clearTimeout(t)); timers = [];
        if (stopLoop) { stopLoop(); stopLoop = null; }
        if (ov) ov.remove(); ov = null; phase = "closed";
        document.documentElement.style.overflow = prevOverflow;
        window.removeEventListener("keydown", key);
      }, 380);
    }
  }

  /* ---------- 6. back to top ---------- */
  function toTop() {
    $$(".to-top").forEach(a => a.addEventListener("click", e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }));
  }

  /* ---------- 7. article: each block of the post body reveals as it scrolls in (the Next.js article does this per block) ---------- */
  function articleReveal() {
    const body = $("#artBody");
    if (!body) return;
    [...body.children].forEach(el => { if (!el.hasAttribute("data-reveal")) el.setAttribute("data-reveal", ""); });
  }

  /* ---------- 8. start ---------- */
  articleReveal();
  testimonials(); faq(); blogFilter(); contactForm(); abilityCard(); toTop();
  /* ---------- 9. phone menu: the button opens the links as a panel under the bar ---------- */
  (function navMenu() {
    const nav = $("#nav"), btn = nav && $(".nav-toggle", nav), links = $("#nav-links");
    if (!btn || !links) return;
    const openLabel = btn.getAttribute("aria-label"), closeLabel = btn.dataset.close || openLabel;
    const mq = matchMedia("(min-width:768px)");
    const set = open => {
      nav.toggleAttribute("data-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? closeLabel : openLabel);
    };
    btn.addEventListener("click", () => set(!nav.hasAttribute("data-open")));
    links.addEventListener("click", e => { if (e.target.closest("a")) set(false); });
    addEventListener("keydown", e => { if (e.key === "Escape" && nav.hasAttribute("data-open")) set(false); });
    addEventListener("pointerdown", e => { if (nav.hasAttribute("data-open") && !e.target.closest("#nav")) set(false); });
    mq.addEventListener("change", () => { if (mq.matches) set(false); });
  })();

  if (window.dinuInitMotion) window.dinuInitMotion();
})();
