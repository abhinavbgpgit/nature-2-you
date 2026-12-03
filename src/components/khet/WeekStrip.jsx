import { REVEAL } from "./reveal"

// KhetKitab: one row of a time line (हफ़्ता / साल / चरण) with an orange tag.
export default function WeekStrip({ tag, title, children }) {
  return (
    <div className={`bg-tip-bg rounded-card px-4 py-3 my-3 ${REVEAL}`}>
      <span className="bg-accent text-white text-xs font-bold px-2 py-0.5 rounded mr-2 whitespace-nowrap">{tag}</span>
      <span className="font-semibold text-accent-dark">{title}</span>
      {children && <p className="mt-1 text-ink leading-relaxed">{children}</p>}
    </div>
  )
}
