import { Link } from "react-router-dom"
import { FeaturePill, KhetHero, TopBand } from "../khet"
import PlantIllustration from "./PlantIllustration"

// HERO: ऊपर की पट्टी (श्रेणी + "सभी लेख" लिंक), छोटे चिप्स, लेख का नाम,
// एक लाइन का परिचय, इस लेख में क्या मिलेगा (✓ वाली लाइनें), और पौधे की तस्वीर।
export default function Hero() {
  return (
    <>
      {/* same width as the hero panel below */}
      <div className="max-w-6xl mx-auto sm:px-6">
        <TopBand
          left="रिसर्च आधारित"
          right={
            <Link to="/blog" className="text-white hover:underline">
              ← सभी लेख
            </Link>
          }
        />
      </div>

      <KhetHero
        chips={[
          { text: "4 भाग", tone: "danger" },
          { text: "15 मिनट पढ़ें" },
          { text: "आसान हिंदी" },
        ]}
        titleTop="रासायनिक कीटनाशक:"
        titleBottom="पौधे के अंदर क्या होता है?"
        subtitle="और किसान दवा के इस चक्र में कैसे फँसता है — आसान भाषा में पूरी बात।"
        art={<PlantIllustration />}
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
