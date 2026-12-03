import { REVEAL } from "./reveal"

// KhetKitab: coloured note box. type = warning | tip | info | story.
const styles = {
  warning: { box: "bg-warn-bg border-warn-border", title: "text-danger", icon: "⚠" },
  tip: { box: "bg-tip-bg border-tip-border", title: "text-accent-dark", icon: "💡" },
  info: { box: "bg-info-bg border-info-border", title: "text-danger", icon: "!" },
  story: { box: "bg-story-bg border-l-4 border-primary", title: "text-primary-dark", icon: "" },
}

export default function Callout({ type = "tip", title, children }) {
  const s = styles[type]
  return (
    <div className={`border rounded-card p-4 my-5 ${s.box} ${REVEAL}`}>
      {title && (
        <p className={`font-bold mb-1 ${s.title}`}>
          {s.icon} {title}
        </p>
      )}
      <div className="text-ink leading-relaxed text-base md:text-lg">{children}</div>
    </div>
  )
}
