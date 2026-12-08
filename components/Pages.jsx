"use client";
/* Sub-page bodies: work index, case study, blog index, article, contact.
   Rendered inside <PageShell> (components/Chrome.jsx). */
import { useState } from "react";
import { SITE, PROJECTS, CASE_DEFAULTS, POSTS, POST_DEFAULT_BODY, BLOG, FAQS } from "@/content/site";
import { d, ArrowUpRight, ArrowRight } from "@/components/Chrome";
import { Split, PostCard, fmtDate, ContactDetails, ContactForm, Faq } from "@/components/Sections";
import { coverSet } from "@/lib/seo";

const pad = n => String(n).padStart(2, "0");

function PageHero({ eyebrow, title, intro, back, children }) {
  return (
    <header className="pg-hero">
      {back && <a href={back.href} className="back" data-hero=""><ArrowRight size={16} /> {back.label}</a>}
      <span className="eyebrow" data-hero="">{eyebrow}</span>
      <Split text={title} hero className="pg-h" />
      {intro && <p className="pg-intro" data-hero="">{intro}</p>}
      {children}
    </header>
  );
}

/* ---------- /work ---------- */
export function WorkIndex() {
  return (
    <>
      <PageHero eyebrow="Selected work" title="Case studies." intro={`Campaigns and projects ${SITE.shortName} has worked on. Each one opens the full story.`} />
      <section className="sec pt0">
        <div className="work-grid">
          {PROJECTS.map((p, i) => (
            <a key={p.slug} href={`/work/${p.slug}`} className="wk glass card" data-reveal="" data-tilt="" style={d((i % 3 * .08).toFixed(2) + "s")}>
              <span className="spot" />
              <div className="wk-img"><div style={{ backgroundImage: `url('${p.img}')` }} /><span className="chip wk-cat">{p.cat}</span><span className="chip wk-go"><ArrowUpRight size={14} /></span></div>
              <div className="wk-body"><span className="wk-n">{pad(i + 1)}</span><div><h3>{p.title}</h3><p>{p.summary}</p></div></div>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}

/* ---------- /work/[slug] ---------- */
export function CaseStudy({ slug }) {
  const idx = PROJECTS.findIndex(p => p.slug === slug), p = { ...CASE_DEFAULTS, ...PROJECTS[idx] };
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const gallery = [PROJECTS[(idx + 3) % PROJECTS.length].img, PROJECTS[(idx + 5) % PROJECTS.length].img];
  return (
    <article className="cs">
      <PageHero eyebrow={p.cat} title={p.title} intro={p.summary} back={{ href: "/work", label: "All case studies" }}>
        <dl className="cs-meta" data-hero="">
          {[["Client", p.client], ["Role", p.role], ["Year", p.year], ["Timeline", p.duration]].map(([k, v]) => v && <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </PageHero>

      <div className="cs-cover" data-reveal="">
        <div className="cs-cover-in glass"><div className="cs-img" data-parallax=".12" style={{ backgroundImage: `url('${p.img}')` }} /></div>
      </div>

      <section className="sec cs-sec">
        <div className="cs-row">
          <div className="cs-label" data-reveal=""><span>01</span>The challenge</div>
          <div className="cs-text">{p.challenge.map((t, i) => <p key={i} data-reveal="" style={d((i * .08).toFixed(2) + "s")}>{t}</p>)}</div>
        </div>
        <div className="cs-row">
          <div className="cs-label" data-reveal=""><span>02</span>The approach</div>
          <ol className="cs-steps">
            {p.approach.map((s, i) => (
              <li key={i} className="glass card" data-reveal="" style={d((i * .08).toFixed(2) + "s")}><span className="spot" />
                <span className="cs-sn">{pad(i + 1)}</span><div><h3>{s.title}</h3><p>{s.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
        {p.results.length > 0 && <div className="cs-row">
          <div className="cs-label" data-reveal=""><span>03</span>The results</div>
          <div className="cs-results">
            {p.results.map((r, i) => (
              <div key={i} className="stat glass" data-reveal="" style={d((i * .1).toFixed(2) + "s")}>
                <div className="stat-light" />
                <div className="stat-fig"><span data-count={r.value}>0</span><span className="stat-suf">{r.suffix}</span></div>
                <div className="stat-line" /><div className="stat-label">{r.label}</div>
              </div>
            ))}
          </div>
        </div>}
        <div className="cs-gallery">
          {gallery.map((g, i) => <div key={i} className="cs-g glass" data-reveal="" style={d((i * .1).toFixed(2) + "s")}><div data-parallax={i ? ".08" : "-.08"} style={{ backgroundImage: `url('${g}')` }} /></div>)}
        </div>
        <figure className="cs-quote" data-reveal="">
          <blockquote>&ldquo;{p.quote.text}&rdquo;</blockquote>
          <figcaption><b>{p.quote.name}</b> · {p.quote.role}</figcaption>
        </figure>
      </section>

      <section className="sec cs-end">
        <a href={`/work/${next.slug}`} className="next-p" data-reveal="">
          <span className="eyebrow">Next case study</span>
          <span className="next-t">{next.title}<ArrowUpRight size={48} width={1.6} /></span>
          <span className="next-img" style={{ backgroundImage: `url('${next.img}')` }} />
        </a>
        <div className="cs-cta glass" data-reveal="">
          <p>Want results like these for your brand?</p>
          <a href="/contact" className="talk-btn btn-red">Start a similar project</a>
        </div>
      </section>
    </article>
  );
}

/* ---------- /blog ---------- */
export function BlogIndex() {
  const cats = ["All", ...new Set(POSTS.map(p => p.cat))];
  const [cat, setCat] = useState("All");
  const list = POSTS.filter(p => cat === "All" || p.cat === cat);
  const feat = cat === "All" ? (POSTS.find(p => p.featured) || POSTS[0]) : null;
  return (
    <>
      <PageHero eyebrow="Blog" title={BLOG.title} intro={BLOG.intro} />
      <section className="sec pt0">
        <div className="filters" data-reveal="" role="tablist">
          {cats.map(c => <button key={c} role="tab" aria-selected={cat === c} className={"chip flt" + (cat === c ? " on" : "")} onClick={() => setCat(c)}>{c}<small>{c === "All" ? POSTS.length : POSTS.filter(p => p.cat === c).length}</small></button>)}
        </div>
        <div className="blog-list" key={cat}>
          {feat && <PostCard p={feat} big />}
          <div className="blog-grid">
            {list.filter(p => p !== feat).map((p, i) => <PostCard key={p.slug} p={p} i={i % 3} />)}
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------- /blog/[slug] ---------- */
export function Article({ slug }) {
  const p = POSTS.find(x => x.slug === slug), body = p.body || POST_DEFAULT_BODY;
  const related = POSTS.filter(x => x !== p).sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat)).slice(0, 3);
  return (
    <article className="art">
      <div className="read-bar"><i id="readBar" /></div>
      <PageHero eyebrow={p.cat} title={p.title} back={{ href: "/blog", label: "All articles" }}>
        <div className="art-meta" data-hero="">
          <span className="av">{SITE.shortName[0]}</span>
          <span><a href="/#about" rel="author"><b>{SITE.name}</b></a><small><time dateTime={p.date}>{fmtDate(p.date)}</time> · {p.read} read</small></span>
        </div>
      </PageHero>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className="cs-cover" data-reveal=""><div className="cs-cover-in glass"><div className="cs-img" data-parallax=".1"><img src={p.cover} srcSet={coverSet(p.cover) || undefined} sizes="(max-width: 1280px) 92vw, 1200px" alt={p.coverAlt || ""} width="1400" height="933" fetchPriority="high" decoding="async" /></div></div></div>
      <div className="art-body" id="artBody">
        <p className="art-lead" data-reveal="">{p.excerpt}</p>
        {body.map((b, i) =>
          b.h ? <h2 key={i} data-reveal="">{b.h}</h2>
          : b.quote ? <blockquote key={i} data-reveal="">{b.quote}</blockquote>
          : b.list ? <ul key={i} data-reveal="">{b.list.map(x => <li key={x}>{x}</li>)}</ul>
          : <p key={i} data-reveal="">{b.p}</p>)}
        <div className="art-end glass" data-reveal="">
          <p>Found this useful? Let&apos;s talk about your brand.</p>
          <a href="/contact" className="talk-btn btn-red">Get in touch</a>
        </div>
      </div>
      <section className="sec">
        <div className="row-head"><div className="head head-l"><span className="eyebrow" data-reveal="">Keep reading</span><h2 className="h2 sm" data-reveal="">More insights.</h2></div></div>
        <div className="blog-grid">{related.map((r, i) => <PostCard key={r.slug} p={r} i={i} />)}</div>
      </section>
    </article>
  );
}

/* ---------- /contact ---------- */
export function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk." intro="Tell me about your business and what you want more of: calls, enquiries, visits or sales. I'll reply with next steps." />
      <section className="sec pt0" id="contact">
        <div className="contact-grid">
          <ContactDetails />
          <div className="rel"><div className="halo" /><div className="form-card glass" data-reveal="" style={d(".1s")}><ContactForm /></div></div>
        </div>
      </section>
      <Faq items={FAQS.slice(0, 5)} />
    </>
  );
}
