import { REVEAL } from "./reveal"

// KhetKitab: section heading with an orange number circle.
export default function SectionTitle({ id, n, children }) {
  return (
    <h2
      id={id}
      className={`flex items-start gap-3 text-xl md:text-2xl font-bold text-primary-dark mt-12 mb-4 leading-[1.45] md:leading-[1.45] scroll-mt-28 ${REVEAL}`}
    >
      <span className="shrink-0 w-8 h-8 mt-0.5 rounded-full bg-accent text-white grid place-items-center text-base">{n}</span>
      <span>{children}</span>
    </h2>
  )
}
