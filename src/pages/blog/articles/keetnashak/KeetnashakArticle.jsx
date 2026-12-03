import { Callout, KhetToc } from "./khet"
import { CHAPTERS } from "./toc"
import Hero from "./parts/Hero"
import Bhag1 from "./parts/bhag1-samajh/Bhag1"
import Bhag2 from "./parts/bhag2-asar/Bhag2"
import Bhag3 from "./parts/bhag3-jaal/Bhag3"
import Bhag4 from "./parts/bhag4-rasta/Bhag4"
import Closing from "./parts/Closing"
import Sources from "./parts/Sources"

// "रासायनिक कीटनाशक: पौधे के अंदर क्या होता है, और किसान कैसे फँसता है"
// KhetKitab theme. Hindi only for now.
//
// कौन-सा हिस्सा कहाँ है (सब इसी फ़ोल्डर में):
//   parts/Hero.jsx                     सबसे ऊपर: पट्टी, शीर्षक, "4 भाग" बैज, ✓ वाली लाइनें
//   parts/PlantIllustration.jsx        हीरो की पौधे वाली चलती तस्वीर
//   toc.js                             "इस लेख में" सूची (भाग और सेक्शन के छोटे नाम)
//   parts/bhag1-samajh/                भाग 1 · समझ
//       Bhag1.jsx                        अध्याय शीर्षक, रामू काका की कहानी, "इस अध्याय का काम"
//       S01DawaKaiseJaati.jsx            1. दवा पौधे में कैसे जाती है
//       S02TeenDawa.jsx                  2. इमिडाक्लोप्रिड, थायमेथोक्साम, ऐसेफेट
//       S03Dhona.jsx                     3. क्या धोने से दवा निकलती है
//   parts/bhag2-asar/                  भाग 2 · असर
//       S04Metabolite.jsx                4. टूटकर बना नया रसायन
//       S05Jamav.jsx                     5. शरीर में जमाव, खाने की कड़ी
//       S06Bhujal.jsx                    6. भूजल तक पहुँच
//   parts/bhag3-jaal/                  भाग 3 · जाल
//       S07Upyog.jsx                     7. भारत में कौन-सी दवा ज़्यादा
//       S08Pratirodh.jsx                 8. दवा बेअसर क्यों लगती है
//       S09Karz.jsx                      9. कर्ज़ का चक्र, ख़र्च का हिसाब
//       S10Sehat.jsx                     10. सेहत पर असर
//   parts/bhag4-rasta/                 भाग 4 · रास्ता
//       S11Samadhan.jsx                  11. प्राकृतिक खेती और IPM
//       S12Suraksha.jsx                  12. छिड़काव के समय सावधानी
//   parts/Closing.jsx                  आख़िरी बात
//   parts/Sources.jsx                  स्रोत
//   photos.js                          फ़ोटो और उनके क्रेडिट
export default function KeetnashakArticle() {
  return (
    <>
      <Hero />

      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <Callout type="info" title="यह लेख किसके लिए है?">
          यह लेख हर उस किसान के लिए है जो हर साल दवा पर ज़्यादा पैसा ख़र्च कर रहा है, फिर भी कीड़े कम नहीं हो रहे। इसमें डराने वाली बातें नहीं हैं। इसमें सीधे-सीधे बताया गया है कि दवा पौधे के अंदर क्या करती है, कब असर कम होता है, और इस चक्र से कैसे निकला जा सकता है।
        </Callout>

        <KhetToc chapters={CHAPTERS} />

        <Bhag1 />
        <Bhag2 />
        <Bhag3 />
        <Bhag4 />

        <Closing />
        <Sources />
      </div>
    </>
  )
}
