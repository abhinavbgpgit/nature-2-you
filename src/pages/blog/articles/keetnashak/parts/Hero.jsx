import { Link } from "react-router-dom"
import { FeaturePill, KhetHero, TopBand } from "../khet"
import heroBackground from "../../../../../assets/blog/keetnashak/chemical_pestiside_blog_hero_pic.png"

// HERO: blog list page जैसी panel styling और pesticide विषय की background image.
export default function Hero() {
  return (
    <>
      {/* same width as the hero panel below */}
      <div className="max-w-6xl mx-auto sm:px-6">
        <TopBand
          left="रिसर्च आधारित"
          right={
            <Link to="/blog" className="text-white hover:underline">
              ← सभी ब्लॉग
            </Link>
          }
        />
      </div>

      <KhetHero
        chipClassName="!h-8 !inline-flex !items-center !justify-center !leading-none"
        panelClassName="min-h-[70vh]"
        backgroundImage={heroBackground}
        chips={[
          { text: "4 भाग", tone: "danger" },
          { text: "15 मिनट पढ़ें" },
          { text: "आसान हिंदी" },
        ]}
        titleTop="रासायनिक कीटनाशक:"
        titleBottom="पौधे के अंदर क्या होता है?"
        subtitle="और किसान दवा के इस चक्र में कैसे फँसता है — आसान भाषा में पूरी बात।"
      >
        <div className="grid sm:grid-cols-2 gap-2 mt-5">
          <FeaturePill>दवा पौधे में कैसे जाती है</FeaturePill>
          <FeaturePill>क्या धोने से दवा निकलती है</FeaturePill>
          <FeaturePill>दवा बेअसर क्यों लगती है</FeaturePill>
          <FeaturePill>कर्ज़ के चक्र से निकलने का रास्ता</FeaturePill>
        </div>
      </KhetHero>
    </>
  )
}
