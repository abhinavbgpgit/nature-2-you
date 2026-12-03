import { REVEAL } from "./reveal"

// KhetKitab: body text. Pass one or more <p>; use <b> for important words.
export default function KhetText({ children }) {
  return (
    <div className={`text-base md:text-lg leading-relaxed text-ink space-y-4 my-4 [&_b]:font-bold ${REVEAL}`}>
      {children}
    </div>
  )
}
