import { REVEAL } from "./reveal"

// KhetKitab: a wrong belief (red ✕) and the truth (green ✓).
export default function MythFact({ myth, fact, mythLabel = "ग़लत धारणा", factLabel = "सच्चाई" }) {
  return (
    <div className={`rounded-card border border-line overflow-hidden my-5 ${REVEAL}`}>
      <div className="bg-warn-bg p-4">
        <span className="inline-block bg-danger text-white text-xs font-bold px-2 py-0.5 rounded-full mb-2">✕ {mythLabel}</span>
        <p className="text-ink font-semibold leading-relaxed text-base md:text-lg">{myth}</p>
      </div>
      <div className="bg-story-bg p-4">
        <span className="inline-block bg-leaf text-white text-xs font-bold px-2 py-0.5 rounded-full mb-2">✓ {factLabel}</span>
        <p className="text-ink leading-relaxed text-base md:text-lg">{fact}</p>
      </div>
    </div>
  )
}
