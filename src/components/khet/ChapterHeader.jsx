import { REVEAL } from "./reveal"

// KhetKitab: start of a chapter (भाग). Colour stripe, orange labels, big teal title.
export default function ChapterHeader({ id, label, number, title, subtitle }) {
  return (
    <header id={id} className={`mb-8 scroll-mt-28 ${REVEAL}`}>
      <div className="h-3 bg-khet-stripe rounded-full mb-6" />
      <p className="text-accent text-sm font-semibold">{label}</p>
      <p className="text-accent text-sm font-semibold">अध्याय {number}</p>
      <h1 className="text-3xl md:text-4xl font-extrabold text-primary-dark mt-1 leading-[1.4] md:leading-[1.4]">{title}</h1>
      {subtitle && <p className="text-muted mt-2 text-base md:text-lg leading-relaxed">{subtitle}</p>}
    </header>
  )
}
