"use client";
/* Shared page chrome: background, cursor canvas, nav, footer, toast, and the
   PageShell wrapper that every sub-page (work, blog, contact) renders inside. */
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { SITE, SHOW_WORK } from "@/content/site";
import { initMotion } from "@/lib/motion";

export const d = s => ({ "--d": s });

export function Logo({ home }) {
  return (
    <a href={home ? "#hero" : "/"} className="logo brand-logo" aria-label={`${SITE.name} — Home`}>
      <img src={SITE.logo} width="56" height="48" alt="" className="brand-emblem" />
    </a>
  );
}

export const ArrowUpRight = ({ size = 16, stroke = "currentColor", width = 2.4 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const ArrowRight = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
);

export function Background() {
  return (
    <>
      <div className="bg">
        <div className="ambient"><div className="orb o1" /><div className="orb o2" /><div className="orb o3" /></div>
        <div className="drift" />
        <canvas id="particles" />
      </div>
      <canvas className="cursor-fx" id="cursorFx" aria-hidden="true" />
    </>
  );
}

/* on the home page section links are "#id"; elsewhere they point back home ("/#id") */
export function Nav({ home }) {
  const path = usePathname() || "/";
  const h = id => (home ? "#" : "/#") + id;
  const page = p => (path.startsWith(p) ? "active" : undefined);
  const [open, setOpen] = useState(false);
  /* close the phone menu on Escape, on a tap outside it, and when the screen grows to the desktop layout */
  useEffect(() => {
    if (!open) return;
    const key = e => { if (e.key === "Escape") setOpen(false); };
    const out = e => { if (!e.target.closest("#nav")) setOpen(false); };
    const mq = matchMedia("(min-width:768px)"), wide = () => mq.matches && setOpen(false);
    addEventListener("keydown", key); addEventListener("pointerdown", out); mq.addEventListener("change", wide);
    return () => { removeEventListener("keydown", key); removeEventListener("pointerdown", out); mq.removeEventListener("change", wide); };
  }, [open]);
  return (
    <nav id="nav" data-open={open ? "" : undefined}>
      <a href="#main" className="skip">Skip to content</a>
      <div className="nav-in glass">
        <Logo home={home} />
        <div className="links" id="nav-links" onClick={e => e.target.closest("a") && setOpen(false)}>
          {SHOW_WORK && <a href={home ? "#projects" : "/work"} className={page("/work")}>Work<i /></a>}
          <a href={h("about")}>About<i /></a>
          <a href={h("services")}>Services<i /></a>
          <a href={h("process")}>Process<i /></a>
          <a href="/blog" className={page("/blog")}>Insights<i /></a>
          <a href="/contact" className={page("/contact")}>Contact<i /></a>
        </div>
        <div className="nav-r">
          <a href="/contact" className="talk btn-red">Let&apos;s talk</a>
          <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="nav-links" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(o => !o)}><span /></button>
        </div>
      </div>
    </nav>
  );
}

export function Footer({ home }) {
  const h = id => (home ? "#" : "/#") + id;
  return (
    <footer>
      <div className="foot-cta" data-reveal="">
        <p className="eyebrow">Have a project in mind?</p>
        <a href="/contact" className="foot-big" aria-label="Let's talk"><span className="fb-txt" aria-hidden="true">{"Let's talk".split(" ").map((w, wi, arr) => <span key={wi} className="fw">{[...w].map((c, ci) => <span key={ci} className="fl" style={{ "--i": wi * 6 + ci }}>{c}</span>)}{wi < arr.length - 1 ? " " : ""}</span>)}</span><span className="fb-ar"><ArrowUpRight size={40} width={1.6} /></span></a>
      </div>
      <div className="foot-grid" data-reveal="">
        <div>
          <Logo home={home} />
          <p className="foot-line">{SITE.tagline}</p>
          <p className={"avail" + (SITE.availability.open ? "" : " off")}><i />{SITE.availability.label}</p>
        </div>
        <div>
          <h2>Pages</h2>
          <a href={home ? "#hero" : "/"}>Home</a>{SHOW_WORK && <a href="/work">Work</a>}<a href="/blog">Insights</a><a href="/contact">Contact</a>
        </div>
        <div>
          <h2>On this site</h2>
          <a href={h("about")}>About</a><a href={h("services")}>Services</a><a href={h("process")}>Process</a><a href={h("faq")}>FAQ</a>
        </div>
        <div>
          <h2>Elsewhere</h2>
          <a href={"mailto:" + SITE.email}>{SITE.email}</a>
          <a href={"tel:" + SITE.phoneTel}>{SITE.phoneDisplay}</a>
          {SITE.socials.map(s => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}
          <span className="foot-loc">{SITE.location}</span>
        </div>
      </div>
      <div className="foot">
        <small>© {new Date().getFullYear()} {SITE.name}. {SITE.footerLine}</small>
        <a href="#top" className="to-top" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</a>
      </div>
    </footer>
  );
}

/* wrapper for every page except home: same background, nav, footer and motion */
export function PageShell({ children }) {
  useEffect(() => initMotion(), []);
  return (
    <>
      <Background />
      <Nav />
      <main className="page" id="main">{children}</main>
      <Footer />
      <div className="toast glass" id="toast" />
    </>
  );
}
