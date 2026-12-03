import { useEffect, useRef } from "react"
import { Link, useParams } from "react-router-dom"
import useScrollReveal from "../../hooks/useScrollReveal"
import { findModule } from "../farming-modules/modulesData"
import { findArticle } from "../blog/blogData"
import { animalUnits, animalsUi, findAnimalUnit, unitPhoto } from "./animalsData"

// One unit of the Animal Diversity Model (/animals/<slug>).
// Light and simple: hero, animals, what you get, links to the rest of the farm,
// one care tip, then the whole model so the farmer sees the full picture.
export default function AnimalUnitPage({ language }) {
  const lang = language === "hi" ? "hi" : "en"
  const { slug } = useParams()
  const unit = findAnimalUnit(slug)
  const rootRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  useScrollReveal(rootRef, { selector: ".an-watch", animClass: "an-anim", inClass: "an-in", deps: [slug] })

  if (!unit) {
    return (
      <section className="section fm-detail">
        <p className="section-copy">{animalsUi.notFound[lang]}</p>
      </section>
    )
  }

  const photo = unitPhoto(unit)
  const guides = unit.modules.map(findModule).filter(Boolean)
  const blog = unit.blog && findArticle(unit.blog)

  return (
    <div ref={rootRef} className={`an-page ${lang === "hi" ? "bl-hi" : ""}`}>
      {/* Hero */}
      <header className="an-hero">
        <div className="an-hero-inner">
          <div className="an-hero-copy">
            <p className="an-eyebrow">{animalsUi.model[lang]}</p>
            <h1>
              <span aria-hidden="true">{unit.icon}</span> {unit.title[lang]}
            </h1>
            <p className="an-lede">{unit.intro[lang]}</p>
            <div className="an-chips">
              {unit.animals.map((a) => (
                <span className="an-chip" key={a.t.en}>
                  <span aria-hidden="true">{a.icon}</span> {a.t[lang]}
                </span>
              ))}
            </div>
          </div>
          {photo ? (
            <figure className="an-hero-media">
              <img src={photo.src} alt={unit.title[lang]} />
              <figcaption>
                <a href={photo.source} target="_blank" rel="noreferrer">
                  📷 {photo.credit}
                </a>
              </figcaption>
            </figure>
          ) : (
            <div className="an-hero-media an-hero-emoji" aria-hidden="true">
              {unit.animals.map((a) => (
                <span key={a.t.en}>{a.icon}</span>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="an-main">
        {/* Animals */}
        <section className="an-section">
          <h2 className="an-title an-watch">{animalsUi.animalsTitle[lang]}</h2>
          <div className="an-grid">
            {unit.animals.map((a, i) => (
              <article className="an-card an-watch" style={{ "--i": i }} key={a.t.en}>
                <span className="an-card-icon" aria-hidden="true">{a.icon}</span>
                <h3>{a.t[lang]}</h3>
                <p>{a.d[lang]}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Outputs */}
        <section className="an-section">
          <h2 className="an-title an-watch">{animalsUi.outputsTitle[lang]}</h2>
          <div className="an-grid">
            {unit.outputs.map((o, i) => (
              <article className="an-card an-out an-watch" style={{ "--i": i }} key={o.t.en}>
                <span className="an-card-icon" aria-hidden="true">{o.icon}</span>
                <h3>{o.t[lang]}</h3>
                <p>{o.d[lang]}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Links to the rest of the farm + care tip */}
        <section className="an-section an-two">
          <div className="an-links an-watch">
            <h2 className="an-title">{animalsUi.linksTitle[lang]}</h2>
            <ul>
              {unit.links[lang].map((l) => (
                <li key={l}>
                  <span aria-hidden="true">🔄</span>
                  {l}
                </li>
              ))}
            </ul>
          </div>
          <div className="an-care an-watch">
            <h2 className="an-title">
              <span aria-hidden="true">⚠️</span> {animalsUi.careTitle[lang]}
            </h2>
            <p>{unit.care[lang]}</p>
          </div>
        </section>

        {(guides.length > 0 || blog) && (
          <section className="an-section an-watch">
            <h2 className="an-title">{animalsUi.readMore[lang]}</h2>
            <div className="fm-others">
              {guides.map((m) => (
                <Link className="fm-other" to={`/farming-model/${m.slug}`} key={m.slug}>
                  <span aria-hidden="true">{m.icon}</span>
                  {m.title[lang]}
                </Link>
              ))}
              {blog && (
                <Link className="fm-other" to={`/blog/${blog.slug}`}>
                  <span aria-hidden="true">📖</span>
                  {lang === "hi" ? blog.titleHi : blog.titleEn}
                </Link>
              )}
            </div>
          </section>
        )}

        {/* The whole model */}
        <section className="an-section an-model">
          <div className="an-watch">
            <h2 className="an-title">{animalsUi.allTitle[lang]}</h2>
            <p className="an-model-text">{animalsUi.allText[lang]}</p>
          </div>
          <div className="an-units">
            {animalUnits.map((u, i) => {
              const here = u.slug === unit.slug
              return (
                <Link
                  to={`/animals/${u.slug}`}
                  className={`an-unit an-watch ${here ? "here" : ""}`}
                  aria-current={here ? "page" : undefined}
                  style={{ "--i": i }}
                  key={u.slug}
                >
                  <span className="an-unit-icon" aria-hidden="true">{u.icon}</span>
                  <strong>{u.title[lang]}</strong>
                  <span className="an-unit-animals">{u.animals.map((a) => a.t[lang]).join(", ")}</span>
                  <span className="an-unit-outputs">{u.outputs.map((o) => o.t[lang]).join(", ")}</span>
                  {here && <em>{animalsUi.current[lang]}</em>}
                </Link>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}
