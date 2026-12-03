// घड़ी वाला "12 मिनट" — कार्ड के नीचे।
export default function ClockMeta({ text }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-muted text-sm font-medium">
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
      {text}
    </span>
  )
}
