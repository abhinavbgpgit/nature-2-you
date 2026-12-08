import { KhetButton } from "../../components/khet"
import { BLOG_COPY } from "./list/copy"
import ArticleCard from "./list/parts/ArticleCard"

// Page frame for blog articles written in the KhetKitab theme
// (blogData: theme: "khet"). The article itself (hero, chapters …) comes
// from `Body`; this frame adds the reading-progress stripe and related blogs.
export default function KhetArticleLayout({ rootRef, barRef, body, related, language }) {
  const Body = body
  const hi = language === "hi"

  return (
    <div ref={rootRef} className="bg-paper text-ink pt-[118px] min-[1220px]:pt-[74px]">
      {/* reading progress */}
      <div className="fixed left-0 right-0 z-40 h-1 bg-line top-[118px] min-[1220px]:top-[74px]" aria-hidden="true">
        <span ref={barRef} className="block h-full bg-khet-stripe origin-left scale-x-0" />
      </div>

      {!hi && (
        <p className="max-w-3xl mx-auto mt-4 px-4 text-muted text-sm">This article is currently available in Hindi only.</p>
      )}

      <Body language={language} />

      <RelatedArticles related={related} hi={hi} />
    </div>
  )
}

function RelatedArticles({ related, hi }) {
  return (
    <section className="bg-surface mt-16 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 ar-watch">
          <h2 className="text-2xl md:text-3xl font-extrabold text-primary-dark">{hi ? "और ब्लॉग पढ़ें" : "Keep reading"}</h2>
          <KhetButton variant="outline" to="/blog">
            ← {hi ? "सभी ब्लॉग" : "All articles"}
          </KhetButton>
        </div>
        {/* same cards as the /blog page */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((a, i) => (
            <ArticleCard key={a.slug} article={a} number={i + 1} index={i} t={BLOG_COPY[hi ? "hi" : "en"]} hi={hi} />
          ))}
        </div>
      </div>
    </section>
  )
}
