import { REVEAL } from "./reveal"

// KhetKitab: "इस लेख में" contents card. chapters = [{ id, label, title, sections: [{ id, n, title }] }].
export default function KhetToc({ title = "इस लेख में", chapters }) {
  return (
    <nav aria-label={title} className={`bg-surface rounded-card p-5 my-8 ${REVEAL}`}>
      <p className="font-bold text-primary-dark text-lg mb-4">📖 {title}</p>
      <div className="grid sm:grid-cols-2 gap-5">
        {chapters.map((c) => (
          <div key={c.id}>
            <a href={`#${c.id}`} className="block text-accent text-sm font-semibold hover:underline">
              {c.label}
            </a>
            <a href={`#${c.id}`} className="block font-bold text-ink hover:text-primary leading-snug">
              {c.title}
            </a>
            <ul className="mt-2 space-y-1">
              {c.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex gap-2 text-muted hover:text-primary leading-relaxed">
                    <span className="font-semibold text-accent-dark">{s.n}.</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  )
}
