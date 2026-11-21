import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import { SAATHI_URL, saathi as s } from "./saathiData"
import SaathiHeroScene, { CountUp } from "./SaathiHeroScene"

// "**bold**" and "*italic*" inside content strings.
const rich = (text) =>
  text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>
    if (part.startsWith("*") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>
    return part
  })

const fmt = (n) => n.toLocaleString("en-IN")

function SectionHead({ title, text, id }) {
  return (
    <div className="sc-head st-head" id={id}>
      <h2>{title}</h2>
      {text && <p>{rich(text)}</p>}
    </div>
  )
}

// Points table drawn with bars, so the jump between rows is visible at a glance.
function PointsBars({ head, rows, unitPeople, lang }) {
  const max = Math.max(...rows.map(([, p]) => p))
  return (
    <div className="st-bars" role="table" aria-label={head[1]}>
      <div className="st-bars-head" role="row">
        <span role="columnheader">{head[0]}</span>
        <span role="columnheader">{head[1]}</span>
      </div>
      {rows.map(([label, pts], i) => (
        <div className="st-bar-row st-watch" role="row" key={label} style={{ "--i": i }}>
          <span className="st-bar-label" role="cell">
            {typeof label === "number" ? `${label} ${unitPeople[lang]}` : label}
          </span>
          <span className="st-bar-track" role="cell">
            <span className="st-bar-fill" style={{ width: `${Math.max(8, (pts / max) * 100)}%` }} />
            <strong>
              <CountUp text={fmt(pts)} delay={250} duration={1100} />
            </strong>
          </span>
        </div>
      ))}
    </div>
  )
}

function Podium({ block, labels, lang, tone }) {
  // Display order 2nd · 1st · 3rd, like a real podium.
  const order = [1, 0, 2]
  return (
    <div className={`st-podium-card st-watch st-${tone}`}>
      <h3>{block.title[lang]}</h3>
      <p>{block.note[lang]}</p>
      <div className="st-podium">
        {order.map((i) => (
          <div className={`st-step st-step-${i + 1}`} key={i}>
            <span className="st-medal" aria-hidden="true">{["🥇", "🥈", "🥉"][i]}</span>
            <strong>
              <CountUp text={block.places[i]} delay={[1500, 1150, 800][i]} duration={900} />
            </strong>
            <span className="st-step-block">{labels[i]}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function SaathiPage({ language }) {
  const lang = language === "hi" ? "hi" : "en"
  const people = { hi: "लोग", en: "people" }

  const pageRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Scroll-triggered build-up: each section (and each card/block marked
  // .st-watch) gets .st-in the first time its top passes 85% of the screen
  // height. Its CSS animations stay paused until then. Skipped for
  // reduced-motion users.
  // Positions come from offsetTop, not getBoundingClientRect/IntersectionObserver:
  // a waiting card is still transformed by its first keyframe (pushed down or
  // squashed), which would make it look off-screen when it isn't.
  useEffect(() => {
    const root = pageRef.current
    if (!root) return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    root.classList.add("st-anim")

    const pending = [...root.querySelectorAll(".st-sec, .st-watch")]
    const pageTop = (el) => {
      let y = 0
      for (let n = el; n; n = n.offsetParent) y += n.offsetTop
      return y
    }
    let frame = 0
    const check = () => {
      frame = 0
      const line = window.scrollY + window.innerHeight * 0.85
      for (let i = pending.length - 1; i >= 0; i--) {
        const el = pending[i]
        const top = pageTop(el)
        if (top < line && top + el.offsetHeight > window.scrollY) {
          el.classList.add("st-in")
          pending.splice(i, 1)
        }
      }
      if (!pending.length) stop()
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    const stop = () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    check()
    return () => {
      stop()
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="sc-page st-page" ref={pageRef}>
      <nav className="sc-subnav" aria-label="MyGov Saathi 2.0">
        <a className="sc-brand" href="#intro">
          🤝 MyGov Saathi 2.0
        </a>
        <div className="sc-subnav-links">
          {s.nav.map(([id, label]) => (
            <a href={`#${id}`} key={id}>
              {label[lang]}
            </a>
          ))}
        </div>
        <a className="sc-print" href={SAATHI_URL} target="_blank" rel="noreferrer">
          {lang === "hi" ? "जुड़ें ↗" : "Join ↗"}
        </a>
      </nav>

      {/* Hero */}
      <section className="section st-hero" id="intro">
        <div className="st-hero-grid">
          <div className="st-hero-copy">
            <p className="sc-pill sh-in" style={{ animationDelay: "0.1s" }}>{s.hero.pill[lang]}</p>
            <h1 aria-label={s.hero.title[lang]}>
              {[...s.hero.title[lang]].map((ch, i, all) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className={`sh-char${i >= all.length - 3 ? " sh-char-ver" : ""}`}
                  style={{ animationDelay: `${0.3 + i * 0.05}s` }}
                >
                  {ch === " " ? " " : ch}
                </span>
              ))}
            </h1>
            <p className="sc-subtitle sh-wipe">{s.hero.subtitle[lang]}</p>
            <p className="sc-lead sh-in" style={{ animationDelay: "1.3s" }}>{rich(s.hero.text[lang])}</p>
            <div className="sc-buttons sh-in" style={{ animationDelay: "1.5s" }}>
              <a className="sc-btn sc-btn-primary" href={SAATHI_URL} target="_blank" rel="noreferrer">
                {s.hero.cta[lang]}
              </a>
              <a className="sc-btn sc-btn-outline" href="#join">
                {s.hero.secondary[lang]}
              </a>
            </div>
          </div>
          <SaathiHeroScene lang={lang} />
        </div>
        <div className="st-hero-stats">
          {s.hero.stats.map((stat, i) => (
            <div
              className={`st-hero-stat st-hero-stat-${i}`}
              key={stat.small.en}
              style={{ animationDelay: `${2 + i * 0.25}s` }}
            >
              <span className="st-hero-stat-icon" aria-hidden="true">{["🆓", "💰", "🏆"][i]}</span>
              <strong>
                <CountUp text={stat.big[lang]} delay={2300 + i * 250} />
              </strong>
              <span>{stat.small[lang]}</span>
            </div>
          ))}
        </div>
      </section>

      {/* What is it */}
      <section className="section sc-section st-sec bg-white">
        <SectionHead title={s.intro.title[lang]} text={s.intro.text[lang]} />
        <div className="sc-grid-2">
          {s.intro.ways.map((w, i) => (
            <article className="sc-card st-way st-watch" key={w.t.en} style={{ "--i": i }}>
              <span className="st-way-num">{i + 1}</span>
              <span className="sc-emoji" aria-hidden="true">{w.icon}</span>
              <h3>{w.t[lang]}</h3>
              <p>{w.d[lang]}</p>
            </article>
          ))}
        </div>
        <p className="st-center">{rich(s.intro.after[lang])}</p>
        <p className="st-free">✅ {s.intro.note[lang]}</p>
      </section>

      {/* Why */}
      <section className="section sc-section st-sec" id="why">
        <SectionHead title={s.why.title[lang]} text={s.why.text[lang]} />
        <div className="sc-grid-3 st-grid-3">
          {s.why.cards.map((c, i) => (
            <article className="sc-card st-watch" key={c.t.en} style={{ "--i": i }}>
              <span className="sc-emoji" aria-hidden="true">{c.icon}</span>
              <h3>{c.t[lang]}</h3>
              <p>{c.d[lang]}</p>
            </article>
          ))}
        </div>
        <p className="sc-fit st-quote">💬 {s.why.bottom[lang]}</p>
      </section>

      {/* Join */}
      <section className="section sc-section st-sec bg-white" id="join">
        <SectionHead title={s.join.title[lang]} text={s.join.text[lang]} />
        <div className="st-join">
          <div className="sc-card st-watch">
            <h3>🧾 {s.join.needsTitle[lang]}</h3>
            <ul className="st-needs">
              {s.join.needs.map((n, i) => (
                <li key={n.t.en} style={{ "--i": i }}>
                  <span aria-hidden="true">{n.icon}</span>
                  {n.t[lang]}
                </li>
              ))}
            </ul>
          </div>
          <div className="sc-card st-watch">
            <h3>👣 {s.join.stepsTitle[lang]}</h3>
            <ol className="st-steps">
              {s.join.steps[lang].map((step, i) => (
                <li key={step} style={{ "--i": i }}>{rich(step)}</li>
              ))}
            </ol>
          </div>
        </div>
        <p className="sc-fit">⭐ {rich(s.join.after[lang])}</p>
        <p className="sc-small">ℹ️ {s.join.note[lang]}</p>
      </section>

      {/* Points */}
      <section className="section sc-section st-sec">
        <SectionHead title={s.points.title[lang]} text={s.points.text[lang]} />
        <p className="st-analogy">🥛 {s.points.analogy[lang]}</p>
        <h3 className="sc-h3">{s.points.decideTitle[lang]}</h3>
        <div className="sc-grid-3">
          {s.points.decide.map((d, i) => (
            <article className="sc-card st-watch" key={d.t.en} style={{ "--i": i }}>
              <span className="st-way-num">{i + 1}</span>
              <h3>{d.t[lang]}</h3>
              <p>{d.d[lang]}</p>
            </article>
          ))}
        </div>
        <h3 className="sc-h3">{s.points.termsTitle[lang]}</h3>
        <div className="sc-grid-2">
          {s.points.terms.map((t, i) => (
            <article className="sc-card st-term st-watch" key={t.t.en} style={{ "--i": i }}>
              <h3>{t.t[lang]}</h3>
              <p>{t.d[lang]}</p>
            </article>
          ))}
        </div>
        <p className="sc-caution st-mt">⚠️ {rich(s.points.note[lang])}</p>
      </section>

      {/* Levels */}
      <section className="section sc-section st-sec bg-white" id="levels">
        <SectionHead title={s.levels.title[lang]} text={s.levels.text[lang]} />
        <div className="st-levels">
          {s.levels.items.map((lv, i) => (
            <article className={`st-level st-watch st-${lv.key}`} key={lv.key} style={{ "--i": i }}>
              <div className="st-level-top">
                <span className="st-level-stars" aria-hidden="true">{"★".repeat(i + 1)}</span>
                <h3>{lv.name}</h3>
                <p>{lv.step[lang]}</p>
                <span className="st-level-range">{lv.range[lang]}</span>
              </div>
              <ul>
                {lv.perks[lang].map((p, j) => (
                  <li key={p} style={{ "--j": j }}>{rich(p)}</li>
                ))}
              </ul>
              <p className="st-level-reward">💰 <CountUp text={lv.reward[lang]} delay={900 + i * 250} duration={1000} /></p>
            </article>
          ))}
        </div>
      </section>

      {/* Earning */}
      <section className="section sc-section st-sec" id="earn">
        <SectionHead title={s.earn.title[lang]} />
        <div className="st-earn">
          <article className="sc-card st-earn-card st-watch">
            <span className="st-earn-tag">{s.earn.social.tag}</span>
            <h3>📱 {s.earn.social.title[lang]}</h3>
            <p>{rich(s.earn.social.text[lang])}</p>
            <PointsBars head={s.earn.social.head[lang]} rows={s.earn.social.rows} unitPeople={people} lang={lang} />
            <div className="st-example">
              <strong>{s.earn.social.exampleTitle[lang]}</strong>
              <p>{s.earn.social.example[lang]}</p>
            </div>
            <p className="sc-caution">💡 {rich(s.earn.social.tip[lang])}</p>
          </article>
          <article className="sc-card st-earn-card st-watch">
            <span className="st-earn-tag">{s.earn.events.tag}</span>
            <h3>🏘️ {s.earn.events.title[lang]}</h3>
            <p>{rich(s.earn.events.text[lang])}</p>
            <PointsBars head={s.earn.events.head[lang]} rows={s.earn.events.rows} unitPeople={people} lang={lang} />
            <p className="sc-fit">{rich(s.earn.events.rule[lang])}</p>
            <p className="st-farmer">🌾 {rich(s.earn.events.farmer[lang])}</p>
            <h4>📸 {s.earn.events.proofTitle[lang]}</h4>
            <ul className="faq-checklist">
              {s.earn.events.proof[lang].map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      {/* Big prizes */}
      <section className="section sc-section st-sec bg-white" id="prizes">
        <SectionHead title={s.prizes.title[lang]} text={s.prizes.text[lang]} />
        <div className="st-podiums">
          <Podium block={s.prizes.quarterly} labels={s.prizes.placeLabels[lang]} lang={lang} tone="silver" />
          <Podium block={s.prizes.annual} labels={s.prizes.placeLabels[lang]} lang={lang} tone="gold" />
        </div>
        <p className="st-center">{s.prizes.bottom[lang]}</p>
      </section>

      {/* Flow */}
      <section className="section sc-section st-sec">
        <SectionHead title={s.flow.title[lang]} text={s.flow.subtitle[lang]} />
        <div className="st-flow st-watch">
          <div className="st-node st-node-start">🌐 {s.flow.start[lang]}</div>
          <div className="st-arrow" aria-hidden="true">↓</div>
          <div className="st-flow-row st-flow-2">
            {s.flow.ways.map((w) => (
              <div className="st-node" key={w.t.en}>
                <strong>{w.t[lang]}</strong>
                <span>{w.d[lang]}</span>
              </div>
            ))}
          </div>
          <div className="st-arrow" aria-hidden="true">↓</div>
          <div className="st-node st-node-pool">🪙 {s.flow.pool[lang]}</div>
          <div className="st-arrow" aria-hidden="true">↓</div>
          <div className="st-flow-row st-flow-3">
            {s.flow.levels.map((l, i) => (
              <div className={`st-node st-node-${["star", "super", "mega"][i]}`} key={l.t}>
                <strong>{l.t}</strong>
                <span>{l.d[lang]}</span>
              </div>
            ))}
          </div>
          <div className="st-arrow" aria-hidden="true">↓</div>
          <div className="st-node st-node-end">🏆 {s.flow.end[lang]}</div>
        </div>
      </section>

      {/* Practical plan */}
      <section className="section sc-section st-sec bg-white" id="plan">
        <SectionHead title={s.plan.title[lang]} text={s.plan.text[lang]} />
        <div className="sc-grid-2">
          {s.plan.blocks.map((b, i) => (
            <article className="sc-card st-watch" key={b.t.en} style={{ "--i": i }}>
              <span className="sc-emoji" aria-hidden="true">{b.icon}</span>
              <h3>{b.t[lang]}</h3>
              <ul className="fm-list">
                {b.items[lang].map((it, j) => (
                  <li key={it} style={{ "--j": j }}>{rich(it)}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="sc-fit st-mt">🤝 {rich(s.plan.referral[lang])}</p>
      </section>

      {/* Safety */}
      <section className="section sc-section st-sec" id="safety">
        <div className="sc-safety">
          <span className="sc-safety-icon" aria-hidden="true">⚠️</span>
          <div>
            <SectionHead title={s.safety.title[lang]} />
            <div className="st-safety-grid">
              {s.safety.items.map((it, i) => (
                <div className="st-safety-item st-watch" key={it.t.en} style={{ "--i": i }}>
                  <span aria-hidden="true">{it.icon}</span>
                  <div>
                    <strong>{it.t[lang]}</strong>
                    <p>{rich(it.d[lang])}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="section sc-section st-sec bg-white">
        <div className="sc-cta">
          <div>
            <h3>{lang === "hi" ? "आज ही Saathi बनें" : "Become a Saathi today"}</h3>
            <p>{lang === "hi" ? "मुफ़्त · खेती के साथ-साथ · हर महीने इनाम का मौक़ा" : "Free · alongside farming · a chance to win every month"}</p>
          </div>
          <a className="sc-btn sc-btn-white" href={SAATHI_URL} target="_blank" rel="noreferrer">
            saathi.mygov.in ↗
          </a>
        </div>
        <p className="sc-small st-mt">{rich(s.footer.note[lang])}</p>
        <p className="st-prepared">{s.footer.preparedBy[lang]}</p>
        <Link className="fm-back st-mt" to="/schemes/public-participation">
          {s.footer.back[lang]}
        </Link>
      </section>
    </div>
  )
}
