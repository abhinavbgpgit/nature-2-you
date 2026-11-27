import { useEffect, useMemo, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { pick } from "./pageData"
import useScrollReveal from "../hooks/useScrollReveal"
import { ARTICLES } from "./blog/blogData"

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?auto=format&fit=crop&w=2200&q=80"

export function ArticleMeta({ article, hi }) {
  return (
    <span className="bl-meta">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
      {hi ? `${article.mins} मिनट पढ़ें` : `${article.mins} min read`}
    </span>
  )
}

export default function BlogPage({ language }) {
  const hi = language === "hi"
  const [filter, setFilter] = useState("all")
  const rootRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const categories = useMemo(() => [...new Set(ARTICLES.map((a) => a.catEn))], [])
  const shown = filter === "all" ? ARTICLES : ARTICLES.filter((a) => a.catEn === filter)
  const [featured, ...rest] = shown

  useScrollReveal(rootRef, {
    selector: ".bl-watch",
    animClass: "bl-anim",
    inClass: "bl-in",
    deps: [filter],
  })

  const title = hi ? "खेती का ज्ञान, सरल भाषा में।" : "Farming knowledge in plain language."
  const readLabel = hi ? "पूरा लेख पढ़ें" : "Read article"

  return (
    <div ref={rootRef} className={hi ? "bl-page bl-hi" : "bl-page"}>
      {/* Hero */}
      <section className="bl-hero" style={{ "--hero-image": `url("${HERO_IMAGE}")` }}>
        <div className="bl-hero-bg" aria-hidden="true" />
        <div className="bl-hero-shade" aria-hidden="true" />
        <div className="bl-leaves" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <svg key={i} viewBox="0 0 24 24" style={{ "--i": i }}>
              <path d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16Z" />
              <path d="M4 20 14 10" />
            </svg>
          ))}
        </div>
        <div className="bl-hero-copy">
          <p className="bl-eyebrow">
            <span />
            {hi ? "ज्ञान केंद्र" : "Knowledge hub"}
          </p>
          <h1 aria-label={title}>
            {title.split(" ").map((word, i) => (
              <span className="bl-word" key={i} style={{ "--i": i }} aria-hidden="true">
                {word}{" "}
              </span>
            ))}
          </h1>
          <p className="bl-hero-text">
            {hi
              ? "विज्ञान, खेती टिप्स, पर्यावरण और स्वस्थ भोजन पर उपयोगी लेख।"
              : "Useful reading on science, farming tips, environment, and healthy food."}
          </p>
          <div className="bl-hero-stats">
            <span style={{ "--i": 0 }}>
              <strong>{ARTICLES.length}</strong> {hi ? "लेख" : "articles"}
            </span>
            <span style={{ "--i": 1 }}>
              <strong>{categories.length}</strong> {hi ? "विषय" : "topics"}
            </span>
            <span style={{ "--i": 2 }}>
              <strong>{hi ? "सरल" : "Plain"}</strong> {hi ? "भाषा" : "language"}
            </span>
          </div>
        </div>
        <span className="bl-scroll" aria-hidden="true" />
      </section>

      <section className="section bg-white bl-list">
        {/* Heading + filters */}
        <div className="bl-head bl-watch">
          <p className="eyebrow">{hi ? "नए लेख" : "Latest reading"}</p>
          <h2 className="section-title">
            {hi ? "खेत और जीवन के लिए विचार।" : "Ideas for the farm and everyday life."}
          </h2>
          <div className="bl-filters" role="group" aria-label={hi ? "विषय चुनें" : "Choose a topic"}>
            {["all", ...categories].map((cat, i) => {
              const a = ARTICLES.find((x) => x.catEn === cat)
              return (
                <button
                  key={cat}
                  type="button"
                  style={{ "--i": i }}
                  className={filter === cat ? "is-active" : ""}
                  aria-pressed={filter === cat}
                  onClick={() => setFilter(cat)}
                >
                  {cat === "all" ? (hi ? "सभी" : "All") : pick(language, a.catEn, a.catHi)}
                </button>
              )
            })}
          </div>
        </div>

        <div key={filter}>
          {/* Featured article */}
          {featured && (
            <article className="bl-featured bl-watch">
              <div className="bl-featured-media">
                <img src={featured.img} alt="" loading="lazy" />
                <span className="hm-sheen" />
                <span className="bl-badge">{hi ? "विशेष लेख" : "Featured"}</span>
              </div>
              <div className="bl-featured-body">
                <p className="bl-cat">{pick(language, featured.catEn, featured.catHi)}</p>
                <h3>
                  <Link className="bl-stretch" to={`/blog/${featured.slug}`}>
                    {pick(language, featured.titleEn, featured.titleHi)}
                  </Link>
                </h3>
                <p className="bl-excerpt">{hi ? featured.hi : featured.en}</p>
                <div className="bl-foot">
                  <ArticleMeta article={featured} hi={hi} />
                  <span className="bl-read" aria-hidden="true">
                    {readLabel} <span>→</span>
                  </span>
                </div>
              </div>
            </article>
          )}

          {/* Article grid */}
          <div className="bl-grid">
            {rest.map((article, i) => (
              <article className="bl-card bl-watch" key={article.slug} style={{ "--i": i % 3 }}>
                <div className="bl-card-media">
                  <img src={article.img} alt="" loading="lazy" />
                  <span className="hm-sheen" />
                  <span className="bl-num">{String(i + (featured ? 2 : 1)).padStart(2, "0")}</span>
                </div>
                <div className="bl-card-body">
                  <p className="bl-cat">{pick(language, article.catEn, article.catHi)}</p>
                  <h3>
                    <Link className="bl-stretch" to={`/blog/${article.slug}`}>
                      {pick(language, article.titleEn, article.titleHi)}
                    </Link>
                  </h3>
                  <p className="bl-excerpt">{hi ? article.hi : article.en}</p>
                  <div className="bl-foot">
                    <ArticleMeta article={article} hi={hi} />
                    <span className="bl-read" aria-hidden="true">
                      {readLabel} <span>→</span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
