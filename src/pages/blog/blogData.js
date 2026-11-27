// Public domain photo (USDA), via Wikimedia Commons
import imgWorms from "../../assets/blog/kenchua-hath-mein.jpg"
import imgMicrobes from "../../assets/natural_farming/p_microbes.jpg"
import imgTrees from "../../assets/natural_farming/p_bio.jpg"
import imgNeem from "../../assets/natural_farming/jeevamrit.jpg"
import imgMulch from "../../assets/natural_farming/p_mulch.jpg"
import imgFood from "../../assets/natural_farming/b_food.jpg"
import imgTourism from "../../assets/audience/kids.jpg"

// Every blog article. Each one opens at /blog/<slug>.
// `hasBody` marks articles whose full text is written (see BlogArticlePage);
// the rest show their summary and a "coming soon" note for now.
export const ARTICLES = [
  {
    slug: "kenchua-khet-ka-mazdoor",
    catEn: "Soil",
    catHi: "मिट्टी की बात",
    titleEn: "The earthworm: the farm worker who asks for no wages",
    titleHi: "केंचुआ — खेत का वो मज़दूर जो तनख़्वाह नहीं माँगता",
    img: imgWorms,
    imgCredit: "फ़ोटो: USDA (पब्लिक डोमेन)",
    mins: 12,
    en: "Add jeevamrit, lay mulch, and it comes up on its own. Put a price on the work it then does and you will be surprised.",
    hi: "जीवामृत डालिए, मल्चिंग कीजिए — और वो नीचे से ख़ुद ऊपर आ जाएगा। फिर वो जो काम करता है, उसका बिल बनाएँ तो चौंक जाएँगे।",
    hasBody: true,
  },
  {
    slug: "kya-mitti-jeevit-hoti-hai",
    catEn: "Research Based",
    catHi: "रिसर्च आधारित",
    titleEn: "Is soil alive? The simple science of microbes",
    titleHi: "क्या मिट्टी जीवित होती है? सूक्ष्मजीवों का सरल विज्ञान",
    img: imgMicrobes,
    mins: 6,
    en: "A handful of healthy soil holds more living beings than there are people on Earth. Here is what they do for your crop.",
    hi: "एक मुट्ठी स्वस्थ मिट्टी में धरती के लोगों से ज़्यादा जीव होते हैं। जानिए वे आपकी फसल के लिए क्या करते हैं।",
  },
  {
    slug: "ped-aur-khet-ka-tapman",
    catEn: "Environment",
    catHi: "पर्यावरण",
    titleEn: "How trees control farm temperature",
    titleHi: "पेड़ खेत का तापमान कैसे नियंत्रित करते हैं",
    img: imgTrees,
    mins: 4,
    en: "Shade, wind breaks and moisture: why a few trees on the bund can cool the whole field.",
    hi: "छाया, हवा की रोक और नमी: मेड़ पर लगे कुछ पेड़ पूरे खेत को ठंडा कैसे रखते हैं।",
  },
  {
    slug: "neem-se-prakritik-keetnashak",
    catEn: "Farming Tips",
    catHi: "खेती टिप्स",
    titleEn: "Natural pesticide using neem and local inputs",
    titleHi: "नीम और स्थानीय इनपुट से प्राकृतिक कीटनाशक",
    img: imgNeem,
    mins: 5,
    en: "A step-by-step recipe for a neem-based spray made from what is already in the village.",
    hi: "गाँव में ही मिलने वाली चीज़ों से नीम आधारित छिड़काव बनाने की आसान विधि।",
  },
  {
    slug: "mulching-aur-bhujal",
    catEn: "Water",
    catHi: "पानी",
    titleEn: "Mulching and the future of groundwater",
    titleHi: "मल्चिंग और भूजल का भविष्य",
    img: imgMulch,
    mins: 5,
    en: "Covering the soil keeps water where roots need it. How mulching slows the falling water table.",
    hi: "मिट्टी को ढकने से पानी जड़ों के पास रहता है। मल्चिंग गिरते भूजल को कैसे रोकती है।",
  },
  {
    slug: "rasayan-mukt-bhojan-bharosa",
    catEn: "Healthy Food",
    catHi: "स्वस्थ भोजन",
    titleEn: "Why chemical-free food builds trust",
    titleHi: "रसायन-मुक्त भोजन भरोसा क्यों बनाता है",
    img: imgFood,
    mins: 3,
    en: "Buyers pay more when they know how food was grown. Building trust from farm to plate.",
    hi: "खरीदार ज़्यादा भरोसा करते हैं जब उन्हें पता हो कि भोजन कैसे उगा। खेत से थाली तक भरोसा।",
  },
  {
    slug: "krishi-paryatan-se-aay",
    catEn: "Business",
    catHi: "व्यवसाय",
    titleEn: "Additional farm income through agro tourism",
    titleHi: "कृषि पर्यटन से अतिरिक्त आय",
    img: imgTourism,
    mins: 4,
    en: "School visits, farm stays and harvest days: turning a natural farm into a second income.",
    hi: "स्कूल भ्रमण, फार्म स्टे और फसल उत्सव: प्राकृतिक खेत को दूसरी आय का ज़रिया बनाना।",
  },
]

export const findArticle = (slug) => ARTICLES.find((a) => a.slug === slug)
