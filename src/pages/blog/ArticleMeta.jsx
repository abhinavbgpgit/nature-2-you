// "12 मिनट पढ़ें" with a clock icon. Used on the old-style article pages
// (styled by .bl-meta in index.css).
export default function ArticleMeta({ article, hi }) {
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
