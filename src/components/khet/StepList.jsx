import { REVEAL } from "./reveal"

// KhetKitab: numbered steps (1, 2, 3 …), each with a short title and a full sentence.
export default function StepList({ items }) {
  return (
    <ol className="my-5 space-y-3">
      {items.map((s, i) => (
        <li key={s.title} className={`flex gap-4 bg-surface rounded-card p-4 ${REVEAL}`}>
          <span className="shrink-0 w-9 h-9 rounded-full bg-primary text-white font-bold grid place-items-center">{i + 1}</span>
          <div>
            <p className="font-bold text-ink text-base md:text-lg">{s.title}</p>
            <p className="text-ink leading-relaxed mt-1">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
