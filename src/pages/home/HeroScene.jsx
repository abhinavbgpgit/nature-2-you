// Animated countryside for the home hero: sunrise, drifting clouds, hills,
// fields, swaying crops, birds, butterflies and floating seeds.
// Pure SVG + CSS (styles live under "Home hero scene" in index.css).

// Deterministic pseudo-random so the scene looks the same on every render.
const rand = (seed) => {
  const x = Math.sin(seed * 999) * 10000
  return x - Math.floor(x)
}

const STALKS = Array.from({ length: 70 }, (_, i) => {
  const x = (i / 70) * 1480 - 20 + rand(i) * 18
  const h = 70 + rand(i + 50) * 70
  return { x, h, delay: -(rand(i + 100) * 4).toFixed(2), dur: (3 + rand(i + 7) * 2).toFixed(2) }
})

const SEEDS = Array.from({ length: 14 }, (_, i) => ({
  x: 80 + rand(i + 300) * 1300,
  y: 520 + rand(i + 400) * 220,
  r: 2 + rand(i + 500) * 2.5,
  delay: -(rand(i + 600) * 12).toFixed(2),
  dur: (10 + rand(i + 700) * 8).toFixed(2),
}))

function Cloud({ x, y, s }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0" rx="70" ry="26" />
      <ellipse cx="-40" cy="8" rx="44" ry="20" />
      <ellipse cx="45" cy="8" rx="50" ry="20" />
      <ellipse cx="10" cy="-18" rx="40" ry="24" />
    </g>
  )
}

function Bird({ x, y, s = 1 }) {
  // Drawn at 1.7× so the birds read clearly at full-screen size.
  return (
    <g transform={`translate(${x * 1.7} ${y * 1.7}) scale(${s * 1.7})`}>
      <path className="hs-wing" d="M0 0 Q 10 -8 20 0 Q 30 -8 40 0" />
    </g>
  )
}

function Butterfly({ color }) {
  return (
    <g className="hs-butterfly-body">
      <g className="hs-flap">
        <ellipse cx="-6" cy="-4" rx="7" ry="9" fill={color} />
        <ellipse cx="-5" cy="7" rx="5" ry="6" fill={color} opacity="0.85" />
      </g>
      <g className="hs-flap hs-flap-r">
        <ellipse cx="6" cy="-4" rx="7" ry="9" fill={color} />
        <ellipse cx="5" cy="7" rx="5" ry="6" fill={color} opacity="0.85" />
      </g>
      <rect x="-1" y="-8" width="2" height="18" rx="1" fill="#3d2a12" />
    </g>
  )
}

export default function HeroScene() {
  return (
    <svg className="hs-scene" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8fc7e8" />
          <stop offset="55%" stopColor="#d8ecf2" />
          <stop offset="100%" stopColor="#fbe3c0" />
        </linearGradient>
        <radialGradient id="hs-glow">
          <stop offset="0%" stopColor="#fff4c2" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffd77a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hs-field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8fbf4f" />
          <stop offset="100%" stopColor="#4f8a2e" />
        </linearGradient>
        <linearGradient id="hs-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5d9a35" />
          <stop offset="100%" stopColor="#2f6b22" />
        </linearGradient>
      </defs>

      {/* sky + warm sunrise wash that fades out */}
      <rect width="1440" height="800" fill="url(#hs-sky)" />
      <rect className="hs-dawn" width="1440" height="800" fill="#f7c58f" />

      {/* sun */}
      <g className="hs-sun">
        <circle cx="1080" cy="250" r="190" fill="url(#hs-glow)" />
        <circle cx="1080" cy="250" r="62" fill="#ffd34d" />
      </g>

      {/* clouds */}
      <g className="hs-cloud hs-cloud-1" fill="#ffffff" opacity="0.9">
        <Cloud x="200" y="120" s="1" />
      </g>
      <g className="hs-cloud hs-cloud-2" fill="#ffffff" opacity="0.75">
        <Cloud x="700" y="80" s="0.7" />
      </g>
      <g className="hs-cloud hs-cloud-3" fill="#ffffff" opacity="0.85">
        <Cloud x="1250" y="170" s="0.85" />
      </g>

      {/* birds */}
      <g className="hs-birds">
        <Bird x="0" y="0" />
        <Bird x="50" y="-22" s="0.8" />
        <Bird x="95" y="10" s="0.7" />
      </g>
      <g className="hs-birds hs-birds-2">
        <Bird x="0" y="0" s="0.6" />
        <Bird x="36" y="-14" s="0.55" />
      </g>

      {/* far mountains */}
      <path d="M0 470 L140 360 L260 430 L400 320 L560 440 L720 340 L880 430 L1020 330 L1180 420 L1320 350 L1440 410 V800 H0 Z" fill="#9db9b0" opacity="0.75" />
      {/* mid hills */}
      <path d="M0 520 C 200 430 380 500 560 470 C 760 435 900 520 1100 480 C 1260 450 1360 470 1440 460 V800 H0 Z" fill="#7fae5e" />

      {/* trees on the hill */}
      {[
        [230, 470, 1], [300, 478, 0.8], [980, 490, 1.1], [1060, 486, 0.85], [1320, 462, 0.9],
      ].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <rect x="-4" y="-10" width="8" height="34" fill="#6b4423" />
          <g className="hs-tree" style={{ animationDelay: `${-i * 1.3}s` }}>
            <circle cx="0" cy="-30" r="28" fill="#3f7d2c" />
            <circle cx="-16" cy="-18" r="18" fill="#4a8c33" />
            <circle cx="16" cy="-20" r="20" fill="#4a8c33" />
          </g>
        </g>
      ))}

      {/* little farmhouse */}
      <g transform="translate(760 455)">
        <rect x="0" y="0" width="70" height="44" fill="#f3e6cf" />
        <path d="M-8 2 L35 -30 L78 2 Z" fill="#a0522d" />
        <rect x="27" y="18" width="16" height="26" fill="#6b4423" />
        <rect x="8" y="12" width="12" height="12" fill="#8ec3e0" />
        <rect x="50" y="12" width="12" height="12" fill="#8ec3e0" />
      </g>

      {/* field with crop rows */}
      <path d="M0 580 C 300 540 600 560 900 545 C 1150 535 1320 550 1440 545 V800 H0 Z" fill="url(#hs-field)" />
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          d={`M ${-200 + i * 220} 800 Q ${480 + i * 60} 640 ${560 + i * 50} 570`}
          stroke="#6fa83f"
          strokeWidth="10"
          fill="none"
          opacity="0.45"
        />
      ))}

      {/* near ground */}
      <path d="M0 700 C 360 660 720 690 1080 670 C 1260 662 1380 668 1440 664 V800 H0 Z" fill="url(#hs-near)" />

      {/* swaying wheat/grass in front */}
      {STALKS.map((s, i) => (
        <g
          key={i}
          className="hs-stalk"
          style={{ transformOrigin: `${s.x}px 800px`, animationDelay: `${s.delay}s`, animationDuration: `${s.dur}s` }}
        >
          <path d={`M ${s.x} 800 Q ${s.x + 6} ${800 - s.h / 2} ${s.x + 2} ${800 - s.h}`} stroke="#3e7d2a" strokeWidth="3" fill="none" />
          {i % 3 === 0 && <ellipse cx={s.x + 2} cy={800 - s.h - 10} rx="5" ry="14" fill="#d9b25a" />}
          {i % 3 === 1 && <path d={`M ${s.x + 3} ${800 - s.h * 0.6} q 18 -8 24 -26`} stroke="#4f8f32" strokeWidth="3" fill="none" />}
        </g>
      ))}

      {/* floating seeds / pollen */}
      {SEEDS.map((p, i) => (
        <circle
          key={i}
          className="hs-seed"
          cx={p.x}
          cy={p.y}
          r={p.r}
          style={{ animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s` }}
        />
      ))}

      {/* butterflies */}
      <g className="hs-butterfly hs-butterfly-1">
        <Butterfly color="#f2a33a" />
      </g>
      <g className="hs-butterfly hs-butterfly-2">
        <Butterfly color="#e66a8a" />
      </g>
    </svg>
  )
}
