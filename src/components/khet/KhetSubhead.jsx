import { REVEAL } from "./reveal"

// KhetKitab: small heading inside a section.
export default function KhetSubhead({ children }) {
  return <h3 className={`text-lg md:text-xl font-bold text-ink mt-8 mb-3 ${REVEAL}`}>{children}</h3>
}
