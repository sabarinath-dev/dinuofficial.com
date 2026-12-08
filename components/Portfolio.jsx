"use client";
/* The whole one-page portfolio. Markup is rendered from content/site.js;
   all motion and interaction is started from lib/motion.js once the page is on screen. */
import { useEffect } from "react";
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

export default function Portfolio() {
  useEffect(() => initMotion(), []);
  const half = Math.ceil(TOOLS.length / 2);
  const words = SITE.loaderWords;
  const digit = <div className="ld-digit"><div className="ld-strip">{"0123456789".split("").map(n => <span key={n}>{n}</span>)}</div></div>;

  return (
    <>
      {/* ============ LOADER (counter + word reveal + glitch exit) ============ */}
      <div className="loader" id="loader" aria-hidden="true">
        <div className="loader-veil" />
        <div className="loader-count" id="ldCount">{digit}{digit}{digit}<span className="ld-pct">%</span></div>
        <div className="loader-center">
          <p className="loader-words" id="ldWords">
            {words.map((w, i) => <span key={i} className={"ld-word" + (i === words.length - 1 ? " red" : "")}>{w}</span>)}
          </p>
          {[0, 1, 2, 3, 4].map(i => <p key={i} className="ld-frag">{words.join(" ")}</p>)}
        </div>
        <div className="loader-bar" id="ldBar" />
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
                  <h1 className="h1" data-hero="">{SITE.name}</h1>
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
                          width="1000" height="1250" loading="lazy" decoding="async" alt={`${SITE.shortName} working at a desk`} draggable="false" />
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
