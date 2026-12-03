import { FeaturePill, KhetHero, TopBand } from "../../../../components/khet"
import BookIllustration from "./BookIllustration"

// HERO (/blog): ऊपर की पट्टी, गिनती वाले चिप्स, दो रंग का शीर्षक,
// एक लाइन का परिचय, ✓ वाली चार बातें, और किताब से उगते पौधे की तस्वीर।
export default function BlogHero({ t, articleCount, topicCount }) {
  return (
    <>
      {/* same width as the hero panel below */}
      <div className="max-w-6xl mx-auto sm:px-6">
        <TopBand left={t.bandLeft} right={t.bandRight} />
      </div>

      <KhetHero
        chips={[
          { text: `${articleCount} ${t.articles}`, tone: "danger" },
          { text: `${topicCount} ${t.topics}` },
          { text: t.plain },
        ]}
        titleTop={t.titleTop}
        titleBottom={t.titleBottom}
        subtitle={t.subtitle}
        art={<BookIllustration />}
      >
        <div className="grid sm:grid-cols-2 gap-2 mt-5">
          {t.pills.map((p) => (
            <FeaturePill key={p}>{p}</FeaturePill>
          ))}
        </div>
      </KhetHero>
    </>
  )
}
