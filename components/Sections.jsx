"use client";
/* Sections shared between the home page and the sub-pages.
   All text comes from content/site.js; motion is wired by lib/motion.js
   through data-* attributes (data-reveal, data-tilt, data-proc, data-count...). */
import { useEffect, useRef, useState } from "react";
import { SITE, WHY, PROCESS, TESTIMONIALS, FAQS, POSTS, ENQUIRY } from "@/content/site";
import { d, ArrowUpRight, ArrowRight } from "@/components/Chrome";
import { coverSet } from "@/lib/seo";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const fmtDate = s => { const [y, m, dd] = s.split("-").map(Number); return `${dd} ${MONTHS[m - 1]} ${y}`; };
const pad = n => String(n).padStart(2, "0");
const initials = n => n.split(/\s+/).map(w => w[0]).slice(0, 2).join("").toUpperCase();
/* avatar: photo if the testimonial has one, otherwise initials */
// eslint-disable-next-line @next/next/no-img-element
const Av = ({ t, sm }) => <span className={"av" + (sm ? " sm" : "")}>{t.img ? <img src={t.img} alt="" /> : initials(t.name)}</span>;

export function Head({ eyebrow, title, num, left }) {
  return (
    <div className={"head" + (left ? " head-l" : "")}>
      <span className="eyebrow" data-reveal="">{num && <b className="sec-num">{num}</b>}{eyebrow}</span>
      <h2 className="h2" data-reveal="" style={d(".08s")}>{title}</h2>
      <div className="bar" data-reveal="" style={d(".16s")} />
    </div>
  );
}

/* big headline whose letters rise in one after another */
export function Split({ text, as: Tag = "h1", className = "", hero }) {
  let i = 0;
  return (
    <Tag className={"split " + className} {...(hero ? { "data-hero": "" } : { "data-reveal": "" })} aria-label={text}>
      {text.split(" ").map((w, wi) => (
        <span className="sw" key={wi} aria-hidden="true">
          {[...w].map((c, ci) => <span className="sc" key={ci} style={{ "--i": i++ }}>{c}</span>)}
        </span>
      ))}
    </Tag>
  );
}

/* ---------- why work with me ---------- */
export function WhyMe() {
  return (
    <section id="why" className="sec">
      <div className="why-grid">
        <div className="why-side">
          <Head eyebrow="Working together" title="Why work with me." left />
          <p className="why-intro" data-reveal="" style={d(".2s")}>{WHY.intro}</p>
          <a href="#process" className="text-link" data-reveal="" style={d(".28s")}>See how I work <ArrowRight /></a>
        </div>
        <ol className="why-list focus-blur">
          {WHY.points.map((p, i) => (
            <li key={i} className="why glass card" data-reveal="" style={d((i * .08).toFixed(2) + "s")}><span className="spot" />
              <span className="why-n" aria-hidden="true">{pad(i + 1)}</span>
              <div><h3>{p.title}</h3><p>{p.text}</p></div>
              <span className="why-bar" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- how I work: a timeline whose red line draws as you scroll ---------- */
export function Process() {
  return (
    <section id="process" className="sec">
      <Head eyebrow="Process" title="How a project runs." />
      <div className="proc" data-proc="">
        <div className="proc-track"><i /></div>
        {PROCESS.map((s, i) => (
          <div className="step" key={i} data-reveal="" style={d((i * .12).toFixed(2) + "s")}>
            <span className="node"><b>{pad(i + 1)}</b></span>
            <div className="step-card glass card"><span className="spot" />
              <div className="step-top"><span className="step-k">Step {pad(i + 1)}</span><span className="chip step-t">{s.time}</span></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>{s.gets.map(g => <li key={g}>{g}</li>)}</ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- testimonials: auto-advancing quote carousel ---------- */
function Words({ text, hl }) {
  const parts = hl && text.includes(hl) ? [[text.slice(0, text.indexOf(hl)), 0], [hl, 1], [text.slice(text.indexOf(hl) + hl.length), 0]] : [[text, 0]];
  let i = 0;
  return parts.flatMap(([t, em], pi) => t.split(/(\s+)/).filter(Boolean).map((w, wi) =>
    /\s/.test(w) ? " " : <span key={pi + "-" + wi} className={"qw" + (em ? " em" : "")} style={{ "--i": i++ }}>{w}</span>));
}
export function Testimonials() {
  const [i, setI] = useState(0), [paused, setPaused] = useState(false);
  const N = TESTIMONIALS.length, t = TESTIMONIALS[i];
  const go = n => setI((n + N) % N);
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setI(v => (v + 1) % N), 7000);
    return () => clearTimeout(id);
  }, [i, paused, N]);
  return (
    <section id="testimonials" className="sec">
      <Head eyebrow="Testimonials" title="What people say." />
      <div className="tst glass" data-reveal="" style={d(".1s")} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <span className="tst-mark" aria-hidden="true">&ldquo;</span>
        <div className="tst-count"><span className="cur">{pad(i + 1)}</span> / {pad(N)}</div>
        <blockquote key={i} className="tst-q"><Words text={t.quote} hl={t.hl} /></blockquote>
        <div className="tst-who" key={"w" + i}><Av t={t} /><span><b>{t.name}</b><small>{t.role}</small></span></div>
        <div className="tst-ctrl">
          <div className="tst-tabs" role="tablist">
            {TESTIMONIALS.map((x, k) => (
              <button key={k} role="tab" aria-selected={k === i} aria-label={x.name} className={"tst-tab" + (k === i ? " on" : "")} onClick={() => go(k)}>
                <Av t={x} sm />
                <i className="tst-prog" style={{ animationPlayState: paused ? "paused" : "running" }} key={k === i ? "a" + i : "b"} />
              </button>
            ))}
          </div>
          <div className="tst-btns">
            <button className="chip rnd" aria-label="Previous" onClick={() => go(i - 1)}><ArrowRight /></button>
            <button className="chip rnd" aria-label="Next" onClick={() => go(i + 1)}><ArrowRight /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ accordion ---------- */
export function Faq({ items = FAQS }) {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="sec">
      <div className="faq-grid">
        <div className="faq-side">
          <Head eyebrow="FAQ" title="Before you get in touch." left />
          <div className="faq-ask glass" data-reveal="" style={d(".2s")}>
            <p>Still have a question?</p>
            <a href="/contact" className="text-link">Ask me directly <ArrowRight /></a>
          </div>
        </div>
        <div className="faq-list">
          {items.map((f, k) => (
            <div key={k} data-reveal="" style={d((k * .06).toFixed(2) + "s")}><div className={"faq glass" + (open === k ? " open" : "")}>
              <button className="faq-q" aria-expanded={open === k} onClick={() => setOpen(open === k ? -1 : k)}>
                <span className="faq-n">{pad(k + 1)}</span><span className="faq-t">{f.q}</span><span className="pm" aria-hidden="true" />
              </button>
              <div className="faq-a"><div><p>{f.a}</p></div></div>
            </div></div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- blog cards ---------- */
export function PostCard({ p, big, i = 0 }) {
  return (
    <a href={`/blog/${p.slug}`} className={"post glass card" + (big ? " big" : "")} data-reveal="" data-tilt="" style={d((i * .08).toFixed(2) + "s")}>
      <span className="spot" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className="post-img"><div><img src={p.cover} srcSet={coverSet(p.cover) || undefined} sizes={big ? "(max-width: 900px) 92vw, 50vw" : "(max-width: 700px) 92vw, 33vw"} alt={p.coverAlt || ""} width="1400" height="933" loading="lazy" decoding="async" /></div><span className="chip post-cat">{p.cat}</span></div>
      <div className="post-body">
        <div className="post-meta"><span>{fmtDate(p.date)}</span><i /><span>{p.read} read</span></div>
        <h3>{p.title}</h3>
        <p>{p.excerpt}</p>
        <span className="post-go">Read article <ArrowUpRight size={14} /></span>
      </div>
    </a>
  );
}
export function BlogPreview() {
  const feat = POSTS.find(p => p.featured) || POSTS[0], rest = POSTS.filter(p => p !== feat).slice(0, 2);
  return (
    <section id="insights" className="sec">
      <div className="row-head">
        <Head eyebrow="Blog" title="Insights." left />
        <a href="/blog" className="more-btn glass hov" data-reveal=""><span>All articles</span><span className="arr">↗</span></a>
      </div>
      <div className="blog-prev">
        <PostCard p={feat} big />
        <div className="blog-side">{rest.map((p, i) => <PostCard key={p.slug} p={p} i={i + 1} />)}</div>
      </div>
    </section>
  );
}

/* ---------- contact: details card + full enquiry form ---------- */
const Ic = {
  mail: <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm0 1.5V7l8 5.5L20 7v-.5z" />,
  pin: <path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4.5A2.5 2.5 0 1 0 12 11.5 2.5 2.5 0 0 0 12 6.5z" />,
  clock: <path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm-.9 4.5v6.3l5 3 .9-1.5-4.1-2.4V6.5z" />,
  phone: <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" />,
  wa: <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.25-.12-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.64.8-.79.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.3-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.67.31 2.8 2.8 0 0 0-.87 2.08 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.69 2.23.75 3.03.63.49-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28z" />,
};
const Icon = ({ n }) => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">{Ic[n]}</svg>;

function toast(msg) {
  const el = document.getElementById("toast"); if (!el) return;
  el.textContent = msg; el.classList.add("show");
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("show"), 4200);
}

function Pills({ name, options, value, set }) {
  return (
    <div className="pill-pick" role="radiogroup">
      {options.map(o => (
        <label key={o} className={"pp chip" + (value === o ? " on" : "")}>
          <input type="radio" name={name} value={o} checked={value === o} onChange={() => set(o)} />{o}
        </label>
      ))}
    </div>
  );
}

export function ContactForm() {
  const ref = useRef(null);
  const [timeline, setTimeline] = useState(ENQUIRY.timelines[1]), [budget, setBudget] = useState("");
  const compose = () => {
    const f = new FormData(ref.current), v = k => (f.get(k) || "").toString().trim();
    return [`Hi ${SITE.shortName}, I'm ${v("name")}.`, "",
      `Topic: ${v("topic")}`, `Timeline: ${timeline}`, budget && `Budget: ${budget}`,
      `Email: ${v("email")}`, v("phone") && `Phone: ${v("phone")}`, "", v("message")].filter(x => x !== false && x !== "").join("\n");
  };
  const burst = () => { const b = ref.current.querySelector(".liquid")?.getBoundingClientRect(); if (b && window.sparkBurst) window.sparkBurst(b.left + b.width / 2, b.top + b.height / 2); };
  const done = msg => { toast(msg); burst(); ref.current.reset(); setBudget(""); setTimeline(ENQUIRY.timelines[1]); };
  const onSubmit = e => {
    e.preventDefault();
    window.open(`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(compose())}`, "_blank", "noopener");
    done("Opening WhatsApp with your enquiry...");
  };
  const viaEmail = () => {
    if (!ref.current.reportValidity()) return;
    const f = new FormData(ref.current);
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Enquiry: " + f.get("topic"))}&body=${encodeURIComponent(compose())}`;
    done("Opening your email app...");
  };
  return (
    <form ref={ref} onSubmit={onSubmit} className="enq">
      <div className="row2">
        <div className="field"><label htmlFor="fName">Your name *</label><input id="fName" name="name" className="input" required placeholder="Your name" type="text" autoComplete="name" /></div>
        <div className="field"><label htmlFor="fEmail">Email *</label><input id="fEmail" name="email" className="input" required placeholder="you@example.com" type="email" autoComplete="email" /></div>
      </div>
      <div className="row2">
        <div className="field"><label htmlFor="fPhone">Phone <em>(optional)</em></label><input id="fPhone" name="phone" className="input" placeholder="+00 00000 00000" type="tel" autoComplete="tel" /></div>
        <div className="field"><label htmlFor="fTopic">What&apos;s it about? *</label>
          <div className="sel"><select id="fTopic" name="topic" className="input" required defaultValue="">
            <option value="" disabled>Choose a topic</option>
            {ENQUIRY.topics.map(t => <option key={t}>{t}</option>)}
          </select></div>
        </div>
      </div>
      <fieldset className="field"><legend>Timeline</legend><Pills name="timeline" options={ENQUIRY.timelines} value={timeline} set={setTimeline} /></fieldset>
      <fieldset className="field"><legend>Budget <em>(optional)</em></legend><Pills name="budget" options={ENQUIRY.budgets} value={budget} set={setBudget} /></fieldset>
      <div className="field"><label htmlFor="fMsg">Message *</label><textarea id="fMsg" name="message" className="input" required rows={5} placeholder="Tell me about your project, goals and anything I should know..." /></div>
      <div className="form-end">
        <button type="submit" className="liquid" data-liquid="Send via WhatsApp" style={{ width: 260, height: 60 }} />
        <button type="button" className="text-link" onClick={viaEmail}>or send by email <ArrowRight /></button>
      </div>
      <p className="form-note">Your details are only used to reply to you. Nothing is stored on this site.</p>
    </form>
  );
}

export function ContactDetails() {
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard?.writeText(SITE.email).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }); };
  const a = SITE.availability;
  return (
    <aside className="c-details">
      <div className={"avail-card glass" + (a.open ? "" : " off")} data-reveal="">
        <span className="pulse"><i /></span>
        <div><b>{a.label}</b><small>{a.note}</small></div>
      </div>
      <div className="c-item glass card" data-reveal="" style={d(".06s")}><span className="spot" />
        <span className="c-ic"><Icon n="mail" /></span>
        <div><small>Email</small><a href={"mailto:" + SITE.email}>{SITE.email}</a></div>
        <button className={"chip copy" + (copied ? " ok" : "")} onClick={copy}>{copied ? "Copied" : "Copy"}</button>
      </div>
      <a href={"tel:" + SITE.phoneTel} className="c-item glass card" data-reveal="" style={d(".12s")}><span className="spot" />
        <span className="c-ic"><Icon n="phone" /></span><div><small>Call</small><span>{SITE.phoneDisplay}</span></div>
      </a>
      <a href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(SITE.whatsappGreeting)}`} target="_blank" rel="noopener noreferrer" className="c-item glass card wa" data-reveal="" style={d(".18s")}><span className="spot" />
        <span className="c-ic"><Icon n="wa" /></span><div><small>WhatsApp</small><span>Chat now</span></div>
      </a>
      <div className="c-item glass card" data-reveal="" style={d(".24s")}><span className="spot" />
        <span className="c-ic"><Icon n="pin" /></span><div><small>Based in</small><span>{SITE.location}</span><small className="sub">{SITE.timezone} · works remotely</small></div>
      </div>
      <div className="c-item glass card" data-reveal="" style={d(".3s")}><span className="spot" />
        <span className="c-ic"><Icon n="clock" /></span><div><small>Response time</small><span>{SITE.responseTime}</span></div>
      </div>
      <div className="socials" data-reveal="" style={d(".36s")}>
        {SITE.socials.map(s => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="soc chip"><b>{s.label}</b><small>{s.handle}</small><ArrowUpRight size={13} /></a>
        ))}
      </div>
    </aside>
  );
}

export function ContactBlock({ id = "contact", title = "Tell me what you need." }) {
  return (
    <section id={id} className="sec">
      <Head eyebrow="Contact" title={title} />
      <div className="contact-grid">
        <ContactDetails />
        <div className="rel">
          <div className="halo" />
          <div className="form-card glass lift" data-reveal="" style={d(".1s")}><ContactForm /></div>
        </div>
      </div>
    </section>
  );
}
