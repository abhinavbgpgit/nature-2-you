import { useRef, useState } from "react"
import useScrollReveal from "../../hooks/useScrollReveal"
import biodiversityImage from "../../assets/Biodiversity.png"
import buildSoilFertilityImage from "../../assets/build_soil_fertility.png"
import doNotHarmImage from "../../assets/do_not_harm.png"
import naturalCyclesImage from "../../assets/Natural_Cycles.png"
import outsideInputsImage from "../../assets/outside_inputs.png"
import { homeContent } from "./homeContent"
import Hero from "./Hero"

export default function HomePage({ language }) {
  const { hero, principles } = homeContent[language] ?? homeContent.en
  const [activePrinciple, setActivePrinciple] = useState(null)
  const doNoHarm = principles.items[0]
  const buildSoilFertility = principles.items[1]
  const biodiversity = principles.items[2]
  const naturalCycles = principles.items[3]
  const outsideInputs = principles.items[4]
  const remainingPrinciples = principles.items.slice(5)
  const showcaseRef = useRef(null)

  // Scroll reveal for everything below the hero, plus a gentle parallax on
  // the feature photos (the photo drifts slower than the page).
  useScrollReveal(showcaseRef, {
    selector: ".hm-watch",
    animClass: "hm-anim",
    inClass: "hm-in",
    onScroll: (y, h) => {
      showcaseRef.current?.querySelectorAll(".principle-feature-media").forEach((m) => {
        const r = m.getBoundingClientRect()
        if (r.bottom < -100 || r.top > h + 100) return
        const offset = (r.top + r.height / 2 - h / 2) / h
        m.style.setProperty("--hm-par", `${(offset * -46).toFixed(1)}px`)
      })
    },
  })

  return (
    <>
      <Hero hero={hero} />
      <section className="principles-showcase" aria-labelledby="principles-title" ref={showcaseRef}>
        <div className="principles-shell">
          <header className="principles-intro hm-watch">
            <p className="eyebrow">{principles.eyebrow}</p>
            <h2 className="principles-title" id="principles-title">{principles.title}</h2>
            <p className="principles-lead">{principles.intro}</p>
          </header>
          <PrincipleFeature
            item={doNoHarm}
            image={doNotHarmImage}
            imageAlt={language === "hi" ? "प्राकृतिक खेती और सुरक्षित मिट्टी" : "Natural farming and protected soil"}
          />
          <PrincipleFeature
            item={buildSoilFertility}
            image={buildSoilFertilityImage}
            imageAlt={language === "hi" ? "उर्वर मिट्टी में बढ़ता पौधा" : "A plant growing in fertile soil"}
            mediaRight
          />
          <PrincipleFeature
            item={biodiversity}
            image={biodiversityImage}
            imageAlt={language === "hi" ? "जैव विविधता से भरा प्राकृतिक खेत" : "A natural farm rich in biodiversity"}
          />
          <PrincipleFeature
            item={naturalCycles}
            image={naturalCyclesImage}
            imageAlt={language === "hi" ? "प्राकृतिक खेती में पोषण चक्र" : "The nutrient cycle in natural farming"}
            mediaRight
          />
          <PrincipleFeature
            item={outsideInputs}
            image={outsideInputsImage}
            imageAlt={language === "hi" ? "खेत के बाहरी संसाधनों को कम करना" : "Minimizing outside inputs in natural farming"}
          />
          <div className="principles-list hm-watch">
            {remainingPrinciples.map((item, index) => {
              const isOpen = activePrinciple === index
              const panelId = `principle-panel-${item.number}`

              return (
                <article className={`principle-row ${isOpen ? "open" : ""}`} key={item.number} style={{ "--i": index }}>
                  <button
                    className="principle-toggle"
                    type="button"
                    aria-controls={panelId}
                    aria-expanded={isOpen}
                    onClick={() => setActivePrinciple(isOpen ? null : index)}
                  >
                    <span className="principle-index">{item.number}</span>
                    <span className="principle-heading">
                      <strong>
                        {item.title}
                        {item.altTitle && <small>{item.altTitle}</small>}
                      </strong>
                      <span>{item.summary}</span>
                    </span>
                    <span className="principle-action" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <div className="principle-body" id={panelId}>
                      {item.highlight && (
                        <aside className="principle-insight">
                          <strong>{item.highlight.title}</strong>
                          <p>{item.highlight.text}</p>
                        </aside>
                      )}
                      <div className={`principle-groups ${item.groups.length === 1 ? "single" : ""}`}>
                        {item.groups.map((group) => (
                          <div className="principle-group" key={group.title}>
                            <h3>{group.title}</h3>
                            <ul>
                              {group.points.map((point) => (
                                <li key={point}>{point}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}

function renderBold(text) {
  const parts = text.split(/\*\*(.+?)\*\*/g)
  return parts.map((part, i) => i % 2 === 1 ? <strong key={i}>{part}</strong> : part)
}

function PrincipleFeature({ item, image, imageAlt, mediaRight = false }) {
  return (
    <article className={`principle-feature ${mediaRight ? "media-right" : ""}`}>
      <div className="principle-feature-media hm-watch">
        <img src={image} alt={imageAlt} />
        <span className="hm-sheen" aria-hidden="true" />
      </div>
      <div className="principle-feature-content hm-watch">
        <span className="feature-number">{item.number}</span>
        <h3>
          {item.title}
          {item.altTitle && <small>{item.altTitle}</small>}
        </h3>
        <p className="feature-summary">{renderBold(item.summary)}</p>
        {item.highlight && (
          <aside className="feature-insight">
            <strong>{item.highlight.title}</strong>
            <p>{item.highlight.text}</p>
          </aside>
        )}
        <div className="feature-detail-grid">
          {item.groups.map((group, g) => (
            <div className="principle-group" key={group.title} style={{ "--g": g }}>
              <h4>{group.title}</h4>
              <ul>
                {group.points.map((point, j) => (
                  <li key={point} style={{ "--j": j }}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}
