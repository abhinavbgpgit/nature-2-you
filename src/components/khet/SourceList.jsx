import { REVEAL } from "./reveal"

// KhetKitab: numbered list of sources with links. items = [{ label, href }].
export default function SourceList({ title = "स्रोत और आगे पढ़ने के लिए", items }) {
  return (
    <section className={`mt-12 pt-6 border-t border-line ${REVEAL}`}>
      <h2 className="text-xl font-bold text-primary-dark mb-3">{title}</h2>
      <ol className="list-decimal pl-6 space-y-2 marker:text-accent marker:font-bold">
        {items.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noreferrer" className="text-primary hover:text-primary-dark underline-offset-2 hover:underline leading-relaxed">
              {s.label}
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}
