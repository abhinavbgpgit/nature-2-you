import { KhetButton } from "../khet"

// आख़िरी बात: पूरे लेख का निचोड़, और प्राकृतिक खेती पेज का बटन।
export default function Closing() {
  return (
    <aside className="bg-story-bg border-l-4 border-primary rounded-card p-6 md:p-8 mt-16 ar-watch">
      <h2 className="text-2xl md:text-3xl font-extrabold text-primary-dark leading-[1.4] md:leading-[1.4]">आख़िर में, खेती का असली सवाल</h2>
      <div className="mt-4 space-y-4 text-base md:text-lg leading-relaxed text-ink">
        <p>
          सही दवा, सही मात्रा में और सही समय पर डाली जाए, तो वह फ़सल बचा सकती है। समस्या तब बढ़ती है जब किसान बिना कीड़ा पहचाने दवा डालता है, एक ही दवा पर टिका रहता है, मात्रा बढ़ाता जाता है, और मिट्टी, पानी और मित्र कीटों पर पड़ने वाले असर को नज़रअंदाज़ करता है।
        </p>
        <p>
          इसलिए खेती का भविष्य सिर्फ़ ज़्यादा पैदावार में नहीं है। भविष्य है <b>कम बाहरी ख़र्च, ज़िंदा मिट्टी, साफ़ पानी, खेत में तरह-तरह के जीव, और किसान की अपनी आत्मनिर्भरता</b> में। प्राकृतिक खेती और IPM इस रास्ते पर बड़ी मदद कर सकते हैं, बशर्ते किसान को सही प्रशिक्षण, बाज़ार और तकनीकी साथ मिले।
        </p>
      </div>
      <p className="mt-6 text-lg md:text-xl font-bold leading-relaxed">
        <span className="block text-danger">दवा हर साल ख़रीदनी पड़ती है।</span>
        <span className="block text-leaf-dark">मित्र कीट और ज़िंदा मिट्टी एक बार लौट आएँ, तो हर साल मुफ़्त में काम करते हैं।</span>
      </p>
      <div className="mt-6">
        <KhetButton variant="accent" to="/natural-farming">
          प्राकृतिक खेती क्या है? पढ़िए →
        </KhetButton>
      </div>
    </aside>
  )
}
