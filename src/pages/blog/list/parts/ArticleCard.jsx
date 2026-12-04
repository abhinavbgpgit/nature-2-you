import { Link } from "react-router-dom"
import ClockMeta from "./ClockMeta"
import DateMeta from "./DateMeta"

// एक लेख का कार्ड: ऊपर रंगीन पट्टी (hover पर भरती है), फ़ोटो पर नंबर और
// विषय, तारीख़, शीर्षक, तीन लाइन का परिचय, नीचे समय और "पढ़ें →" (या "जल्द आ रहा है")।
// पूरा कार्ड क्लिक होता है। `index` से कार्ड एक-एक करके दिखते हैं।
export default function ArticleCard({ article, number, index, t, hi }) {
  const title = hi ? article.titleHi : article.titleEn
  const cat = hi ? article.catHi : article.catEn

  return (
    <article
      className="group relative flex flex-col bg-paper rounded-card border border-line overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-card ar-watch"
      style={{ animationDelay: `${(index % 3) * 110}ms` }}
    >
      {/* colour stripe over the top of the photo, fills in on hover */}
      <div className="absolute top-0 inset-x-0 z-10 h-1.5 bg-khet-stripe origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

      <div className="relative overflow-hidden aspect-[16/10]">
        <img
          src={article.img}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 grid place-items-center w-9 h-9 rounded-full bg-accent text-white font-bold shadow-card">
          {String(number).padStart(2, "0")}
        </span>
        <span className="absolute bottom-3 left-3 bg-paper text-primary-dark text-xs font-bold px-3 py-1 rounded-full shadow-card">
          {cat}
        </span>
      </div>

      <div className="flex flex-col flex-1 p-5">
        <DateMeta date={article.date} hi={hi} />
        <h3 className="mt-1.5 text-[1.15rem] font-bold text-ink leading-[1.5] group-hover:text-primary transition-colors">
          {/* the link covers the whole card */}
          <Link to={`/blog/${article.slug}`} className="after:absolute after:inset-0">
            {title}
          </Link>
        </h3>
        <p className="mt-2 text-muted leading-relaxed line-clamp-3">{hi ? article.hi : article.en}</p>

        <div className="mt-auto pt-4 border-t border-line flex items-center justify-between gap-3 translate-y-0">
          <ClockMeta text={t.mins(article.mins)} />
          {article.hasBody ? (
            <span className="text-primary font-bold" aria-hidden="true">
              {t.read} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </span>
          ) : (
            <span className="bg-tip-bg text-accent-dark text-xs font-bold px-2.5 py-1 rounded-full">{t.soon}</span>
          )}
        </div>
      </div>
    </article>
  )
}
