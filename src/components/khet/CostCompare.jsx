import { REVEAL } from "./reveal"

// KhetKitab: before / after money bars. rows = [{ label, before, after }] in rupees.
const rs = (n) => `₹${n.toLocaleString("en-IN")}`

export default function CostCompare({ rows, beforeLabel, afterLabel, totalLabel }) {
  const max = Math.max(...rows.map((r) => Math.max(r.before, r.after)), 1)
  const total = rows.reduce((t, r) => ({ before: t.before + r.before, after: t.after + r.after }), { before: 0, after: 0 })
  const bar = (value, cls) => (
    <span className={`block rounded-full px-3 py-0.5 text-sm font-bold whitespace-nowrap min-w-[80px] ${cls}`} style={{ width: `${(value / max) * 100}%` }}>
      {rs(value)}
    </span>
  )

  return (
    <div className={`rounded-card border border-line p-4 md:p-5 my-5 ${REVEAL}`}>
      <p className="flex flex-wrap gap-4 text-sm font-semibold text-muted mb-3">
        <span className="flex items-center gap-2"><i className="w-3 h-3 rounded-full bg-leaf" /> {beforeLabel}</span>
        <span className="flex items-center gap-2"><i className="w-3 h-3 rounded-full bg-danger" /> {afterLabel}</span>
      </p>
      {rows.map((r) => (
        <div key={r.label} className="grid sm:grid-cols-[160px_1fr] gap-2 items-center py-3 border-t border-line first-of-type:border-t-0">
          <b className="text-ink">{r.label}</b>
          <div className="space-y-1.5">
            {bar(r.before, "bg-leaf/15 text-leaf-dark")}
            {bar(r.after, "bg-danger/15 text-danger")}
          </div>
        </div>
      ))}
      <p className="mt-2 pt-3 border-t-2 border-line text-lg font-bold text-ink">
        {totalLabel}: <s className="text-muted font-semibold">{rs(total.before)}</s> → <span className="text-danger">{rs(total.after)}</span>
      </p>
    </div>
  )
}
