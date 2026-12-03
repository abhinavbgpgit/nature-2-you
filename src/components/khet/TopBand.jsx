// KhetKitab: teal band at the top of a page. Orange pill on the left, short text on the right.
export default function TopBand({ left, right }) {
  return (
    <div className="bg-khet-band text-white px-4 sm:px-6 py-3 flex flex-wrap gap-2 items-center justify-between rounded-b-card">
      <span className="bg-accent text-white text-sm font-semibold px-4 py-1 rounded-full">{left}</span>
      <span className="text-sm font-medium opacity-95">{right}</span>
    </div>
  )
}
