import { Callout, ChapterHeader, TaskBox } from "../../khet"
import S07Upyog from "./S07Upyog"
import S08Pratirodh from "./S08Pratirodh"
import S09Karz from "./S09Karz"
import S10Sehat from "./S10Sehat"

// भाग 3 · जाल: अध्याय का शीर्षक → कहानी → सेक्शन 7, 8, 9, 10 → इस अध्याय का काम।
export default function Bhag3() {
  return (
    <section className="mt-16">
      <ChapterHeader
        id="bhag-3"
        label="भाग 3 · जाल"
        number={3}
        title="दवा, ख़र्च और कर्ज़ का चक्र"
        subtitle="वही दवा हर साल कम असर क्यों करती है, और बिल हर साल बड़ा क्यों होता है?"
      />

      <Callout type="story" title="एक उदाहरण: हर साल बढ़ता बिल">
        पाँच साल पहले रामू काका पूरे मौसम में एक बार दवा छिड़कते थे और कीड़े भाग जाते थे। अब तीन-चार बार छिड़कना पड़ता है, फिर भी कीड़े लौट आते हैं। हर बार दुकानदार नई और महँगी दवा बताता है, और उधार की पर्ची लंबी होती जाती है। ऐसा क्यों हो रहा है? इस भाग में इसका जवाब है।
        <span className="block mt-2 text-muted text-sm">(यह समझाने के लिए बनाई गई कहानी है।)</span>
      </Callout>

      <S07Upyog />
      <S08Pratirodh />
      <S09Karz />
      <S10Sehat />

      <TaskBox
        items={[
          "पिछले 3 साल में दवा पर कितना ख़र्च हुआ, कॉपी में लिखिए।",
          "हर छिड़काव की तारीख़ और दवा का नाम लिखकर रखिए।",
          "एक ही दवा लगातार दो बार मत डालिए।",
          "छिड़काव से पहले दस्ताने और मास्क की व्यवस्था कीजिए।",
        ]}
      />
    </section>
  )
}
