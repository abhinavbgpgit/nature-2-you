import { Link } from "react-router-dom"
import { FeaturePill, KhetHero, TopBand } from "../../../../components/khet"
import farmVisitPhoto from "../../../../assets/audience/kids.jpg"

export default function Hero() {
  return (
    <>
      <div className="max-w-6xl mx-auto sm:px-6">
        <TopBand
          left="विशेष ब्लॉग · बिहार की ग्रामीण अर्थव्यवस्था"
          right={<Link to="/blog" className="text-white hover:underline">← सभी ब्लॉग</Link>}
        />
      </div>

      <KhetHero
        chips={[
          { text: "बिहार विशेष", tone: "danger" },
          { text: "विस्तृत ब्लॉग" },
          { text: "आसान हिंदी" },
        ]}
        titleTop="कृषि पर्यटन से अतिरिक्त आय:"
        titleBottom="बिहार के किसानों के लिए खेती के साथ कमाई का नया रास्ता"
        subtitle="खेत, भोजन और ग्रामीण जीवन को अनुभव बनाकर खेती के साथ अतिरिक्त आमदनी के व्यावहारिक तरीके।"
        art={<img src={farmVisitPhoto} alt="खेत पर सीखने आए बच्चे" />}
      >
        <div className="grid sm:grid-cols-2 gap-2 mt-5">
          <FeaturePill>कम निवेश से शुरुआत</FeaturePill>
          <FeaturePill>बिहार के क्षेत्र के अनुसार मॉडल</FeaturePill>
          <FeaturePill>खेती और पर्यटन की दोहरी आमदनी</FeaturePill>
          <FeaturePill>सरकारी नीति और जरूरी सावधानियाँ</FeaturePill>
        </div>
      </KhetHero>
    </>
  )
}
