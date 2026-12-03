import { REVEAL } from "./reveal"

// KhetKitab: "इस अध्याय का काम" checklist at the end of a chapter.
export default function TaskBox({ title = "इस अध्याय का काम", items }) {
  return (
    <div className={`bg-leaf-dark text-white rounded-card p-5 my-8 ${REVEAL}`}>
      <p className="font-bold mb-3">📋 {title}</p>
      <ul className="grid sm:grid-cols-2 gap-2">
        {items.map((t) => (
          <li key={t}>
            <label className="flex items-start gap-2 cursor-pointer leading-relaxed">
              <input type="checkbox" className="mt-1.5 w-4 h-4 shrink-0 accent-white" />
              <span>{t}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}
