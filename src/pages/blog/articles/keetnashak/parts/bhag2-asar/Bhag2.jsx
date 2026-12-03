import { Callout, ChapterHeader, TaskBox } from "../../khet"
import S04Metabolite from "./S04Metabolite"
import S05Jamav from "./S05Jamav"
import S06Bhujal from "./S06Bhujal"

// भाग 2 · असर: अध्याय का शीर्षक → कहानी → सेक्शन 4, 5, 6 → इस अध्याय का काम।
export default function Bhag2() {
  return (
    <section className="mt-16">
      <ChapterHeader
        id="bhag-2"
        label="भाग 2 · असर"
        number={2}
        title="मिट्टी, पानी और शरीर पर असर"
        subtitle="छिड़काव ख़त्म होने के बाद भी दवा की कहानी ख़त्म नहीं होती।"
      />

      <Callout type="story" title="एक उदाहरण: छिड़काव के बाद दवा कहाँ गई?">
        रामू काका ने टंकी में बचा घोल खेत के किनारे वाली नाली में उड़ेल दिया। बारिश हुई, नाली का पानी तालाब में गया, और तालाब के पास ही गाँव का हैंडपंप है। काका सोचते हैं कि दवा तो खेत में डाली थी, उसका पानी से क्या लेना-देना? इस भाग में पढ़िए कि दवा खेत से निकलकर कहाँ-कहाँ पहुँच सकती है।
        <span className="block mt-2 text-muted text-sm">(यह समझाने के लिए बनाई गई कहानी है।)</span>
      </Callout>

      <S04Metabolite />
      <S05Jamav />
      <S06Bhujal />

      <TaskBox
        items={[
          "टंकी में बचा घोल नाली, तालाब या कुएँ के पास कभी मत बहाइए।",
          "दवा का ख़ाली डिब्बा पानी के स्रोत के पास मत फेंकिए।",
          "मेड़ पर घास और पेड़ रखिए, ताकि बारिश में दवा वाली मिट्टी बहकर न जाए।",
          "घर में पड़ी पुरानी, बिना लेबल वाली दवा इस्तेमाल मत कीजिए।",
        ]}
      />
    </section>
  )
}
