import { useEffect, useRef, useState } from "react"
import heroPoster from "../../assets/home/herovideo1-poster.jpg"
import heroVideo from "../../assets/home/herovideo1.mp4"

// Realistic home hero: real farm footage (herovideo1.mp4) with warm
// sunlight and floating pollen on top. A still frame of the video is the
// poster and the fallback for reduced-motion / data-saver users.

// Pollen / dust motes: fixed positions so the layout is stable between renders.
const MOTES = Array.from({ length: 26 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  top: 20 + ((i * 53) % 70),
  size: 2 + (i % 3),
  dur: 14 + (i % 7) * 3,
  delay: -((i * 2.3) % 18),
}))

export default function HeroRealistic() {
  // Play the video unless the visitor asked for less motion or less data.
  const [playVideo, setPlayVideo] = useState(false)
  const videoRef = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    const saveData = navigator.connection?.saveData
    const update = () => setPlayVideo(!saveData && !reduce?.matches)
    update()
    reduce?.addEventListener("change", update)
    return () => reduce?.removeEventListener("change", update)
  }, [])

  // Some browsers block autoplay until the element is muted in JS as well.
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    v.play?.().catch(() => {})
  }, [playVideo])

  return (
    <div className="hr-scene" aria-hidden="true">
      {/* 1. The field: real video, photo underneath while it loads */}
      <div className="hr-camera">
        <img className="hr-photo" src={heroPoster} alt="" />
        {playVideo && (
          <video
            ref={videoRef}
            className="hr-photo hr-video"
            src={heroVideo}
            poster={heroPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onCanPlay={(e) => e.currentTarget.classList.add("is-ready")}
          />
        )}
      </div>

      {/* 3. Warm morning sunlight and soft rays */}
      <div className="hr-sun" />
      <div className="hr-rays" />

      {/* 5. Pollen and dust catching the light */}
      <div className="hr-motes">
        {MOTES.map((m, i) => (
          <span
            key={i}
            style={{
              left: `${m.left}%`,
              top: `${m.top}%`,
              width: m.size,
              height: m.size,
              animationDuration: `${m.dur}s`,
              animationDelay: `${m.delay}s`,
            }}
          />
        ))}
      </div>

      {/* 6. Shade for readable text, plus a soft vignette */}
      <div className="hr-scrim" />

    </div>
  )
}
