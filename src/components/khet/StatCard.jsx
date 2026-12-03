import { REVEAL } from "./reveal"

// KhetKitab: green card with one big number and a short label.
export default function StatCard({ value, label }) {
  return (
    <div className={`bg-leaf text-white rounded-card px-6 py-4 text-center shadow-card ${REVEAL}`}>
      <div className="text-3xl font-extrabold">{value}</div>
      <div className="text-sm opacity-90 leading-relaxed mt-1">{label}</div>
    </div>
  )
}
