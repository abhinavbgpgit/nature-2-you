// "जानवर" menu: the Animal Diversity Model. One farm, six animal units,
// each opening at /animals/<slug>. Photos reuse the farming-module images
// (credits live in moduleImages.js); a unit without a photo shows its emoji.
import { moduleImages } from "../farming-modules/moduleImages"

export const animalsMenu = {
  label: { en: "Animals", hi: "जानवर" },
  heading: { en: "Animal Diversity Model", hi: "एक फार्म में कई उत्पादन प्रणालियाँ" },
}

export const animalsUi = {
  model: { en: "Animal Diversity Model", hi: "एनिमल डायवर्सिटी मॉडल" },
  animalsTitle: { en: "Which animals are in this unit?", hi: "इस यूनिट में कौन-कौन से जानवर हैं?" },
  outputsTitle: { en: "What does this unit give you?", hi: "इस यूनिट से आपको क्या मिलता है?" },
  linksTitle: { en: "How it helps the rest of the farm", hi: "यह यूनिट बाकी खेत की मदद कैसे करती है" },
  careTitle: { en: "Keep in mind", hi: "ध्यान रखने वाली बात" },
  readMore: { en: "Read the full guide", hi: "पूरी जानकारी पढ़ें" },
  allTitle: { en: "The full model: one farm, six units", hi: "पूरा मॉडल: एक फार्म, छह यूनिट" },
  allText: {
    en: "Each unit earns on its own, and the waste of one unit becomes food for another. That is why a farm with many kinds of animals is safer than a farm with just one.",
    hi: "हर यूनिट अपने आप में कमाई देती है, और एक यूनिट का बचा हुआ सामान दूसरी यूनिट का भोजन बन जाता है। इसीलिए कई तरह के जानवरों वाला फार्म, एक ही जानवर वाले फार्म से ज़्यादा सुरक्षित रहता है।",
  },
  current: { en: "You are here", hi: "आप यहाँ हैं" },
  notFound: { en: "This unit was not found.", hi: "यह यूनिट नहीं मिली।" },
}

export const animalUnits = [
  {
    slug: "dairy",
    icon: "🐄",
    photo: "desi-cow",
    title: { en: "Dairy Unit", hi: "डेयरी यूनिट" },
    intro: {
      en: "Cows and buffaloes give milk every day, so the farm has money coming in every day. Their dung and urine are the base of natural farming.",
      hi: "गाय और भैंस रोज़ दूध देती हैं, इसलिए फार्म में हर दिन कुछ न कुछ पैसा आता रहता है। इनका गोबर और गोमूत्र प्राकृतिक खेती की नींव है।",
    },
    animals: [
      { icon: "🐄", t: { en: "Cow", hi: "गाय" }, d: { en: "A desi cow eats less, falls ill less, and her dung and urine make the best jeevamrit.", hi: "देसी गाय कम खाती है, कम बीमार पड़ती है, और उसके गोबर-गोमूत्र से सबसे अच्छा जीवामृत बनता है।" } },
      { icon: "🐃", t: { en: "Buffalo", hi: "भैंस" }, d: { en: "A buffalo's milk has more fat, so it sells at a better price and is good for ghee and paneer.", hi: "भैंस के दूध में फैट ज़्यादा होता है, इसलिए वह अच्छे दाम पर बिकता है और घी-पनीर के लिए बढ़िया है।" } },
    ],
    outputs: [
      { icon: "🥛", t: { en: "Milk", hi: "दूध" }, d: { en: "Daily income. Ghee, curd and paneer made from milk sell for even more.", hi: "रोज़ की कमाई। दूध से घी, दही और पनीर बनाकर बेचें तो और ज़्यादा पैसा मिलता है।" } },
      { icon: "💩", t: { en: "Dung", hi: "गोबर" }, d: { en: "Dung becomes jeevamrit, compost and biogas, so you spend less on fertiliser and cooking gas.", hi: "गोबर से जीवामृत, खाद और बायोगैस बनती है, जिससे खाद और रसोई गैस का खर्च घटता है।" } },
      { icon: "🐮", t: { en: "Calf", hi: "बछड़ा" }, d: { en: "Every calf grows the herd. A good calf can also be sold.", hi: "हर बछड़ा आपका झुंड बढ़ाता है। अच्छी नस्ल का बछड़ा बेचा भी जा सकता है।" } },
    ],
    links: {
      en: [
        "Dung goes to the Nature & Recycling Unit, where earthworms turn it into compost.",
        "Dung slurry fertilises the fish pond and grows the natural food that fish eat.",
        "Leftover fodder and crop waste from the field become the animals' food.",
      ],
      hi: [
        "गोबर प्रकृति और रीसाइक्लिंग यूनिट में जाता है, जहाँ केंचुए उसे खाद में बदल देते हैं।",
        "गोबर का घोल मछली के तालाब में डालने से मछलियों का प्राकृतिक भोजन बढ़ता है।",
        "खेत का बचा हुआ चारा और फसल का कचरा जानवरों का भोजन बन जाता है।",
      ],
    },
    care: {
      en: "Get the animals vaccinated on time and keep clean water available all day. A healthy animal gives more milk.",
      hi: "जानवरों का टीका समय पर लगवाएँ और दिनभर साफ़ पानी रखें। स्वस्थ जानवर ही ज़्यादा दूध देता है।",
    },
    modules: ["desi-cow", "biogas"],
  },
  {
    slug: "livestock",
    icon: "🐐",
    photo: "goat-farming",
    title: { en: "Livestock Unit", hi: "पशुधन यूनिट" },
    intro: {
      en: "Goats, sheep and pigs multiply fast and need little space. Selling young animals brings in a good lump sum a few times a year.",
      hi: "बकरी, भेड़ और सूअर जल्दी बच्चे देते हैं और कम जगह में पल जाते हैं। बच्चे बेचकर साल में कई बार अच्छी रकम एक साथ मिल जाती है।",
    },
    animals: [
      { icon: "🐐", t: { en: "Goat", hi: "बकरी" }, d: { en: "A goat eats leaves and bushes, often has two kids at once, and is called the poor man's cow.", hi: "बकरी पत्ते और झाड़ियाँ खाकर पल जाती है, अक्सर एक साथ दो बच्चे देती है, इसीलिए इसे गरीब की गाय कहते हैं।" } },
      { icon: "🐑", t: { en: "Sheep", hi: "भेड़" }, d: { en: "Sheep graze on open land and give wool as well as lambs.", hi: "भेड़ खुले मैदान में चरकर पल जाती है और बच्चों के साथ ऊन भी देती है।" } },
      { icon: "🐖", t: { en: "Pig", hi: "सूअर" }, d: { en: "A sow can have 8 to 12 piglets at once, and pigs grow fast on kitchen and farm waste.", hi: "एक मादा सूअर एक बार में 8 से 12 बच्चे दे सकती है, और रसोई व खेत के बचे भोजन पर जल्दी बढ़ता है।" } },
    ],
    outputs: [
      { icon: "🧬", t: { en: "Breeding", hi: "नस्ल सुधार (ब्रीडिंग)" }, d: { en: "Keep a good-breed male and the young of the whole herd become better and sell for more.", hi: "अच्छी नस्ल का नर रखें तो पूरे झुंड के बच्चे बेहतर होते हैं और ज़्यादा दाम में बिकते हैं।" } },
      { icon: "🐣", t: { en: "Young animals", hi: "बच्चे" }, d: { en: "Every new kid, lamb or piglet adds to the value of your herd.", hi: "हर नया मेमना या बच्चा आपके झुंड की कीमत बढ़ाता है।" } },
      { icon: "💰", t: { en: "Animal sales", hi: "पशु बिक्री" }, d: { en: "Sell grown animals before festivals, when the price is highest.", hi: "बड़े हुए जानवर त्योहारों से पहले बेचें, जब दाम सबसे अच्छा मिलता है।" } },
    ],
    links: {
      en: [
        "Goat and sheep droppings are a strong manure that goes straight to the field or to the earthworms.",
        "They eat the weeds and leaves the cows leave behind, so nothing goes to waste.",
      ],
      hi: [
        "बकरी और भेड़ की मींगनी बहुत तेज़ खाद है, जो सीधे खेत में या केंचुओं के पास जाती है।",
        "गाय जो पत्ते और खरपतवार छोड़ देती है, उन्हें बकरी-भेड़ खा लेती हैं, इसलिए कुछ बर्बाद नहीं होता।",
      ],
    },
    care: {
      en: "Keep the shed dry and raised off the ground. Damp floors cause most goat illnesses.",
      hi: "बाड़ा सूखा और ज़मीन से थोड़ा ऊँचा रखें। बकरियों की ज़्यादातर बीमारियाँ गीले फ़र्श से होती हैं।",
    },
    modules: ["goat-farming"],
  },
  {
    slug: "poultry",
    icon: "🐔",
    photo: "poultry",
    title: { en: "Poultry Unit", hi: "मुर्गी पालन यूनिट" },
    intro: {
      en: "Birds start earning within a few months. Eggs bring small daily money, and chicks and meat bring bigger amounts.",
      hi: "पक्षी कुछ ही महीनों में कमाई देने लगते हैं। अंडों से रोज़ थोड़ा पैसा आता है, और चूज़ों व मांस से बड़ी रकम मिलती है।",
    },
    animals: [
      { icon: "🐔", t: { en: "Chicken", hi: "मुर्गी" }, d: { en: "Desi breeds like Kadaknath roam the farm, eat insects and sell at a high price.", hi: "कड़कनाथ जैसी देसी नस्ल खेत में घूमकर कीड़े खाती है और ऊँचे दाम पर बिकती है।" } },
      { icon: "🦆", t: { en: "Duck", hi: "बत्तख" }, d: { en: "Ducks eat snails and insects in paddy fields and ponds and lay many eggs.", hi: "बत्तख धान के खेत और तालाब में घोंघे और कीड़े खाती है और अंडे भी खूब देती है।" } },
      { icon: "🐦", t: { en: "Japanese quail", hi: "जापानी बटेर" }, d: { en: "A small bird that starts laying in about 6 weeks and fits in very little space.", hi: "छोटा पक्षी जो लगभग 6 हफ़्ते में अंडे देने लगता है और बहुत कम जगह में पल जाता है।" } },
      { icon: "🦃", t: { en: "Turkey", hi: "टर्की" }, d: { en: "A big bird that gives a lot of meat and is in demand in cities and hotels.", hi: "बड़ा पक्षी जिससे खूब मांस मिलता है, और शहरों व होटलों में इसकी माँग है।" } },
    ],
    outputs: [
      { icon: "🥚", t: { en: "Eggs", hi: "अंडा" }, d: { en: "Small but daily income. Desi eggs sell for two to three times the price of farm eggs.", hi: "छोटी पर रोज़ की कमाई। देसी अंडा फ़ार्म के अंडे से दो-तीन गुना दाम में बिकता है।" } },
      { icon: "🐥", t: { en: "Chicks", hi: "चूज़ा" }, d: { en: "Hatch eggs at home and sell chicks to other farmers.", hi: "घर पर अंडे सेकर चूज़े निकालें और दूसरे किसानों को बेचें।" } },
      { icon: "🍗", t: { en: "Meat", hi: "मांस" }, d: { en: "Grown birds are sold for meat, especially desi and turkey birds.", hi: "बड़े हुए पक्षी मांस के लिए बिकते हैं, खासकर देसी मुर्गी और टर्की।" } },
    ],
    links: {
      en: [
        "Birds pick insects and pests out of the field, so you spray less.",
        "Bird droppings are rich manure for vegetables and for the compost pit.",
        "Ducks on the fish pond add natural food for the fish.",
      ],
      hi: [
        "पक्षी खेत के कीड़े चुग लेते हैं, इसलिए छिड़काव कम करना पड़ता है।",
        "पक्षियों की बीट सब्ज़ियों और खाद के गड्ढे के लिए बहुत अच्छी खाद है।",
        "तालाब में तैरती बत्तख की बीट मछलियों का प्राकृतिक भोजन बढ़ाती है।",
      ],
    },
    care: {
      en: "Close the birds in a safe house at night, safe from dogs, cats and snakes. Most losses happen at night.",
      hi: "रात को पक्षियों को कुत्ते, बिल्ली और साँप से सुरक्षित घर में बंद करें। ज़्यादातर नुकसान रात में ही होता है।",
    },
    modules: ["poultry", "duck", "jugaad-incubator"],
  },
  {
    slug: "aquaculture",
    icon: "🐟",
    photo: "fish-farming",
    title: { en: "Aquaculture Unit", hi: "मछली पालन यूनिट" },
    intro: {
      en: "A farm pond stores rain water for the crops and grows fish at the same time. One pond, two benefits.",
      hi: "खेत का तालाब बारिश का पानी फसल के लिए बचाता है, और उसी पानी में मछली भी पलती है। एक तालाब, दो फ़ायदे।",
    },
    animals: [
      { icon: "🐟", t: { en: "Rohu", hi: "रोहू" }, d: { en: "Lives in the middle layer of the pond and is the most liked fish in the market.", hi: "तालाब के बीच वाले पानी में रहती है और बाज़ार में सबसे ज़्यादा पसंद की जाती है।" } },
      { icon: "🐠", t: { en: "Catla", hi: "कतला" }, d: { en: "Eats food from the top layer of water and grows the fastest.", hi: "पानी की ऊपरी परत का भोजन खाती है और सबसे तेज़ बढ़ती है।" } },
      { icon: "🐡", t: { en: "Mrigal", hi: "मृगल" }, d: { en: "Feeds at the bottom of the pond, so it does not compete with rohu and catla.", hi: "तालाब की तली में भोजन करती है, इसलिए रोहू और कतला से इसका झगड़ा नहीं होता।" } },
      { icon: "🎏", t: { en: "Carp", hi: "कार्प" }, d: { en: "Grass carp eats weeds and common carp cleans the bottom, so every layer of the pond is used.", hi: "ग्रास कार्प घास खाती है और कॉमन कार्प तली साफ़ करती है, इससे तालाब की हर परत काम आती है।" } },
    ],
    outputs: [
      { icon: "🐟", t: { en: "Fish", hi: "मछली" }, d: { en: "Fish grown in 8 to 10 months are sold in the local market.", hi: "8 से 10 महीने में बड़ी हुई मछली स्थानीय बाज़ार में बिकती है।" } },
      { icon: "🫧", t: { en: "Fish seed", hi: "मछली बीज" }, d: { en: "Raise small fish (seed) and sell them to other pond owners.", hi: "छोटी मछली (बीज) पालकर दूसरे तालाब वालों को बेचें।" } },
      { icon: "💧", t: { en: "Pond-based production", hi: "तालाब आधारित उत्पादन" }, d: { en: "The pond's water irrigates the crops and its silt is good manure for the field.", hi: "तालाब का पानी फसल की सिंचाई में और उसकी गाद खेत की खाद में काम आती है।" } },
    ],
    links: {
      en: [
        "Dung from the dairy and droppings from the ducks grow natural food in the pond.",
        "The nutrient-rich pond water is better for crops than plain borewell water.",
      ],
      hi: [
        "डेयरी का गोबर और बत्तख की बीट तालाब में मछलियों का प्राकृतिक भोजन बढ़ाते हैं।",
        "तालाब का पोषक पानी फसल के लिए बोरवेल के सादे पानी से बेहतर है।",
      ],
    },
    care: {
      en: "Do not put too many fish in a small pond. Too many fish run short of oxygen and die.",
      hi: "छोटे तालाब में बहुत ज़्यादा मछली न डालें। ज़्यादा मछली होने पर ऑक्सीजन कम पड़ती है और मछलियाँ मर जाती हैं।",
    },
    modules: ["fish-farming"],
  },
  {
    slug: "companion",
    icon: "🐇",
    photo: null,
    title: { en: "Companion & Pet Unit", hi: "साथी और पालतू जानवर यूनिट" },
    intro: {
      en: "Families in cities want pets and pet care. Rabbits, dogs, cats and guinea pigs bring income from raising, care and legal sale.",
      hi: "शहरों में परिवार पालतू जानवर और उनकी देखभाल चाहते हैं। खरगोश, कुत्ता, बिल्ली और गिनी पिग से पालन, देखभाल और कानूनी बिक्री की कमाई होती है।",
    },
    animals: [
      { icon: "🐇", t: { en: "Rabbit", hi: "खरगोश" }, d: { en: "Eats grass and vegetable leaves and has young many times a year.", hi: "घास और सब्ज़ी के पत्ते खाकर पल जाता है और साल में कई बार बच्चे देता है।" } },
      { icon: "🐕", t: { en: "Dog", hi: "कुत्ता" }, d: { en: "Guards the farm at night and keeps animals safe.", hi: "रात को फार्म की रखवाली करता है और बाकी जानवरों को सुरक्षित रखता है।" } },
      { icon: "🐈", t: { en: "Cat", hi: "बिल्ली" }, d: { en: "Keeps rats away from the grain store.", hi: "अनाज के भंडार से चूहों को दूर रखती है।" } },
      { icon: "🐹", t: { en: "Guinea pig", hi: "गिनी पिग" }, d: { en: "A small, gentle pet that children love and that is easy to keep.", hi: "छोटा और सीधा पालतू जानवर, जिसे बच्चे बहुत पसंद करते हैं और जिसे पालना आसान है।" } },
    ],
    outputs: [
      { icon: "🏡", t: { en: "Raising", hi: "पालन" }, d: { en: "Raise healthy, friendly animals that families are happy to take home.", hi: "स्वस्थ और घुले-मिले जानवर पालें, जिन्हें परिवार खुशी से घर ले जाएँ।" } },
      { icon: "🩺", t: { en: "Pet care", hi: "पालतू देखभाल" }, d: { en: "Earn from boarding pets while owners are away, and from grooming.", hi: "मालिक बाहर जाएँ तो उनके पालतू को रखने (बोर्डिंग) और नहलाने-सँवारने से कमाई करें।" } },
      { icon: "📜", t: { en: "Legal breeding and sale", hi: "कानूनी ब्रीडिंग और बिक्री" }, d: { en: "Breed and sell only after registering as the law requires.", hi: "कानून के अनुसार पंजीकरण कराकर ही ब्रीडिंग और बिक्री करें।" } },
    ],
    links: {
      en: [
        "Rabbit droppings are a mild manure that can go straight on vegetable beds.",
        "Families who come for pets also buy milk, eggs and vegetables from the farm.",
      ],
      hi: [
        "खरगोश की मींगनी हल्की खाद है, जिसे सीधे सब्ज़ी की क्यारी में डाला जा सकता है।",
        "जो परिवार पालतू जानवर लेने आते हैं, वे फार्म से दूध, अंडे और सब्ज़ी भी खरीदते हैं।",
      ],
    },
    care: {
      en: "Dog breeding and pet shops need registration with the State Animal Welfare Board. Ask your district veterinary office before you start.",
      hi: "कुत्तों की ब्रीडिंग और पालतू जानवरों की दुकान के लिए राज्य पशु कल्याण बोर्ड में पंजीकरण ज़रूरी है। शुरू करने से पहले अपने ज़िले के पशु चिकित्सा कार्यालय से पूछ लें।",
    },
    modules: [],
  },
  {
    slug: "nature-recycling",
    icon: "🐝",
    photo: "beekeeping",
    title: { en: "Nature & Recycling Unit", hi: "प्रकृति और रीसाइक्लिंग यूनिट" },
    intro: {
      en: "Bees, earthworms and silkworms are small, but they turn waste into compost, flowers into honey and leaves into silk.",
      hi: "मधुमक्खी, केंचुआ और रेशम का कीड़ा छोटे हैं, पर ये कचरे को खाद में, फूलों को शहद में और पत्तों को रेशम में बदल देते हैं।",
    },
    animals: [
      { icon: "🐝", t: { en: "Honey bee", hi: "मधुमक्खी" }, d: { en: "Visits flowers and increases the yield of mustard, fruit and vegetables.", hi: "फूलों पर जाकर सरसों, फल और सब्ज़ी की पैदावार बढ़ाती है।" } },
      { icon: "🪱", t: { en: "Earthworm", hi: "केंचुआ" }, d: { en: "Eats dung and crop waste and turns it into rich compost.", hi: "गोबर और फसल का कचरा खाकर उसे बढ़िया खाद में बदल देता है।" } },
      { icon: "🐛", t: { en: "Silkworm", hi: "रेशम का कीड़ा" }, d: { en: "Eats mulberry leaves and spins a cocoon that gives silk thread.", hi: "शहतूत के पत्ते खाकर कोया बनाता है, जिससे रेशम का धागा मिलता है।" } },
    ],
    outputs: [
      { icon: "🍯", t: { en: "Honey", hi: "शहद" }, d: { en: "Pure farm honey sells at a good price, and wax is extra income.", hi: "फार्म का शुद्ध शहद अच्छे दाम में बिकता है, और मोम से अलग कमाई होती है।" } },
      { icon: "🌱", t: { en: "Compost", hi: "खाद" }, d: { en: "Vermicompost replaces bought fertiliser, and extra can be sold in bags.", hi: "केंचुआ खाद से बाज़ार की खाद की ज़रूरत नहीं रहती, और बची खाद बोरी में बेची जा सकती है।" } },
      { icon: "🌼", t: { en: "Pollination", hi: "परागण" }, d: { en: "Bees can raise the yield of many crops without any extra cost.", hi: "मधुमक्खियाँ बिना किसी अतिरिक्त खर्च के कई फसलों की पैदावार बढ़ा देती हैं।" } },
      { icon: "🧵", t: { en: "Silk", hi: "रेशम" }, d: { en: "Cocoons are sold to silk centres for steady income.", hi: "कोये रेशम केंद्रों में बिकते हैं, जिससे पक्की कमाई होती है।" } },
    ],
    links: {
      en: [
        "Earthworms eat the dung of every other unit and return it to the field as compost. This closes the circle.",
        "Bees work for free on every flowering crop of the farm.",
      ],
      hi: [
        "केंचुए बाकी सभी यूनिट का गोबर खाकर उसे खाद बनाकर खेत में लौटाते हैं। यहीं पूरा चक्र पूरा होता है।",
        "मधुमक्खियाँ फार्म की हर फूल वाली फसल पर मुफ़्त में काम करती हैं।",
      ],
    },
    care: {
      en: "Bees die from chemical sprays. Natural farming keeps them safe, and keep compost beds in the shade so earthworms stay cool.",
      hi: "रासायनिक छिड़काव से मधुमक्खियाँ मर जाती हैं, प्राकृतिक खेती उन्हें बचाती है। केंचुआ खाद की क्यारी छाँव में रखें ताकि केंचुए ठंडे रहें।",
    },
    modules: ["beekeeping", "vermicompost"],
    blog: "kenchua-khet-ka-mazdoor",
  },
]

export const findAnimalUnit = (slug) => animalUnits.find((u) => u.slug === slug)
export const unitPhoto = (unit) => (unit.photo ? moduleImages[unit.photo] : null)
