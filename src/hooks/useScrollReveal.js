import { useEffect } from "react"

// Scroll-triggered reveal. Inside `rootRef`, every element matching
// `selector` gets `inClass` the first time its top passes 85% of the screen
// height; the root gets `animClass` so CSS can keep animations paused until
// then. Does nothing for reduced-motion users (content simply shows).
//
// Positions come from offsetTop instead of getBoundingClientRect /
// IntersectionObserver: an element still waiting is transformed by its
// first keyframe (pushed down, scaled), which would misreport where it is.
//
// `onScroll(scrollY, viewportHeight)` is optional and runs on every scroll
// frame (used for parallax).
export default function useScrollReveal(rootRef, { selector, animClass, inClass, onScroll, deps = [] }) {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    root.classList.add(animClass)

    const pending = [...root.querySelectorAll(selector)]
    const pageTop = (el) => {
      let y = 0
      for (let n = el; n; n = n.offsetParent) y += n.offsetTop
      return y
    }

    let frame = 0
    const check = () => {
      frame = 0
      const y = window.scrollY
      const h = window.innerHeight
      const line = y + h * 0.85
      for (let i = pending.length - 1; i >= 0; i--) {
        const el = pending[i]
        const top = pageTop(el)
        // anything above the line (also blocks skipped by a fast scroll)
        if (top < line) {
          el.classList.add(inClass)
          pending.splice(i, 1)
        }
      }
      onScroll?.(y, h)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }

    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    check()
    return () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      cancelAnimationFrame(frame)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
