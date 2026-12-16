// KhetKitab: compact cover hero inside a light green panel.
// Two-colour title (teal line, orange line), a short subtitle, a row of small
// chips (first one can be red, e.g. "4 भाग"), extra content (FeaturePills)
// and a flat illustration on the right. Kept small on purpose: the title
// should not take more than 2-3 lines on a laptop screen.
//
// chips = [{ text, tone: "danger" | "plain" }]
export default function KhetHero({ titleTop, titleBottom, titleBottomClassName = "", titleSingleLine = false, subtitle, chips = [], chipClassName = "", panelClassName = "", backgroundImage, art, children }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6">
      <div
        className={`bg-story-bg rounded-card p-5 sm:p-8 lg:p-10 grid lg:grid-cols-[1.25fr_1fr] gap-8 items-center ${panelClassName}`}
        style={backgroundImage ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
      >
        <div className="ar-hero-copy min-w-0">
          {chips.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {chips.map((c) => (
                <span
                  key={c.text}
                  className={`text-sm font-semibold px-3 py-1 rounded-full ${chipClassName} ${
                    c.tone === "danger" ? "bg-danger text-white" : "bg-paper text-primary-dark border border-line"
                  }`}
                >
                  {c.text}
                </span>
              ))}
            </div>
          )}

          {/* Sizes are written as [..rem] on purpose: Tailwind's sm:text-4xl also sets
              line-height 40px and would squeeze the two Hindi lines together. */}
          <h1 className={`text-[1.75rem] sm:text-[2.25rem] lg:text-[2.6rem] font-extrabold leading-[1.5] ${titleSingleLine ? "sm:whitespace-nowrap" : ""}`}>
            <span className={`${titleSingleLine ? "inline text-[#07584f]" : "block text-primary"}`}>{titleTop}</span>
            {titleBottom && <span className={`${titleSingleLine ? "inline text-[#b85b12]" : "block mt-1 text-accent"} ${titleBottomClassName}`}>{titleSingleLine ? ` ${titleBottom}` : titleBottom}</span>}
          </h1>
          {subtitle && <p className="mt-3 text-base md:text-lg text-ink leading-relaxed">{subtitle}</p>}
          {children}
        </div>
        {art && <div className="ar-hero-media w-full max-w-[460px] mx-auto">{art}</div>}
      </div>
    </section>
  )
}
