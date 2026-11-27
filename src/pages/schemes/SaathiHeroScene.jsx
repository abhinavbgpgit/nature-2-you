import { useEffect, useRef, useState } from "react"

// Hero animation for the Saathi page: a network "under construction".
// A blueprint grid appears, the Saathi phone is drawn line by line, then
// the village is wired to it — information flows out, points flow back.

const CENTER = { x: 200, y: 180 }

const NODES = [
  { x: 200, y: 52, icon: "🏡", label: { hi: "गाँव", en: "Village" }, above: true },
  { x: 334, y: 116, icon: "👨‍🌾", label: { hi: "किसान", en: "Farmers" } },
  { x: 334, y: 246, icon: "🌾", label: { hi: "खेत", en: "Fields" } },
  { x: 200, y: 306, icon: "🏛️", label: { hi: "पंचायत", en: "Panchayat" } },
  { x: 66, y: 246, icon: "🏫", label: { hi: "स्कूल", en: "School" } },
  { x: 66, y: 116, icon: "📱", label: { hi: "सोशल मीडिया", en: "Social media" } },
]

// Slightly curved wire from the phone to a node.
const wire = (n, i) => {
  const mx = (CENTER.x + n.x) / 2
  const my = (CENTER.y + n.y) / 2
  const bend = i % 2 ? 18 : -18
  const dx = n.y - CENTER.y
  const dy = CENTER.x - n.x
  const len = Math.hypot(dx, dy) || 1
  return `M${CENTER.x} ${CENTER.y} Q${mx + (dx / len) * bend} ${my + (dy / len) * bend} ${n.x} ${n.y}`
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  )
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!mq) return
    const on = () => setReduced(mq.matches)
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])
  return reduced
}

export default function SaathiHeroScene({ lang }) {
  const reduced = useReducedMotion()

  return (
    <div className="sh-scene" aria-hidden="true">
      <svg viewBox="0 0 400 360" role="presentation">
        <defs>
          <pattern id="sh-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1.1" fill="#1d5630" opacity="0.22" />
          </pattern>
          <linearGradient id="sh-wire" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff9933" />
            <stop offset="1" stopColor="#138808" />
          </linearGradient>
          <linearGradient id="sh-screen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f2fbf4" />
            <stop offset="1" stopColor="#dff2e4" />
          </linearGradient>
          {NODES.map((n, i) => (
            <path key={i} id={`sh-w${i}`} d={wire(n, i)} />
          ))}
        </defs>

        {/* 1. Blueprint */}
        <rect className="sh-grid" x="0" y="0" width="400" height="360" fill="url(#sh-grid)" />
        <g className="sh-marks" stroke="#1d5630" strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M14 34 V14 H34" />
          <path d="M366 14 H386 V34" />
          <path d="M386 326 V346 H366" />
          <path d="M34 346 H14 V326" />
        </g>
        <ellipse className="sh-orbit" cx="200" cy="180" rx="150" ry="128" pathLength="1" />

        {/* 2. Wires */}
        {NODES.map((n, i) => (
          <path
            key={i}
            className="sh-wire"
            d={wire(n, i)}
            pathLength="1"
            style={{ animationDelay: `${1.6 + i * 0.18}s` }}
          />
        ))}

        {/* 3. Signal rings */}
        <g className="sh-rings">
          {[0, 1, 2].map((r) => (
            <circle key={r} cx="200" cy="180" r="40" style={{ animationDelay: `${1.8 + r * 0.9}s` }} />
          ))}
        </g>

        {/* 4. Travelling info (out) and points (back) */}
        {!reduced &&
          NODES.map((n, i) => (
            <g key={i} className="sh-flow" style={{ animationDelay: `${3 + i * 0.2}s` }}>
              <circle r="4.5" fill="#ff9933" visibility="hidden">
                <set attributeName="visibility" to="visible" begin={`${3 + i * 0.35}s`} />
                <animateMotion dur="2.6s" begin={`${3 + i * 0.35}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
                  <mpath href={`#sh-w${i}`} />
                </animateMotion>
              </circle>
              <g visibility="hidden">
                <set attributeName="visibility" to="visible" begin={`${4.3 + i * 0.35}s`} />
                <circle r="7" fill="#f6c343" stroke="#c98a00" strokeWidth="1.5" />
                <text y="3.2" textAnchor="middle" fontSize="8" fontWeight="900" fill="#7a4d00">★</text>
                <animateMotion dur="2.6s" begin={`${4.3 + i * 0.35}s`} repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                  <mpath href={`#sh-w${i}`} />
                </animateMotion>
              </g>
            </g>
          ))}

        {/* 5. Village nodes */}
        {NODES.map((n, i) => (
          <g key={i} className="sh-node" style={{ animationDelay: `${2 + i * 0.18}s` }}>
            <circle className="sh-node-ring" cx={n.x} cy={n.y} r="27" pathLength="1" style={{ animationDelay: `${1.9 + i * 0.18}s` }} />
            <circle className="sh-node-fill" cx={n.x} cy={n.y} r="24" />
            <text x={n.x} y={n.y + 8} textAnchor="middle" fontSize="23">{n.icon}</text>
            <text className="sh-label" x={n.x} y={n.above ? n.y - 36 : n.y + 44} textAnchor="middle">
              {n.label[lang]}
            </text>
          </g>
        ))}

        {/* 6. The Saathi phone, drawn then filled */}
        <g className="sh-phone">
          <rect className="sh-phone-body" x="166" y="122" width="68" height="116" rx="13" pathLength="1" />
          <rect className="sh-phone-screen" x="172" y="134" width="56" height="90" rx="5" fill="url(#sh-screen)" />
          <g className="sh-flag">
            <rect x="172" y="134" width="56" height="7" fill="#ff9933" />
            <rect x="172" y="141" width="56" height="6" fill="#ffffff" />
            <rect x="172" y="147" width="56" height="7" fill="#138808" />
          </g>
          <text className="sh-phone-icon" x="200" y="186" textAnchor="middle" fontSize="24">🤝</text>
          <text className="sh-phone-name" x="200" y="210" textAnchor="middle">Saathi</text>
          <rect className="sh-phone-dot" x="192" y="228" width="16" height="4" rx="2" />
        </g>

        {/* 7. Points popping out of the phone */}
        {!reduced && (
          <g className="sh-plus">
            {["+200 ★", "+400 ★", "+800 ★"].map((t, i) => (
              <text key={t} x={i === 1 ? 252 : 148} y="128" textAnchor="middle" style={{ animationDelay: `${4.6 + i * 1.3}s` }}>
                {t}
              </text>
            ))}
          </g>
        )}
      </svg>
    </div>
  )
}

// Counts the numbers inside a string like "₹2,000–4,000" up from zero.
// Counting starts only once the number is actually on screen.
export function CountUp({ text, delay = 0, duration = 1500 }) {
  const reduced = useReducedMotion()
  const [p, setP] = useState(reduced ? 1 : 0)
  const [seen, setSeen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    if (!("IntersectionObserver" in window)) {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { rootMargin: "0px 0px -4% 0px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [seen])

  useEffect(() => {
    if (reduced) {
      setP(1)
      return
    }
    setP(0)
    if (!seen) return
    let timer
    const t = setTimeout(() => {
      const start = Date.now()
      timer = setInterval(() => {
        const k = Math.min((Date.now() - start) / duration, 1)
        setP(1 - Math.pow(1 - k, 3))
        if (k >= 1) clearInterval(timer)
      }, 30)
    }, delay)
    return () => {
      clearTimeout(t)
      clearInterval(timer)
    }
  }, [text, delay, duration, reduced, seen])

  const shown = text.replace(/\d[\d,]*/g, (m) =>
    Math.round(Number(m.replace(/,/g, "")) * p).toLocaleString("en-IN"),
  )
  // While counting, screen readers get the final value from a hidden copy.
  // Once done, a single plain text node is left (so copy-paste is clean).
  if (p >= 1) return <span ref={ref}>{text}</span>
  return (
    <span ref={ref}>
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{text}</span>
    </span>
  )
}
