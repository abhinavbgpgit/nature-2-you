import { Callout, ChapterHeader, TaskBox } from "../../khet"
import S01DawaKaiseJaati from "./S01DawaKaiseJaati"
import S02TeenDawa from "./S02TeenDawa"
import S03Dhona from "./S03Dhona"

// भाग 1 · समझ: अध्याय का शीर्षक → रामू काका की कहानी → सेक्शन 1, 2, 3 → इस अध्याय का काम।
export default function Bhag1() {
  return (
    <section>
      <ChapterHeader
        id="bhag-1"
        label="भाग 1 · समझ"
        number={1}
        title="दवा पौधे में क्या करती है"
        subtitle="छिड़काव के बाद दवा कहाँ जाती है, और क्या वो धोने से निकल जाती है?"
      />

      <Callout type="story" title="एक उदाहरण: रामू काका की उलझन">
        रामू काका ने बैंगन पर दवा छिड़की और हफ़्ते भर में तोड़कर मंडी ले गए। एक ग्राहक ने पूछा, "काका, दवा वाला बैंगन तो नहीं है?" काका बोले, "धोकर खाना बेटा, सब निकल जाएगी।" क्या काका सही थे? इस भाग में इसी का जवाब है।
        <span className="block mt-2 text-muted text-sm">(यह समझाने के लिए बनाई गई कहानी है।)</span>
      </Callout>

      <S01DawaKaiseJaati />
      <S02TeenDawa />
      <S03Dhona />

      <TaskBox
        items={[
          "घर में रखी हर दवा का लेबल पढ़िए और लिखिए कि वो सिस्टमिक है या नहीं।",
          "पत्ती पलटकर माहू और सफ़ेद मक्खी पहचानना सीखिए।",
          "दवा के लेबल पर लिखा \"छिड़काव के बाद कितने दिन रुकें\" ज़रूर देखिए।",
          "घर में सब्ज़ी बहते पानी में धोने की आदत डालिए।",
        ]}
      />
    </section>
  )
}
