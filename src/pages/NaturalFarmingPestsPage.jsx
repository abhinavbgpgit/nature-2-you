import { useEffect, useRef } from "react"
import useScrollReveal from "../hooks/useScrollReveal"
import { Callout, ChapterHeader, KhetButton, SourceList } from "../components/khet"

const sources = [
  { label: "FAO — Integrated Pest Management: ecological approach and principles", href: "https://www.fao.org/pest-and-pesticide-management/ipm/integrated-pest-management/en" },
  { label: "FAO — How to practise IPM: crop rotation, monitoring and local decisions", href: "https://www.fao.org/agriculture/crops/thematic-sitemap/theme/spi/scpi-home/managing-ecosystems/integrated-pest-management/ipm-how/en/" },
  { label: "ICAR — Natural enemies and scientific IPM practices for farmers", href: "https://icar.gov.in/en/icar-dfr-pune-organises-awareness-and-demonstration-drive-under-khet-bachao-abhiyan-kalus-village-pune" },
]

const copy = {
  hi: {
    eyebrow: "प्राकृतिक खेती · खेत कीट-पुस्तिका",
    title: "कीट-पतंगे: दुश्मन, दोस्त और खेत का संतुलन",
    intro: "हर कीड़ा फसल का दुश्मन नहीं होता। कुछ कीट नुकसान करते हैं, तो कुछ उन्हीं कीटों को खाते हैं और कुछ परागण में मदद करते हैं। खेत को ध्यान से देखकर, सही पहचान करके और रोकथाम को प्राथमिकता देकर संतुलन बनाया जा सकता है।",
    lead: "खेत में दिखने वाला हर कीड़ा हटाना लक्ष्य नहीं है। लक्ष्य है नुकसान को पहचानना और फसल को बचाते हुए उपयोगी जीवों को जगह देना।",
    sections: [
      { n: "01", title: "पहले पहचानें, फिर कदम उठाएँ", text: "पत्तियों के ऊपर और नीचे, नई कोंपलों, तने और फल पर नियमित नज़र डालें। कीड़ा, अंडे, जाला, चिपचिपापन और कुतरी हुई पत्तियाँ—इन सबका संकेत अलग हो सकता है। प्रभावित पौधों की संख्या और नुकसान का फैलाव लिखें; एक-दो पत्तियों पर कीड़ा दिखना पूरे खेत के उपचार का कारण नहीं है।" },
      { n: "02", title: "खेत के मददगारों को पहचानें", text: "लेडीबर्ड बीटल और उनके लार्वा, लेसविंग, मकड़ी तथा कुछ परजीवी ततैया कई हानिकारक कीटों की संख्या घटाने में मदद करते हैं। मधुमक्खियाँ और दूसरे परागणकर्ता फूलों वाली फसलों के लिए अहम हैं। इन जीवों को बचाने के लिए फूलों वाले किनारे, विविध पौधे और अनावश्यक छिड़काव से बचना उपयोगी हो सकता है।" },
      { n: "03", title: "रोकथाम से शुरुआत करें", text: "फसल चक्र अपनाएँ, एक ही फसल को लगातार उसी जगह उगाने से बचें, स्वस्थ बीज और स्थानीय रूप से उपयुक्त किस्म चुनें, खेत की सफाई रखें और समय पर बुवाई करें। मिश्रित या अंतरवर्ती फसलें और ट्रैप क्रॉप कुछ प्रणालियों में मदद कर सकती हैं—लेकिन चुनाव फसल, कीट और स्थानीय अनुभव के आधार पर करें।" },
      { n: "04", title: "निगरानी से निर्णय तक", text: "एक तय रास्ते से खेत के अलग-अलग हिस्सों में पौधे देखें और हर बार एक जैसा नमूना लें। कीटों के साथ उनके प्राकृतिक शत्रु, फसल की अवस्था, मौसम और नुकसान भी दर्ज करें। यदि समस्या बढ़ रही हो, तो कृषि विज्ञान केंद्र या कृषि विभाग से फसल-विशेष सलाह लें। IPM के तरीके इलाके और फसल के अनुसार बदलते हैं।" },
      { n: "05", title: "नीम या जैविक उपाय भी सोच-समझकर", text: "वनस्पति-आधारित या जैविक उत्पाद अपने आप में हर कीट और हर फसल के लिए सुरक्षित या असरदार नहीं होते। गलत मात्रा, समय या तरीका उपयोगी कीटों और परागणकर्ताओं को भी प्रभावित कर सकता है। पहले पहचान और स्थानीय कृषि सलाह लें; किसी भी उत्पाद का उपयोग उसके लेबल और लागू निर्देशों के अनुसार ही करें।" },
    ],
    checklist: ["कीट या नुकसान की सही पहचान करें", "कितने पौधे प्रभावित हैं, लिखें", "प्राकृतिक शत्रुओं को भी देखें", "रोकथाम और खेत की विविधता पर काम करें", "फसल-विशेष सलाह के बाद ही उपचार चुनें"],
    caveat: "यह सामान्य जानकारी है, किसी खास फसल के लिए उपचार-सिफारिश नहीं। कीट पहचान और नियंत्रण का सही तरीका फसल, मौसम और क्षेत्र के अनुसार बदलता है।",
    sources: "स्रोत और आगे पढ़ें",
    back: "प्राकृतिक खेती पर लौटें",
  },
  en: {
    eyebrow: "Natural farming · Field guide",
    title: "Insects: pests, allies and balance in the field",
    intro: "Not every insect is a crop enemy. Some damage plants, some feed on those pests, and others help pollinate crops. Careful observation, correct identification and prevention can help maintain balance in the field.",
    lead: "The goal is not to remove every insect. It is to recognise harmful damage and protect the crop while making room for helpful organisms.",
    sections: [
      { n: "01", title: "Identify before taking action", text: "Check the upper and lower leaf surfaces, new shoots, stems and fruits regularly. Insects, eggs, webbing, sticky residue and chewed leaves can point to different causes. Record how many plants are affected and how damage is spreading; one insect on a leaf does not mean the whole field needs treatment." },
      { n: "02", title: "Notice the helpful organisms", text: "Lady beetles and their larvae, lacewings, spiders and some parasitic wasps help suppress many harmful insects. Bees and other pollinators matter for flowering crops. Flowering field edges, plant diversity and avoiding unnecessary sprays can help support these organisms." },
      { n: "03", title: "Start with prevention", text: "Rotate crops, avoid repeatedly growing the same crop in the same place, use healthy seed and locally suitable varieties, keep the field clean and sow at an appropriate time. Intercropping and trap crops can help in some systems, but choices depend on the crop, pest and local experience." },
      { n: "04", title: "Move from monitoring to a decision", text: "Walk a consistent route through different parts of the field and inspect a similar sample each time. Record natural enemies, crop stage, weather and damage alongside pest numbers. If the problem is growing, seek crop-specific advice from a local extension service or Krishi Vigyan Kendra. IPM methods vary by crop and location." },
      { n: "05", title: "Use neem or biological options thoughtfully", text: "Botanical and biological products are not automatically safe or effective for every pest and crop. Incorrect dose, timing or application can affect beneficial insects and pollinators too. Identify the problem and seek local agricultural advice first; use any product only according to its label and applicable directions." },
    ],
    checklist: ["Identify the insect or damage correctly", "Record how many plants are affected", "Look for natural enemies too", "Build prevention and diversity into the field", "Choose a treatment only after crop-specific advice"],
    caveat: "This is general information, not a treatment recommendation for a specific crop. Identification and control depend on crop, season and location.",
    sources: "Sources and further reading",
    back: "Back to natural farming",
  },
}

export default function NaturalFarmingPestsPage({ language }) {
  const hi = language === "hi"
  const t = copy[hi ? "hi" : "en"]
  const rootRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  useScrollReveal(rootRef, { selector: ".ar-watch", animClass: "ar-anim", inClass: "ar-in" })

  return (
    <main ref={rootRef} className="bg-paper text-ink pt-[118px] min-[1220px]:pt-[74px] pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-accent font-semibold text-sm">{t.eyebrow}</p>
          <h1 className="mt-3 text-3xl md:text-5xl font-extrabold text-primary-dark leading-tight">{t.title}</h1>
          <p className="mt-5 text-lg md:text-xl leading-relaxed text-muted">{t.intro}</p>
          <div className="mt-8 rounded-card border border-line bg-white p-5 md:p-7 shadow-sm">
            <p className="text-ink text-lg leading-relaxed">{t.lead}</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {t.checklist.map((item) => <li className="flex gap-3 items-start" key={item}><span className="text-accent font-bold">✓</span><span>{item}</span></li>)}
            </ul>
          </div>
          <article className="mt-12 space-y-10">
            {t.sections.map((section) => (
              <section className="ar-watch" key={section.n}>
                <ChapterHeader number={section.n} label={t.eyebrow} title={section.title} />
                <p className="text-base md:text-lg leading-[1.9] text-ink">{section.text}</p>
              </section>
            ))}
          </article>
          <Callout type="info" title={hi ? "ध्यान रखें" : "Keep in mind"}>{t.caveat}</Callout>
          <SourceList title={t.sources} items={sources} />
          <div className="mt-8"><KhetButton variant="outline" to="/natural-farming">← {t.back}</KhetButton></div>
        </div>
      </div>
    </main>
  )
}
