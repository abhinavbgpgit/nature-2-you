import { FeaturePill, KhetHero, TopBand } from "../../../../components/khet"
import heroBackground from "../../../../assets/blog/bloc_hero_pic_full.png"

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
        chipClassName="!h-8 !inline-flex !items-center !justify-center !leading-none"
        titleSingleLine
        panelClassName="min-h-[70vh]"
        backgroundImage={heroBackground}
        chips={[
          { text: `${articleCount} ${t.articles}`, tone: "danger" },
          { text: `${topicCount} ${t.topics}` },
          { text: t.plain },
        ]}
        titleTop={t.titleTop}
        titleBottom={t.titleBottom}
        subtitle={t.subtitle}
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
