"use client";
/* The whole one-page portfolio. Markup is rendered from content/site.js;
   all motion and interaction is started from lib/motion.js once the page is on screen. */
import { Fragment, useEffect } from "react";
import { SITE, STATS, SHOW_WORK, PILLS, SERVICES, SKILLS, TOOLS, TOOL_STATUS } from "@/content/site";
import { initMotion } from "@/lib/motion";
import { d, ArrowUpRight, Background, Nav, Footer } from "@/components/Chrome";
import AbilityCard, { AbilityButton } from "@/components/AbilityCard";
import { WhyMe, Process, Testimonials, Faq, BlogPreview, ContactBlock } from "@/components/Sections";

function ToolRow({ list }) {
  return list.concat(list).map((t, i) => (
    <div className="tool chip" key={i}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ic logo" src={t.logo} alt="" loading="lazy" />{t.name}
      {t.status && <span className={"t-st " + t.status}><i />{TOOL_STATUS[t.status]?.label}</span>}</div>
  ));
}

/* the angular D emblem: same shape as public/assets/brand-emblem.svg (SITE.logo), inlined so the loader can draw it */
const EMBLEM = "M95 505 224 138 414 151 248 161 153 460 352 410 512 254 480 226 315 202 481 206 532 254 372 422Z";

export default function Portfolio() {
  useEffect(() => initMotion(), []);
  const half = Math.ceil(TOOLS.length / 2);
  const words = SITE.loaderWords;

  return (
    <>
      {/* ============ LOADER (emblem draws itself, tagline rises, veil splits; timed in lib/motion.js) ============ */}
      <div className="loader" id="loader">
        <div className="ld-veil" aria-hidden="true"><i /><i /></div>
        <div className="ld-glow" aria-hidden="true" />
        <div className="ld-stage" aria-hidden="true">
          <svg className="ld-mark" viewBox="80 120 470 400">
            <defs>
              <linearGradient id="ldFill" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" style={{ stopColor: "var(--accent-deep)" }} /><stop offset=".45" style={{ stopColor: "var(--accent)" }} /><stop offset="1" style={{ stopColor: "var(--glow)" }} />
              </linearGradient>
              <linearGradient id="ldSweep" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".75" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <clipPath id="ldClip"><path d={EMBLEM} /></clipPath>
            </defs>
            <path className="ld-fill" d={EMBLEM} fill="url(#ldFill)" />
            <g clipPath="url(#ldClip)"><g transform="skewX(-18)"><rect className="ld-sweep" x="0" y="100" width="120" height="440" fill="url(#ldSweep)" /></g></g>
            <path className="ld-line" d={EMBLEM} pathLength="1" />
            <path className="ld-spark" d={EMBLEM} pathLength="1" />
          </svg>
          <p className="ld-tag">
            {words.map((w, i) => <Fragment key={i}>{i ? " " : ""}<span className="ld-w"><span style={{ "--i": i }} className={i === words.length - 1 ? "red" : undefined}>{w}</span></span></Fragment>)}
          </p>
        </div>
        <svg className="ld-seam" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="58" y1="0" x2="42" y2="100" pathLength="1" /></svg>
        <p className="ld-meta" aria-hidden="true"><span>{SITE.name}</span><b id="ldPct">000</b></p>
        <div className="ld-bar" id="ldBar" aria-hidden="true" />
        <button type="button" className="ld-skip" id="ldSkip">Skip intro<kbd>Esc</kbd></button>
      </div>

      <Background />
      <Nav home />

      <main id="main">
        {/* ============ HERO (glass shards are added by lib/motion.js) ============ */}
        <section id="hero">
          <div className="stage">
            <div className="banner" id="banner">
              <div className="hero-copy" id="heroCopy">
                <div className="hero-copy-in">
                  <span className="kicker" data-hero="">{SITE.kicker}</span>
                  <h1 className="h1" data-hero="">{SITE.name}<span className="sr-only">, {SITE.role1.toLowerCase()} {SITE.role2.toLowerCase()} in {SITE.location}</span></h1>
                  <div className="role" data-hero=""><span>{SITE.role1}</span><b>/</b><span>{SITE.role2}</span></div>
                  <p className="tag" data-hero="">{SITE.tagline}</p>
                  <div className="ctas" data-hero="">
                    <a href={SHOW_WORK ? "#projects" : "#services"} className="cta-glow"><span className="cg-txt">{SHOW_WORK ? "View my work" : "See services"}</span><span className="cg-ar" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h15M13 6l6 6-6 6" /></svg></span></a>
                    <a href="/contact" className="btn-ghost glass hov">Get in touch</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <AbilityButton className="ab-hero glass" />
          <div className="scroll-cue"><span />Scroll</div>
        </section>

        {/* ============ STATS (hidden while STATS in content/site.js is empty) ============ */}
        {STATS.length > 0 && <section id="stats" className="sec">
          <p className="stats-title" data-reveal="">At a glance</p>
          <div className="stats glass" data-reveal="" style={d(".1s")}>
            {STATS.map((s, i) => (
              <div className="stat" key={i}>
                <div className="stat-light" />
                <div className="stat-fig"><span data-count={s.value}>0</span><span className="stat-suf">{s.suffix}</span></div>
                <div className="stat-line" /><div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </section>}

        {/* ============ PROJECTS (3D rail -> grid; cards are added by lib/motion.js; hidden until SHOW_WORK) ============ */}
        {SHOW_WORK && <section id="projects">
          <div className="p-sticky">
            <div className="p-head">
              <span className="eyebrow" data-reveal="">Selected work</span>
              <h2 className="h2" data-reveal="" style={d(".08s")}>Projects.</h2>
              <div className="bar" data-reveal="" style={d(".16s")} />
              <a href={SITE.moreLink} className="more-btn glass hov" data-reveal="" style={d(".24s")}
                {...(/^https?:/.test(SITE.moreLink) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#ef4444"><path d="M4 11h4v9H4zM10 4h4v16h-4zM16 8h4v12h-4z" /></svg>
                <span>View all case studies</span><span className="arr">↗</span>
              </a>
            </div>
            <div className="p-scene" id="pScene"><div className="p-world" id="pWorld" /></div>
            <div className="p-progress"><i id="pProg" /></div>
          </div>
          <div className="p-tip glass" id="pTip"><span className="c" /><span className="t" /><span className="s" /></div>
        </section>}

        {/* ============ ABOUT (hanging frame) ============ */}
        <section id="about" className="sec">
          <div className="about-grid">
            <div className="about-copy">
              <div>
                <span className="eyebrow" data-reveal="">About</span>
                <h2 className="about-h" data-reveal="" style={d(".08s")}>Hi, I&apos;m {SITE.shortName}.</h2>
                <div className="bar" data-reveal="" style={{ "--d": ".16s", width: "6rem" }} />
              </div>
              <div className="rel">
                <div className="halo" />
                <div className="panel glass lift hov" data-reveal="" style={d(".2s")}>
                  <p>{SITE.bio}</p>
                  <div>
                    <h3 className="kit-h">Core Toolkit &amp; Strengths</h3>
                    <div className="pills">
                      {PILLS.map((p, i) => <span key={i} className="pill chip" data-reveal="" style={d((.3 + i * .06).toFixed(2) + "s")}>{p}</span>)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="about-frame" data-reveal="" style={d(".2s")}>
              <div className="rig">
                <span className="nail" />
                <div className="swing" id="swing">
                  <svg className="strings" id="strings" preserveAspectRatio="none"><line id="strL" /><line id="strR" /></svg>
                  <div className="frame" id="frame">
                    <span className="ring ring-l" /><span className="ring ring-r" />
                    <div className="photo">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <picture>
                        <source type="image/avif" srcSet="/assets/about-640.avif 640w, /assets/about-1000.avif 1000w" sizes="(max-width: 760px) 86vw, 380px" />
                        <img src={SITE.portrait} srcSet="/assets/about-640.webp 640w, /assets/about-1000.webp 1000w" sizes="(max-width: 760px) 86vw, 380px"
                          width="1000" height="1250" loading="lazy" decoding="async" alt={`${SITE.name.split(" ").map(w => w[0] + w.slice(1).toLowerCase()).join(" ")}, digital marketer in ${SITE.location.split(",")[0]}, working at a desk`} draggable="false" />
                      </picture>
                      <div className="fade" />
                      <div className="glare" id="frameGlare" />
                      <div className="cap"><b>{SITE.shortName}</b><span>{SITE.role1}</span></div>
                    </div>
                  </div>
                  <div className="frame-shadow" />
                </div>
              </div>
              <p className="hint">Drag or swipe the frame</p>
            </div>
          </div>
        </section>

        <WhyMe />

        {/* ============ SERVICES ============ */}
        <section id="services" className="sec">
          <div className="head">
            <span className="eyebrow" data-reveal="">What I offer</span>
            <h2 className="h2" data-reveal="" style={d(".08s")}>Services.</h2>
            <div className="bar" data-reveal="" style={{ "--d": ".16s", width: "3rem", height: "4px", marginTop: ".5rem" }} />
          </div>
          <ul className="svc-list focus-blur">
            {SERVICES.map((s, i) => (
              <li key={i} data-reveal="" style={d((i * .08).toFixed(2) + "s")}>
                <a href="/contact" className="svc glass card"><span className="spot" />
                  <span className="num chip">{String(i + 1).padStart(2, "0")}</span>
                  <div className="svc-body">
                    <div><h3>{s.title}</h3>{s.badge && <span className="badge chip-red">{s.badge}</span>}<p className="svc-d">{s.desc}</p>
                      {s.includes && <div className="incl"><span className="incl-l">What you get</span>{s.includes.map((x, k) => <span key={k} className="incl-i" style={{ "--k": k }}>{x}</span>)}</div>}</div>
                  </div>
                  <span className="arrow chip"><ArrowUpRight /></span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {s.img && <img className="svc-pic" src={s.img} alt="" loading="lazy" />}
                </a>
              </li>
            ))}
          </ul>
          <p className="note" data-reveal="">Every project is quoted after a free first call, based on what you need.</p>
        </section>

        <Process />

        {/* ============ SKILLS (3D rail -> grid; cards are added by lib/skillRail.js from SKILLS) ============ */}
        <section id="skills" className="s-rail">
          <div className="p-sticky">
            <div className="p-head">
              <span className="eyebrow" data-reveal="">Expertise</span>
              <h2 className="h2" data-reveal="" style={d(".08s")}>Skills.</h2>
              <div className="bar" data-reveal="" style={d(".16s")} />
            </div>
            {/* the animated cards are drawn by script; this list carries the same content for search engines and screen readers */}
            <ul className="sr-only">
              {SKILLS.map(s => <li key={s.title}><h3>{s.title}</h3><p>{s.sub}, {s.level}. Tools: {s.tools.join(", ")}.</p></li>)}
            </ul>
            <div className="p-scene" id="sScene"><div className="p-world" id="sWorld" /></div>
            <div className="p-progress"><i id="sProg" /></div>
          </div>
        </section>

        {/* ============ TOOLKIT ============ */}
        <section id="toolkit" className="sec">
          <div className="ab-cta" data-reveal="">
            <p>See all of it on one card, with an overall rating.</p>
            <AbilityButton className="glass hov">Open my ability card</AbilityButton>
          </div>
          <div className="toolkit">
            <span className="eyebrow" data-reveal="">Tools</span>
            <h3 data-reveal="" style={d(".08s")}>What I work with.</h3>
            <div className="marquee" data-reveal="" style={d(".16s")}><div className="marquee-track"><ToolRow list={TOOLS.slice(0, half)} /></div></div>
            <div className="marquee rev" data-reveal="" style={d(".22s")}><div className="marquee-track"><ToolRow list={TOOLS.slice(half)} /></div></div>
            <div className="t-legend" data-reveal="" style={d(".28s")}>
              {Object.entries(TOOL_STATUS).map(([k, v]) => <span key={k} className={"t-st " + k}><i />{v.label}<small>{v.note}</small></span>)}
            </div>
          </div>
        </section>

        <Testimonials />
        <BlogPreview />
        <Faq />
        <ContactBlock />
      </main>

      <Footer home />
      <div className="toast glass" id="toast" />
      <AbilityCard />
    </>
  );
}
