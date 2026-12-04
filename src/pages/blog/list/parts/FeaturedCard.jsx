import { Link } from "react-router-dom"
import ClockMeta from "./ClockMeta"
import DateMeta from "./DateMeta"

// बड़ा कार्ड (सूची का पहला लेख)। बाईं ओर फ़ोटो, दाईं ओर विषय, शीर्षक, परिचय,
// तारीख़, समय और नारंगी "पूरा लेख पढ़ें" बटन (लेख अभी लिखा नहीं गया तो "जल्द आ रहा है")।
// `showBadge`: "★ विशेष लेख" सिर्फ़ "सभी" वाली सूची में। पूरा कार्ड क्लिक होता है।
export default function FeaturedCard({ article, t, hi, showBadge }) {
  const title = hi ? article.titleHi : article.titleEn
  const cat = hi ? article.catHi : article.catEn

  return (
    <article className="group relative grid md:grid-cols-[1.1fr_1fr] bg-story-bg rounded-card overflow-hidden border border-line hover:border-primary hover:shadow-card transition-colors ar-watch">
      <div className="relative overflow-hidden aspect-[16/10] md:aspect-auto md:min-h-[340px]">
        <img
          src={article.img}
          alt=""
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {showBadge && (
          <span className="absolute top-4 left-4 bg-danger text-white text-sm font-bold px-3 py-1 rounded-full shadow-card">
            ★ {t.featured}
          </span>
        )}
      </div>

      <div className="p-6 md:p-8 flex flex-col">
        <div className="h-2 w-20 bg-khet-stripe rounded-full mb-4" />
        <p className="text-accent font-semibold text-sm">{cat}</p>
        <h3 className="mt-2 text-[1.5rem] md:text-[1.9rem] font-extrabold text-primary-dark leading-[1.45]">
          {/* the link covers the whole card */}
          <Link to={`/blog/${article.slug}`} className="after:absolute after:inset-0 group-hover:text-primary">
            {title}
          </Link>
        </h3>
        <p className="mt-3 text-ink text-base leading-relaxed">{hi ? article.hi : article.en}</p>

        <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-3">
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <DateMeta date={article.date} hi={hi} />
            <ClockMeta text={t.mins(article.mins)} />
          </span>
          {article.hasBody ? (
            <span className="inline-flex items-center gap-2 bg-accent group-hover:bg-accent-dark text-white font-bold px-5 py-2.5 rounded-full shadow-card transition-colors" aria-hidden="true">
              {t.readFull} <span className="transition-transform group-hover:translate-x-1">→</span>
            </span>
          ) : (
            <span className="bg-tip-bg text-accent-dark text-sm font-bold px-4 py-2 rounded-full">{t.soon}</span>
          )}
        </div>
      </div>
    </article>
  )
}
