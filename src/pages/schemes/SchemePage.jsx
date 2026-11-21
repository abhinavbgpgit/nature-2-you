import { Link, useParams } from "react-router-dom"
import { findScheme, schemesMenu } from "./schemesData"

// A scheme category: a grid of programme cards, or a "coming soon" note
// for categories whose programmes aren't written yet.
export default function SchemePage({ language }) {
  const lang = language === "hi" ? "hi" : "en"
  const scheme = findScheme(useParams().slug)

  if (!scheme?.programs) {
    return (
      <div className="coming-soon-page">
        <div className="coming-soon-content">
          <p className="coming-soon-label">{schemesMenu.label[lang]}</p>
          <h1>
            {scheme ? `${scheme.icon} ${scheme.title[lang]}` : lang === "hi" ? "पेज नहीं मिला" : "Page not found"}
          </h1>
          {scheme && <p className="coming-soon-sub">{scheme.summary[lang]}</p>}
          <p className="coming-soon-text">{lang === "hi" ? "जल्द आ रहा है" : "Coming Soon"}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="header-offset">
      <section className="section sch-section">
        <div className="sch-head">
          <p className="sch-eyebrow">{schemesMenu.label[lang]}</p>
          <h1>
            <span aria-hidden="true">{scheme.icon}</span> {scheme.title[lang]}
          </h1>
          <p>{scheme.summary[lang]}</p>
        </div>
        <div className="sch-grid">
          {scheme.programs.map((p) => (
            <Link className="sch-card" to={p.to} key={p.to}>
              <span className="sch-card-icon" aria-hidden="true">{p.icon}</span>
              <span className="sch-card-tag">{p.tag[lang]}</span>
              <h2>{p.title[lang]}</h2>
              <p>{p.summary[lang]}</p>
              <ul>
                {p.points[lang].map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <span className="sch-card-cta">{lang === "hi" ? "पूरी जानकारी देखें →" : "See full details →"}</span>
            </Link>
          ))}
          <div className="sch-card sch-card-soon">
            <span className="sch-card-icon" aria-hidden="true">📢</span>
            <h2>{lang === "hi" ? "और अभियान जल्द" : "More campaigns soon"}</h2>
            <p>{lang === "hi" ? "दूसरे सरकारी अभियानों की जानकारी यहाँ जल्द जोड़ी जाएगी।" : "Details of other government campaigns will be added here soon."}</p>
          </div>
        </div>
      </section>
    </div>
  )
}
