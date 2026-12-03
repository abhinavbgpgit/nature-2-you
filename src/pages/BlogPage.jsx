import { useEffect, useMemo, useRef, useState } from "react"
import useScrollReveal from "../hooks/useScrollReveal"
import { ARTICLES } from "./blog/blogData"
import { BLOG_COPY } from "./blog/list/copy"
import BlogHero from "./blog/list/parts/BlogHero"
import TopicFilter from "./blog/list/parts/TopicFilter"
import FeaturedCard from "./blog/list/parts/FeaturedCard"
import ArticleCard from "./blog/list/parts/ArticleCard"

// ब्लॉग पेज (/blog), KhetKitab theme में।
//
// कौन-सा हिस्सा कहाँ है:
//   blog/list/copy.js                  पेज पर लिखे सारे शब्द (हिंदी + अंग्रेज़ी)
//   blog/list/parts/BlogHero.jsx       सबसे ऊपर: पट्टी, चिप्स, शीर्षक, ✓ वाली बातें
//   blog/list/parts/BookIllustration   हीरो की किताब-पौधे वाली तस्वीर
//   blog/list/parts/TopicFilter.jsx    विषय चुनने के बटन
//   blog/list/parts/FeaturedCard.jsx   सबसे बड़ा "विशेष लेख" कार्ड
//   blog/list/parts/ArticleCard.jsx    बाक़ी लेखों के कार्ड
//   blog/list/parts/ClockMeta.jsx      कार्ड पर घड़ी वाला "12 मिनट"
//   blog/blogData.js                   लेखों की सूची (नाम, फ़ोटो, परिचय …)
export default function BlogPage({ language }) {
  const hi = language === "hi"
  const t = BLOG_COPY[hi ? "hi" : "en"]
  const [filter, setFilter] = useState("all")
  const rootRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useScrollReveal(rootRef, { selector: ".ar-watch", animClass: "ar-anim", inClass: "ar-in", deps: [filter] })

  const topics = useMemo(() => {
    const cats = [...new Set(ARTICLES.map((a) => a.catEn))]
    return [
      { key: "all", label: t.all, count: ARTICLES.length },
      ...cats.map((c) => {
        const a = ARTICLES.find((x) => x.catEn === c)
        return { key: c, label: hi ? a.catHi : a.catEn, count: ARTICLES.filter((x) => x.catEn === c).length }
      }),
    ]
  }, [hi, t.all])

  const shown = filter === "all" ? ARTICLES : ARTICLES.filter((a) => a.catEn === filter)
  const [featured, ...rest] = shown

  return (
    <div ref={rootRef} className="bg-paper text-ink pt-[118px] min-[1220px]:pt-[74px] pb-20">
      <BlogHero t={t} articleCount={ARTICLES.length} topicCount={topics.length - 1} />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-14">
        <div className="ar-watch">
          <div className="h-2 w-24 bg-khet-stripe rounded-full mb-4" />
          <p className="text-accent font-semibold text-sm">{t.listLabel}</p>
          <h2 className="mt-1 text-[1.6rem] md:text-[2.1rem] font-extrabold text-primary-dark leading-[1.4]">{t.listTitle}</h2>
          <div className="mt-5">
            <TopicFilter label={t.filterLabel} topics={topics} active={filter} onChange={setFilter} />
          </div>
        </div>

        {/* key: re-run the reveal when the topic changes */}
        <div key={filter} className="mt-8 space-y-8">
          {featured ? (
            <FeaturedCard article={featured} t={t} hi={hi} showBadge={filter === "all"} />
          ) : (
            <p className="text-muted">{t.empty}</p>
          )}

          {rest.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((a, i) => (
                <ArticleCard key={a.slug} article={a} number={i + 2} index={i} t={t} hi={hi} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
