// विषय चुनने के बटन: "सभी" + हर विषय, साथ में उस विषय के लेखों की गिनती।
// topics = [{ key, label, count }]
export default function TopicFilter({ label, topics, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
      {topics.map((tp) => {
        const on = tp.key === active
        return (
          <button
            key={tp.key}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(tp.key)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-semibold transition-colors ${
              on ? "bg-primary text-white shadow-card" : "bg-surface text-ink hover:bg-story-bg hover:text-primary-dark"
            }`}
          >
            {tp.label}
            <span
              className={`grid place-items-center min-w-[1.5rem] h-6 px-1.5 rounded-full text-xs font-bold ${
                on ? "bg-paper text-primary-dark" : "bg-paper text-muted"
              }`}
            >
              {tp.count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
