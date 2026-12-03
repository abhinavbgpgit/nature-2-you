import { REVEAL } from "./reveal"

// KhetKitab: simple list with orange dots, in a light grey card.
export default function KhetBullets({ title, items }) {
  return (
    <div className={`bg-surface rounded-card p-4 md:p-5 my-5 ${REVEAL}`}>
      {title && <p className="font-bold text-primary-dark mb-2">{title}</p>}
      <ul className="space-y-2">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-3 text-base md:text-lg leading-relaxed text-ink">
            <span className="shrink-0 w-2.5 h-2.5 mt-2.5 rounded-full bg-accent" aria-hidden="true" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
