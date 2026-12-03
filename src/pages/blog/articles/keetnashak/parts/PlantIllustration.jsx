// HERO की तस्वीर: पौधा, जड़ से फल तक। छिड़की गई दवा (नीली बूँदें) पत्ती पर
// गिरती है, और दवा (नारंगी बिंदु) तने से होकर ऊपर चलती है।
// Flat style, सिर्फ़ theme के रंग (fill-leaf, fill-accent …)।

const STEM = "M240 300 C240 250 236 200 240 120"

export default function PlantIllustration() {
  return (
    <figure className="m-0">
      <svg
        viewBox="0 0 480 360"
        role="img"
        aria-label="चित्र: दवा जड़ और पत्ती से पौधे के अंदर जाती है और तने से होकर पत्ती और फल तक पहुँचती है"
        className="block w-full h-auto rounded-card shadow-card"
      >
        <rect width="480" height="300" className="fill-paper" />
        <circle cx="70" cy="64" r="30" className="fill-tip-border" />
        <rect y="300" width="480" height="60" className="fill-accent-dark" />
        <rect y="300" width="480" height="10" className="fill-leaf" />

        {/* roots */}
        <g className="stroke-tip-bg" strokeWidth="5" fill="none" strokeLinecap="round">
          <path d="M240 304 C236 322 224 334 210 348" />
          <path d="M240 304 C244 322 258 334 272 348" />
          <path d="M240 304 L240 354" />
        </g>

        {/* stem, leaves, fruit */}
        <path d={STEM} className="stroke-leaf-dark" strokeWidth="10" fill="none" strokeLinecap="round" />
        <path d="M240 220 C200 200 170 206 152 222 C180 236 212 236 240 220Z" className="fill-leaf" />
        <path d="M240 180 C280 158 312 164 330 180 C302 196 268 196 240 180Z" className="fill-leaf" />
        <path d="M240 130 C210 110 186 112 172 124 C194 138 220 140 240 130Z" className="fill-leaf" />
        <path d="M240 214 C254 216 266 222 274 216" className="stroke-leaf-dark" strokeWidth="4" fill="none" />
        <circle cx="276" cy="238" r="22" className="fill-danger" />

        {/* spray drops falling on the leaf */}
        <g className="fill-primary-light">
          {[
            [292, 118, 0],
            [310, 132, 0.6],
            [276, 136, 1.2],
          ].map(([x, y, d]) => (
            <circle key={x} cx={x} cy={y} r="5" className="animate-khet-drop motion-reduce:animate-none" style={{ animationDelay: `${d}s` }} />
          ))}
        </g>

        {/* chemical moving up the stem */}
        <g className="fill-accent">
          {[0, 1, 2, 3].map((i) => (
            <circle
              key={i}
              r="6"
              className="animate-khet-along motion-reduce:animate-none"
              style={{ offsetPath: `path("${STEM}")`, animationDelay: `${i}s` }}
            />
          ))}
        </g>

        <g fontSize="15" fontWeight="700">
          <text x="290" y="96" className="fill-primary-dark">पत्ती पर छिड़काव</text>
          <text x="282" y="340" className="fill-paper">जड़ से सोखना</text>
          <text x="40" y="170" className="fill-accent-dark">तने से ऊपर</text>
          <text x="306" y="268" className="fill-danger">फल में बचा अंश</text>
        </g>
      </svg>
      <figcaption className="flex flex-wrap gap-x-5 gap-y-1 mt-3 text-sm font-medium text-ink">
        <span className="flex items-center gap-2">
          <i className="w-3 h-3 rounded-full bg-primary-light" /> हल्का हरा: पत्ती पर छिड़की गई दवा
        </span>
        <span className="flex items-center gap-2">
          <i className="w-3 h-3 rounded-full bg-accent" /> नारंगी: पौधे के अंदर चलती दवा
        </span>
      </figcaption>
    </figure>
  )
}
