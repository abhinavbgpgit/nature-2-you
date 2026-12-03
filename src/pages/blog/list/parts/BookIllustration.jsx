// HERO की तस्वीर: खुली किताब से उगता पौधा (ज्ञान से खेती)। Flat style,
// सिर्फ़ theme के रंग। पौधा धीरे-धीरे हिलता है (animate-khet-sway)।
export default function BookIllustration() {
  return (
    <svg viewBox="0 0 480 360" role="img" aria-label="चित्र: खुली किताब से उगता हुआ पौधा" className="block w-full h-auto rounded-card shadow-card">
      <rect width="480" height="360" className="fill-paper" />
      <circle cx="400" cy="70" r="32" className="fill-tip-border" />
      <rect y="300" width="480" height="60" className="fill-story-bg" />

      {/* book cover */}
      <path d="M60 170 C130 150 200 154 240 176 C280 154 350 150 420 170 L420 312 C350 294 280 296 240 318 C200 296 130 294 60 312 Z" className="fill-primary-dark" />
      {/* pages */}
      <path d="M72 168 C135 150 200 154 236 174 L236 304 C200 286 135 284 72 300 Z" className="fill-paper" />
      <path d="M408 168 C345 150 280 154 244 174 L244 304 C280 286 345 284 408 300 Z" className="fill-surface" />
      {/* text lines */}
      <g className="fill-line">
        {[190, 212, 234, 256].map((y) => (
          <rect key={`l${y}`} x="96" y={y} width="112" height="7" rx="3.5" />
        ))}
        {[190, 212, 234].map((y) => (
          <rect key={`r${y}`} x="272" y={y} width="112" height="7" rx="3.5" />
        ))}
      </g>
      <rect x="272" y="256" width="70" height="7" rx="3.5" className="fill-accent" />

      {/* sprout growing out of the book, gently swaying */}
      <g className="animate-khet-sway motion-reduce:animate-none origin-bottom [transform-box:fill-box]">
        <path d="M240 176 C240 140 236 110 240 70" className="stroke-leaf-dark" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M240 124 C210 104 180 106 164 122 C188 138 218 138 240 124Z" className="fill-leaf" />
        <path d="M240 100 C270 78 300 82 316 98 C292 114 262 114 240 100Z" className="fill-leaf" />
        <path d="M240 74 C226 54 230 36 240 26 C250 36 254 54 240 74Z" className="fill-leaf-dark" />
        <circle cx="300" cy="140" r="12" className="fill-accent" />
        <path d="M240 150 C262 150 282 144 294 138" className="stroke-leaf-dark" strokeWidth="4" fill="none" />
      </g>

      {/* small floating leaves */}
      <g className="fill-primary-light">
        {[
          [110, 110, 0],
          [370, 130, 0.8],
          [150, 60, 1.6],
        ].map(([x, y, d]) => (
          <path
            key={x}
            d={`M${x} ${y} c8 -8 18 -8 22 0 c-8 8 -18 8 -22 0Z`}
            className="animate-khet-drop motion-reduce:animate-none"
            style={{ animationDelay: `${d}s` }}
          />
        ))}
      </g>
    </svg>
  )
}
