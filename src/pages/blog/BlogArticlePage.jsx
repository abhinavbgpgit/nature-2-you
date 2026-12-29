import { useEffect, useRef } from "react"
import { Link, Navigate, useLocation, useParams } from "react-router-dom"
import { pick } from "../pageData"
import useScrollReveal from "../../hooks/useScrollReveal"
import { ARTICLES, findArticle } from "./blogData"
import ArticleMeta from "./ArticleMeta"
import KenchuaArticle from "./articles/KenchuaArticle"
import KeetnashakArticle from "./articles/keetnashak/KeetnashakArticle"
import AgriTourismArticle from "./articles/krishi-paryatan/AgriTourismArticle"
import SoilHealthArticle from "./articles/mitti-janch/SoilHealthArticle"
import KhetArticleLayout from "./KhetArticleLayout"

// Full text of each written article, by slug.
const BODIES = {
  "kenchua-khet-ka-mazdoor": KenchuaArticle,
  "rasayanik-keetnashak-aur-kisan": KeetnashakArticle,
  "krishi-paryatan-se-aay": AgriTourismArticle,
  "mitti-ka-health-checkup": SoilHealthArticle,
}

export default function BlogArticlePage({ language }) {
  const { slug } = useParams()
  const location = useLocation()
  const article = findArticle(slug)
  const hi = language === "hi"
  const rootRef = useRef(null)
  const barRef = useRef(null)

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0)
      return
    }

    const timer = window.setTimeout(() => {
      const id = decodeURIComponent(location.hash.slice(1))
      const section = document.getElementById(id)
      if (section) {
        const documentElement = document.documentElement
        const scrollBehavior = documentElement.style.scrollBehavior
        documentElement.style.scrollBehavior = "auto"

        if (window.innerWidth < 1220) {
          const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect?.().height
            || document.querySelector(".site-header")?.offsetHeight
            || 118
          const top = section.getBoundingClientRect().top + window.scrollY - headerHeight - 32
          window.scrollTo({ top: Math.max(top, 0), behavior: "auto" })
        } else {
          section.scrollIntoView({ block: "start", behavior: "auto" })
        }

        window.requestAnimationFrame(() => {
          documentElement.style.scrollBehavior = scrollBehavior
        })
      }
    }, 100)
    return () => window.clearTimeout(timer)
  }, [slug, location.hash])

  useScrollReveal(rootRef, {
    selector: ".ar-watch",
    animClass: "ar-anim",
    inClass: "ar-in",
    deps: [slug],
    // reading progress bar
    onScroll: (y, h) => {
      const bar = barRef.current
      const root = rootRef.current
      if (!bar || !root) return
      const total = root.offsetHeight - h
      bar.style.transform = `scaleX(${total > 0 ? Math.min(Math.max(y / total, 0), 1) : 0})`
    },
  })

  if (!article) return <Navigate to="/blog" replace />

  const Body = BODIES[article.slug]
  const title = pick(language, article.titleEn, article.titleHi)
  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3)

  // Articles written in the KhetKitab theme bring their own hero and chapters.
  if (article.theme === "khet" && Body) {
    return <KhetArticleLayout rootRef={rootRef} barRef={barRef} body={Body} related={related} language={language} />
  }

  return (
    <div ref={rootRef} className={`ar-page ${hi ? "bl-hi" : ""}`}>
      <div className="ar-progress" aria-hidden="true">
        <span ref={barRef} />
      </div>

      {/* Hero */}
      <header className="ar-hero">
        <div className="ar-hero-inner">
          <div className="ar-hero-copy">
            <nav className="ar-crumbs" aria-label={hi ? "आप यहाँ हैं" : "Breadcrumb"}>
              <Link to="/blog">← {hi ? "सभी लेख" : "All articles"}</Link>
            </nav>
            <span className="ar-chip">{pick(language, article.catEn, article.catHi)}</span>
            <h1>{title}</h1>
            <p className="ar-hero-lede">{hi ? article.hi : article.en}</p>
            <ArticleMeta article={article} hi={hi} />
          </div>
          <figure className="ar-hero-media">
            <img src={article.img} alt="" />
            {article.imgCredit && (
              <figcaption>
                {article.imgHref ? (
                  <a href={article.imgHref} target="_blank" rel="noreferrer">
                    {article.imgCredit}
                  </a>
                ) : (
                  article.imgCredit
                )}
              </figcaption>
            )}
          </figure>
        </div>
      </header>

      <div className="ar-main">
        {Body && !hi && (
          <p className="ar-lang-note">This article is currently available in Hindi only.</p>
        )}

        {Body ? (
          <Body language={language} />
        ) : (
          <div className="ar-soon ar-watch">
            <span aria-hidden="true">🌱</span>
            <h2>{hi ? "पूरा लेख जल्द आ रहा है" : "The full article is coming soon"}</h2>
            <p>
              {hi
                ? "हम इस विषय पर लेख तैयार कर रहे हैं। तब तक बाकी लेख पढ़िए।"
                : "We are still writing this one. Meanwhile, have a look at the other articles."}
            </p>
          </div>
        )}

        {/* More reading */}
        <section className="ar-more">
          <div className="ar-more-head ar-watch">
            <h2>{hi ? "और लेख पढ़ें" : "Keep reading"}</h2>
            <Link to="/blog" className="ar-back">
              ← {hi ? "सभी लेख" : "All articles"}
            </Link>
          </div>
          <div className="bl-grid">
            {related.map((a, i) => (
              <article className="bl-card ar-watch" key={a.slug} style={{ "--i": i }}>
                <div className="bl-card-media">
                  <img src={a.img} alt="" loading="lazy" />
                </div>
                <div className="bl-card-body">
                  <p className="bl-cat">{pick(language, a.catEn, a.catHi)}</p>
                  <h3>
                    <Link className="bl-stretch" to={`/blog/${a.slug}`}>
                      {pick(language, a.titleEn, a.titleHi)}
                    </Link>
                  </h3>
                  <div className="bl-foot">
                    <ArticleMeta article={a} hi={hi} />
                    <span className="bl-read" aria-hidden="true">
                      {hi ? "पढ़ें" : "Read"} <span>→</span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
