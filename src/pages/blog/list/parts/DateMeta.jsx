// कैलेंडर वाली तारीख़ ("28 नवंबर 2026") — कार्ड पर। तारीख़ blogData.js के `date` से आती है।
export default function DateMeta({ date, hi }) {
  if (!date) return null
  const text = new Date(`${date}T00:00:00`).toLocaleDateString(hi ? "hi-IN" : "en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })

  return (
    <time dateTime={date} className="inline-flex items-center gap-1.5 text-muted text-sm font-medium">
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <rect x="3.5" y="5" width="17" height="15" rx="2" />
        <path d="M3.5 10h17M8 3v4M16 3v4" />
      </svg>
      {text}
    </time>
  )
}
