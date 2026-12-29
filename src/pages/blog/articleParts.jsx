import { useEffect, useState } from "react"
import { CountUp } from "../schemes/SaathiHeroScene"

// Building blocks for a blog article, kept deliberately simple: light
// colours, full sentences, and one gentle fade-up when a block scrolls into
// view (.ar-watch gets .ar-in from BlogArticlePage).

export function ArSection({ id, num, title, lede, className = "", children }) {
  return (
    <section id={id} className={`ar-sec ${className}`}>
      <header className="ar-sec-head ar-watch">
        <span className="ar-num">{num}</span>
        <h2>{title}</h2>
      </header>
      {lede && <p className="ar-lede ar-watch">{lede}</p>}
      {children}
    </section>
  )
}

export function ArText({ children }) {
  return <div className="ar-text ar-watch">{children}</div>
}

export function ArSubhead({ children }) {
  return <h3 className="ar-subhead ar-watch">{children}</h3>
}

export function ArNote({ children }) {
  return (
    <p className="ar-note ar-watch">
      <span>ध्यान दें:</span> {children}
    </p>
  )
}

// Light highlight box for one important message.
export function ArCallout({ tone = "leaf", title, children }) {
  return (
    <div className={`ar-callout ar-watch tone-${tone}`}>
      {title && <strong>{title}</strong>}
      <p>{children}</p>
    </div>
  )
}

const STAT_ICONS = {
  leaf: <path d="M5 19c0-8 5-14 14-14 0 9-6 14-14 14Zm0 0 7-7" />,
  stack: <path d="M4 8l8-4 8 4-8 4-8-4Zm0 4 8 4 8-4M4 16l8 4 8-4" />,
  worm: <path d="M3 15c2-4 4-4 6 0s4 4 6 0 4-4 6 0" />,
  rupee: <path d="M7 5h10M7 9h10M9 5c5 0 5 8 0 8H7l8 7" />,
}

// Stat cards: icon, big number (counts up), and the full sentence below.
export function ArStats({ items }) {
  return (
    <div className="ar-stats">
      {items.map((s, i) => (
        <div className={`ar-stat ar-watch tone-${s.tone}`} key={i}>
          <span className="ar-stat-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">{STAT_ICONS[s.icon]}</svg>
          </span>
          <b className="ar-stat-num">
            <CountUp text={s.value} delay={200} />
          </b>
          <p className="ar-stat-label">{s.label}</p>
        </div>
      ))}
    </div>
  )
}

// A list of simple cards: a heading, an optional highlighted value, and a
// full sentence. `numbered` shows 1, 2, 3… in front.
export function ArPoints({ items, numbered = false, columns = 1 }) {
  return (
    <ul className={`ar-points cols-${columns}`}>
      {items.map((p, i) => (
        <li className={`ar-point ar-watch tone-${p.tone || "leaf"}`} key={p.title}>
          {numbered && (
            <span className="ar-point-num" aria-hidden="true">
              {i + 1}
            </span>
          )}
          <div>
            <h3>{p.title}</h3>
            {p.value && <span className="ar-pill">{p.value}</span>}
            <p>{p.text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

// Wrong belief, then the truth.
export function ArMyths({ items, mythLabel, truthLabel }) {
  return (
    <div className="ar-myths">
      {items.map((m) => (
        <div className="ar-myth ar-watch" key={m.myth}>
          <p className="ar-myth-q">
            <span className="ar-tag is-bad">✕ {mythLabel}</span>
            {m.myth}
          </p>
          <p className="ar-myth-a">
            <span className="ar-tag is-good">✓ {truthLabel}</span>
            {m.truth}
          </p>
        </div>
      ))}
    </div>
  )
}

// Two lists: what harms vs. what helps.
export function ArSplit({ bad, good }) {
  return (
    <div className="ar-split">
      {[bad, good].map((col, k) => (
        <div className={`ar-split-col ar-watch ${k ? "is-good" : "is-bad"}`} key={col.title}>
          <h3>
            <span aria-hidden="true">{k ? "✓" : "✕"}</span>
            {col.title}
          </h3>
          <ul>
            {col.items.map((it) => (
              <li key={it.what}>
                <b>{it.what}</b>
                <em>{it.effect}</em>
                <p>{it.why}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export function ArSteps({ items }) {
  return (
    <ol className="ar-steps">
      {items.map((s, i) => (
        <li className="ar-watch" key={s.title}>
          <span className="ar-step-dot" aria-hidden="true">{i + 1}</span>
          <div>
            <b>{s.title}</b>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function ArClosing({ title, paras, punch }) {
  return (
    <aside className="ar-closing ar-watch">
      <h2>{title}</h2>
      {paras.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <p className="ar-punch">
        {punch.map((line, i) => (
          <span key={i}>{line}</span>
        ))}
      </p>
    </aside>
  )
}

// Sticky contents list (desktop); highlights the section being read.
export function ArToc({ title, sections }) {
  const [active, setActive] = useState(sections[0]?.id)
  useEffect(() => {
    const onScroll = () => {
      const line = window.scrollY + window.innerHeight * 0.3
      let current = sections[0]?.id
      for (const s of sections) {
        const el = document.getElementById(s.id)
        if (!el) continue
        let y = 0
        for (let n = el; n; n = n.offsetParent) y += n.offsetTop
        if (y <= line) current = s.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [sections])

  return (
    <nav className="ar-toc" aria-label={title}>
      <p>{title}</p>
      <ol>
        {sections.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className={active === s.id ? "is-active" : ""}>
              <span>{i + 1}</span>
              {s.short}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

