// MyGov Saathi 2.0 page (/schemes/public-participation/mygov-saathi).
// Hindi is taken from the "MyGov Saathi 2.0 — किसान भाइयों के लिए पूरी जानकारी"
// document (based on saathi.mygov.in as of 20 Nov 2026); English is a translation.
// Every text field is { hi, en }. Text wrapped in **…** renders bold.

export const SAATHI_URL = "https://saathi.mygov.in"

export const saathi = {
  nav: [
    ["intro", { hi: "परिचय", en: "Intro" }],
    ["why", { hi: "क्यों जुड़ें", en: "Why join" }],
    ["join", { hi: "कैसे जुड़ें", en: "How to join" }],
    ["levels", { hi: "Level", en: "Levels" }],
    ["earn", { hi: "Points कैसे कमाएँ", en: "Earning points" }],
    ["prizes", { hi: "बड़े इनाम", en: "Big prizes" }],
    ["plan", { hi: "शुरुआत का तरीक़ा", en: "Getting started" }],
    ["safety", { hi: "सावधानियाँ", en: "Cautions" }],
  ],

  hero: {
    pill: { hi: "भारत सरकार · MyGov का स्वयंसेवक कार्यक्रम", en: "Government of India · a MyGov volunteer programme" },
    title: { hi: "MyGov Saathi 2.0", en: "MyGov Saathi 2.0" },
    subtitle: { hi: "किसान भाइयों के लिए पूरी जानकारी", en: "Everything farmers need to know" },
    text: {
      hi: "MyGov Saathi 2.0 भारत सरकार का एक **स्वयंसेवक (volunteer) कार्यक्रम** है, जिसमें आम नागरिक सरकारी योजनाओं और अभियानों की जानकारी लोगों तक पहुँचाते हैं और बदले में **points, प्रमाण-पत्र और नकद इनाम** पाते हैं।",
      en: "MyGov Saathi 2.0 is a **volunteer programme** of the Government of India in which ordinary citizens carry information about government schemes and campaigns to people, and in return earn **points, certificates and cash rewards**.",
    },
    cta: { hi: "saathi.mygov.in पर जुड़ें ↗", en: "Join at saathi.mygov.in ↗" },
    secondary: { hi: "कैसे जुड़ें", en: "How to join" },
    stats: [
      { big: { hi: "₹0", en: "₹0" }, small: { hi: "कोई fees नहीं", en: "No fees" } },
      { big: { hi: "₹2,000–4,000", en: "₹2,000–4,000" }, small: { hi: "हर महीने नकद इनाम", en: "Monthly cash reward" } },
      { big: { hi: "₹50,000", en: "₹50,000" }, small: { hi: "साल में सबसे बड़ा इनाम", en: "Top yearly prize" } },
    ],
  },

  intro: {
    title: { hi: "MyGov Saathi 2.0 क्या है?", en: "What is MyGov Saathi 2.0?" },
    text: {
      hi: "यह कार्यक्रम **MyGov** चलाता है। MyGov, इलेक्ट्रॉनिक्स और सूचना प्रौद्योगिकी मंत्रालय (Ministry of Electronics & Information Technology), भारत सरकार का हिस्सा है। काम बहुत सीधा है। जो व्यक्ति इससे जुड़ता है, उसे **Saathi** कहते हैं। Saathi को दो तरह का काम करना होता है:",
      en: "The programme is run by **MyGov**, part of the Ministry of Electronics & Information Technology, Government of India. The work is simple. Anyone who joins is called a **Saathi**. A Saathi does two kinds of work:",
    },
    ways: [
      { icon: "📱", t: { hi: "Online प्रचार", en: "Online outreach" }, d: { hi: "सरकारी अभियानों की बात Facebook, Instagram, X (Twitter) या LinkedIn पर post करना या video बनाना।", en: "Posting about government campaigns, or making videos, on Facebook, Instagram, X (Twitter) or LinkedIn." } },
      { icon: "🏘️", t: { hi: "गाँव/कस्बे में कार्यक्रम", en: "Village / town events" }, d: { hi: "लोगों को इकट्ठा करके सरकारी योजनाओं की जानकारी देना।", en: "Gathering people and telling them about government schemes." } },
    ],
    after: {
      hi: "इन दोनों कामों के बदले **reward points** मिलते हैं। जितने ज़्यादा points, उतना बड़ा level और उतना बड़ा इनाम।",
      en: "Both kinds of work earn **reward points**. The more points, the higher the level and the bigger the reward.",
    },
    note: { hi: "याद रखें: इससे जुड़ने की कोई fees नहीं है। यह पूरी तरह मुफ़्त है।", en: "Remember: there is no fee to join. It is completely free." },
  },

  why: {
    title: { hi: "किसान भाइयों के लिए यह क्यों काम का है?", en: "Why is it useful for farmers?" },
    text: {
      hi: "किसान पहले से ही वह काम करता है जिसके यहाँ points मिलते हैं — लोगों से मिलना, बात फैलाना और खेती-किसानी की जानकारी बाँटना।",
      en: "Farmers already do the work that earns points here — meeting people, spreading the word and sharing farming knowledge.",
    },
    cards: [
      { icon: "📣", t: { hi: "जानकारी सबसे पहले मिलेगी", en: "Get information first" }, d: { hi: "खेती से जुड़ी सरकारी योजनाएँ (PM-KISAN, मृदा स्वास्थ्य कार्ड, फसल बीमा, जैविक खेती) की सूचना सीधे MyGov से मिलती रहेगी।", en: "News of farm schemes (PM-KISAN, Soil Health Card, crop insurance, organic farming) comes straight from MyGov." } },
      { icon: "🎥", t: { hi: "खेत का काम ही content है", en: "Farm work is the content" }, d: { hi: "ट्रैक्टर, बुवाई, सिंचाई, गोबर की खाद, छत की बागवानी — इनके छोटे video लोग बहुत देखते हैं। यही views points बनते हैं।", en: "Tractors, sowing, irrigation, dung manure, rooftop gardening — people love short videos of these. Those views become points." } },
      { icon: "💰", t: { hi: "नकद इनाम", en: "Cash rewards" }, d: { hi: "हर महीने चुने हुए Saathi को ₹2,000 से ₹4,000 तक मिलते हैं। साल में एक बार सबसे अच्छे काम पर ₹50,000 तक।", en: "Selected Saathis get ₹2,000 to ₹4,000 every month. Once a year, up to ₹50,000 for the best work." } },
      { icon: "🏅", t: { hi: "पहचान", en: "Recognition" }, d: { hi: "MyGov के CEO का पत्र और सरकारी प्रमाण-पत्र (certificate) मिलता है। गाँव और समाज में इसका बड़ा मान है।", en: "A letter from the MyGov CEO and a government certificate — highly respected in the village and community." } },
      { icon: "📲", t: { hi: "कोई लागत नहीं", en: "No cost" }, d: { hi: "न पैसा लगता है, न डिग्री चाहिए। बस एक mobile phone और इंटरनेट चाहिए।", en: "No money and no degree needed. Just a mobile phone and the internet." } },
      { icon: "🌾", t: { hi: "खेती का नुकसान नहीं", en: "No loss to farming" }, d: { hi: "यह पूरे समय का काम नहीं है। खेत के काम के साथ-साथ किया जा सकता है।", en: "It's not a full-time job. It can be done alongside farm work." } },
    ],
    bottom: {
      hi: "सीधी बात — जो किसान भाई पहले से WhatsApp और Facebook चलाते हैं, उनके लिए यह अपनी बात सरकार तक पहुँचाने और साथ में कुछ कमाने का रास्ता है।",
      en: "Simply put — for farmers already on WhatsApp and Facebook, this is a way to take their voice to the government and earn something too.",
    },
  },

  join: {
    title: { hi: "कौन जुड़ सकता है और कैसे जुड़ें?", en: "Who can join, and how?" },
    text: {
      hi: "कोई भी भारतीय नागरिक जुड़ सकता है — किसान, छात्र, शिक्षक, दुकानदार, गृहिणी, कोई भी।",
      en: "Any Indian citizen can join — farmer, student, teacher, shopkeeper, homemaker, anyone.",
    },
    needsTitle: { hi: "जुड़ने के लिए क्या चाहिए", en: "What you need" },
    needs: [
      { icon: "📞", t: { hi: "एक mobile number (जो चालू हो, OTP उसी पर आएगा)", en: "A working mobile number (the OTP comes to it)" } },
      { icon: "✉️", t: { hi: "एक email ID", en: "An email ID" } },
      { icon: "📱", t: { hi: "एक smartphone और इंटरनेट", en: "A smartphone and internet" } },
      { icon: "👍", t: { hi: "कम से कम एक social media account — Facebook, Instagram, X (Twitter) या LinkedIn", en: "At least one social media account — Facebook, Instagram, X (Twitter) or LinkedIn" } },
    ],
    stepsTitle: { hi: "जुड़ने का तरीका", en: "How to sign up" },
    steps: {
      hi: [
        "Phone के browser (Chrome) में खोलें — **saathi.mygov.in**",
        "ऊपर दाईं ओर नीले रंग के **JOIN NOW** बटन पर दबाएँ।",
        "माँगी गई जानकारी भरें — नाम, mobile number, email, राज्य और ज़िला।",
        "Mobile पर आया **OTP** डालकर number पक्का (verify) करें।",
        "अपने social media account के link (profile का पता) form में डालें।",
        "Form जमा (submit) करने पर आपका Saathi account बन जाएगा।",
      ],
      en: [
        "Open **saathi.mygov.in** in your phone's browser (Chrome).",
        "Tap the blue **JOIN NOW** button at the top right.",
        "Fill in the details asked for — name, mobile number, email, state and district.",
        "Enter the **OTP** sent to your mobile to verify the number.",
        "Add the link to your social media account (profile address) in the form.",
        "Submit the form and your Saathi account is created.",
      ],
    },
    after: {
      hi: "Account बनते ही आप **Star Saathi** बन जाते हैं — यानी पहला level। उसके बाद जो काम करेंगे, उसी से points बढ़ेंगे।",
      en: "As soon as your account is created you become a **Star Saathi** — the first level. From then on, your work earns points.",
    },
    note: {
      hi: "अगर form का कोई खाना समझ न आए, तो website पर दिए गए MyGov के सम्पर्क (contact) पेज से पूछ सकते हैं। Form के खाने समय-समय पर बदल सकते हैं, इसलिए website पर जो लिखा हो उसी को सही मानें।",
      en: "If any field in the form is unclear, ask through the MyGov contact page on the website. Form fields can change from time to time, so treat what the website says as correct.",
    },
  },

  points: {
    title: { hi: "Reward Points क्या होते हैं?", en: "What are reward points?" },
    text: {
      hi: "Reward points इस कार्यक्रम के **अंक** हैं — जैसे खेल में रन या गोल बनते हैं, वैसे ही यहाँ काम करने पर points बनते हैं।",
      en: "Reward points are the programme's **score** — just as runs or goals are scored in a game, work here scores points.",
    },
    analogy: {
      hi: "इसे ऐसे समझें — जैसे दूध डेयरी में जमा करने पर पर्ची मिलती है और महीने के अंत में पर्चियों के हिसाब से पैसा मिलता है। Points वही पर्ची हैं।",
      en: "Think of it like this — when you deposit milk at the dairy you get a slip, and at month end you're paid by your slips. Points are those slips.",
    },
    decideTitle: { hi: "Points से तीन चीज़ें तय होती हैं", en: "Points decide three things" },
    decide: [
      { t: { hi: "आपका level", en: "Your level" }, d: { hi: "कुल कितने points जुड़े, उसी से तय होता है कि आप Star, Super या Mega Saathi हैं।", en: "Your total points decide whether you are a Star, Super or Mega Saathi." } },
      { t: { hi: "महीने का इनाम", en: "Monthly reward" }, d: { hi: "हर महीने जिन Saathi ने सबसे ज़्यादा points कमाए, उन्हें नकद इनाम मिलता है।", en: "Each month, the Saathis who earned the most points get a cash reward." } },
      { t: { hi: "प्रमाण-पत्र और सुविधाएँ", en: "Certificates and perks" }, d: { hi: "points और referrals के हिसाब से letter, goodie bag, certificate और बड़े सरकारी कार्यक्रमों के pass मिलते हैं।", en: "Letters, goodie bags, certificates and passes to major government events, based on points and referrals." } },
    ],
    termsTitle: { hi: "दो शब्द जो बार-बार आएँगे", en: "Two words you'll see often" },
    terms: [
      { t: { hi: "Views", en: "Views" }, d: { hi: "आपकी post या video कितने लोगों ने देखी। Facebook/Instagram खुद यह गिनती दिखाते हैं।", en: "How many people saw your post or video. Facebook and Instagram show this count themselves." } },
      { t: { hi: "Referral", en: "Referral" }, d: { hi: "आपके कहने पर कोई और व्यक्ति Saathi बना। एक नया व्यक्ति जोड़ना = एक referral।", en: "Someone became a Saathi on your recommendation. One new person = one referral." } },
    ],
    note: {
      hi: "Points जमा होते रहते हैं, ख़त्म नहीं होते। पर **महीने के इनाम** के लिए सिर्फ़ उसी महीने के points गिने जाते हैं।",
      en: "Points keep adding up and never expire. But for the **monthly reward**, only that month's points count.",
    },
  },

  levels: {
    title: { hi: "तीन Level — Star, Super और Mega Saathi", en: "Three levels — Star, Super and Mega Saathi" },
    text: {
      hi: "Saathi 2.0 में तीन सीढ़ियाँ (levels) हैं। आप किस सीढ़ी पर हैं, यह आपके कुल reward points से तय होता है। नकद इनाम हर महीने उन्हीं को मिलता है जिन्होंने **उस महीने सबसे ज़्यादा points** कमाए।",
      en: "Saathi 2.0 has three steps (levels). Which step you're on is set by your total reward points. The monthly cash reward goes to those who earned **the most points that month**.",
    },
    items: [
      {
        key: "star",
        name: "Star Saathi",
        step: { hi: "पहली सीढ़ी — शुरुआत यहीं से", en: "Step 1 — where you start" },
        range: { hi: "0 – 20,000 points", en: "0 – 20,000 points" },
        reward: { hi: "25 Star Saathi को ₹2,000 प्रत्येक", en: "₹2,000 each to 25 Star Saathis" },
        perks: {
          hi: [
            "**50 referral + 5,000 points** पर — MyGov के CEO का पत्र (letter)",
            "**50 referral + 1,000 points** पर — Goodie Bag (उपहार का थैला)",
            "**300 referral** पर — MyGov का छपा हुआ प्रमाण-पत्र (physical certificate)",
            "**Enthusiast level** पर हर महीने — सबसे ज़्यादा points वाले **25 लोगों** को ₹2,000 प्रत्येक",
          ],
          en: [
            "At **50 referrals + 5,000 points** — a letter from the MyGov CEO",
            "At **50 referrals + 1,000 points** — a goodie bag",
            "At **300 referrals** — a printed MyGov certificate",
            "Every month at the **Enthusiast level** — ₹2,000 each to the **top 25** by points",
          ],
        },
      },
      {
        key: "super",
        name: "Super Saathi",
        step: { hi: "दूसरी सीढ़ी — 20,000 points पार करने पर", en: "Step 2 — after crossing 20,000 points" },
        range: { hi: "20,001 – 1,00,000 points", en: "20,001 – 1,00,000 points" },
        reward: { hi: "20 Super Saathi को ₹3,000 प्रत्येक", en: "₹3,000 each to 20 Super Saathis" },
        perks: {
          hi: [
            "MyGov के चल रहे **Friday Events** में भाग लेने का मौक़ा",
            "MyGov के अभियानों और बाहरी कार्यक्रमों (outdoor events) में बुलावा",
            "सभी Saathi 2.0 meets में शामिल होने का हक़ (आने-जाने का ख़र्च अपना या संस्था का)",
            "**Influencer level** पर हर महीने — सबसे ज़्यादा points वाले **20 लोगों** को ₹3,000 प्रत्येक",
          ],
          en: [
            "A chance to take part in ongoing MyGov **Friday Events**",
            "Invitations to MyGov campaigns and outdoor events",
            "The right to join all Saathi 2.0 meets (travel at own or institution's cost)",
            "Every month at the **Influencer level** — ₹3,000 each to the **top 20** by points",
          ],
        },
      },
      {
        key: "mega",
        name: "Mega Saathi",
        step: { hi: "तीसरी सीढ़ी — 1 लाख points के बाद", en: "Step 3 — after 1 lakh points" },
        range: { hi: "1,00,000 से ऊपर points", en: "Above 1,00,000 points" },
        reward: { hi: "15 Mega Saathi को ₹4,000 प्रत्येक", en: "₹4,000 each to 15 Mega Saathis" },
        perks: {
          hi: [
            "**SWAYAM** platform पर कोई course करने का मौक़ा। Course पूरा करने पर, बिल (invoice) देने पर ₹3,000 तक की राशि वापस (reimbursement) मिलती है।",
            "**स्वतंत्रता दिवस (15 अगस्त)** और **गणतंत्र दिवस (26 जनवरी)** जैसे बड़े सरकारी समारोहों के pass",
            "**Change Maker level** पर हर महीने — सबसे ज़्यादा points वाले **15 लोगों** को ₹4,000 प्रत्येक",
          ],
          en: [
            "A chance to take a course on the **SWAYAM** platform, with up to ₹3,000 reimbursed on completion against an invoice.",
            "Passes to major government ceremonies such as **Independence Day (15 August)** and **Republic Day (26 January)**",
            "Every month at the **Change Maker level** — ₹4,000 each to the **top 15** by points",
          ],
        },
      },
    ],
  },

  earn: {
    title: { hi: "Points कैसे कमाएँ — 2 तरीक़े", en: "How to earn points — 2 ways" },
    social: {
      title: { hi: "तरीक़ा 1 — Social Media पर प्रचार", en: "Way 1 — Social media outreach" },
      tag: "Disseminate Activities",
      text: {
        hi: "यह points कमाने का सबसे आसान रास्ता है। सरकारी अभियान (जैसे *Changemakers of New India / Catalyzing Change*) की बात अपने social media पर फैलाइए। जिन platform पर यह गिना जाता है — **Facebook, X (Twitter), Instagram, LinkedIn**। Points इस बात पर मिलते हैं कि आपकी post या video को **कितने लोगों ने देखा (views)**:",
        en: "This is the easiest way to earn points. Spread word of a government campaign (such as *Changemakers of New India / Catalyzing Change*) on your social media. Platforms that count — **Facebook, X (Twitter), Instagram, LinkedIn**. Points depend on **how many people saw (views)** your post or video:",
      },
      head: { hi: ["आपकी post के views", "मिलने वाले reward points"], en: ["Views on your post", "Reward points earned"] },
      rows: [
        ["100 – 500", 200],
        ["500 – 1,000", 400],
        ["1,000 – 2,000", 800],
        ["2,000 – 5,000", 1500],
        ["5,000 – 1,00,000", 2500],
        ["1,00,000+", 4000],
      ],
      exampleTitle: { hi: "इसका मतलब क्या हुआ?", en: "What does this mean?" },
      example: {
        hi: "मान लीजिए आपने खेत से एक video बनाया जो 1,200 लोगों ने देखा — आपको 800 points मिले। महीने में ऐसी 5 post बन गईं, तो 4,000 points। यानी Star Saathi से Super Saathi बनने में ज़्यादा समय नहीं लगेगा।",
        en: "Say you made a video from your field that 1,200 people watched — you get 800 points. Five such posts in a month make 4,000 points. So moving from Star to Super Saathi won't take long.",
      },
      tip: {
        hi: "ध्यान दें — ज़्यादा views का मतलब बहुत ज़्यादा points नहीं है। 500 views पर 400 points हैं और 5,000 views पर भी 2,500। इसलिए **एक बड़ी post के पीछे भागने से बेहतर है हर हफ़्ते कई छोटी post करना।**",
        en: "Note — more views doesn't mean many more points. 500 views give 400 points, and even 5,000 views give 2,500. So **posting several small posts every week beats chasing one big post.**",
      },
    },
    events: {
      title: { hi: "तरीक़ा 2 — गाँव में कार्यक्रम", en: "Way 2 — Village events" },
      tag: "Physical Events",
      text: {
        hi: "दूसरा रास्ता है लोगों को इकट्ठा करके MyGov के अभियानों और सरकारी योजनाओं की जानकारी देना। जैसे — चौपाल, किसान गोष्ठी, स्कूल में कार्यक्रम, पंचायत भवन में बैठक। यहाँ points इस बात से तय होते हैं कि **कार्यक्रम में कितने लोग आए** (participation count):",
        en: "The second way is to gather people and tell them about MyGov campaigns and government schemes — a chaupal, a farmers' meeting, a school event, a meeting at the panchayat bhavan. Here points depend on **how many people attended** (participation count):",
      },
      head: { hi: ["कार्यक्रम में आए लोग", "मिलने वाले reward points"], en: ["People who attended", "Reward points earned"] },
      rows: [
        [10, 200],
        [20, 400],
        [30, 600],
        [40, 800],
        [50, 1000],
        [75, 1500],
        [100, 2000],
      ],
      rule: { hi: "हिसाब सीधा है — **हर 10 आदमी पर 200 points।**", en: "The maths is simple — **200 points for every 10 people.**" },
      farmer: {
        hi: "**किसान भाइयों के लिए यह आसान है।** गाँव में 50 लोग इकट्ठा करना शहर के मुक़ाबले कहीं सरल है। एक बीज वितरण, एक खाद की दुकान पर बैठक, या रविवार की चौपाल — 1,000 points एक ही दिन में।",
        en: "**This is easy for farmers.** Gathering 50 people in a village is far simpler than in a city. A seed distribution, a meeting at the fertiliser shop or a Sunday chaupal — 1,000 points in a single day.",
      },
      proofTitle: { hi: "कार्यक्रम का सबूत ज़रूर रखें", en: "Always keep proof of the event" },
      proof: {
        hi: ["भीड़ की साफ़ फ़ोटो (जिसमें लोग गिने जा सकें)", "आने वालों की सूची — नाम और गाँव", "कार्यक्रम का छोटा video", "वही फ़ोटो social media पर भी डालें — तब views के points अलग से मिलेंगे"],
        en: ["A clear photo of the crowd (where people can be counted)", "A list of attendees — name and village", "A short video of the event", "Post the same photo on social media too — you'll earn view points separately"],
      },
    },
  },

  prizes: {
    title: { hi: "बड़े इनाम — तिमाही और सालाना", en: "Big prizes — quarterly and yearly" },
    text: {
      hi: "महीने के इनाम के अलावा, प्रचार (disseminate activities) के लिए अलग से बड़े नकद इनाम भी हैं।",
      en: "Besides the monthly reward, there are separate large cash prizes for outreach (disseminate activities).",
    },
    quarterly: {
      title: { hi: "हर तीन महीने पर (Quarterly)", en: "Every three months (Quarterly)" },
      note: { hi: "चुने हुए तीन सबसे अच्छे Saathi को", en: "To the three best Saathis selected" },
      places: ["₹15,000", "₹11,000", "₹8,000"],
    },
    annual: {
      title: { hi: "साल में एक बार (Annually)", en: "Once a year (Annually)" },
      note: { hi: "सबसे अच्छे social media प्रचारक को — साथ में MyGov के कार्यक्रम में बुलावा", en: "To the best social media promoters — plus an invitation to a MyGov event" },
      places: ["₹50,000", "₹30,000", "₹20,000"],
    },
    placeLabels: { hi: ["पहला", "दूसरा", "तीसरा"], en: ["1st", "2nd", "3rd"] },
    bottom: {
      hi: "यानी एक Saathi जो लगातार काम करता रहे, वह साल भर में महीने के इनाम, तिमाही इनाम और सालाना इनाम — तीनों पा सकता है।",
      en: "So a Saathi who keeps working steadily can win all three in a year — monthly, quarterly and yearly prizes.",
    },
  },

  flow: {
    title: { hi: "एक नज़र में पूरा रास्ता", en: "The whole journey at a glance" },
    subtitle: { hi: "काम से points, points से level, और level से इनाम", en: "Work earns points, points earn levels, levels earn rewards" },
    start: { hi: "saathi.mygov.in पर नाम दर्ज करें", en: "Register at saathi.mygov.in" },
    ways: [
      { t: { hi: "Social media पर post करें", en: "Post on social media" }, d: { hi: "कितने लोगों ने देखा (views) · 200 से 4,000 points", en: "How many saw it (views) · 200 to 4,000 points" } },
      { t: { hi: "गाँव में कार्यक्रम करें", en: "Hold a village event" }, d: { hi: "कितने लोग आए (गिनती) · 200 से 2,000 points", en: "How many came (count) · 200 to 2,000 points" } },
    ],
    pool: { hi: "Reward points खाते में जुड़ते जाते हैं", en: "Reward points keep adding up in your account" },
    levels: [
      { t: "Star Saathi", d: { hi: "0 – 20,000 points · 25 लोगों को ₹2,000", en: "0 – 20,000 points · ₹2,000 to 25 people" } },
      { t: "Super Saathi", d: { hi: "20,001 – 1,00,000 · 20 लोगों को ₹3,000", en: "20,001 – 1,00,000 · ₹3,000 to 20 people" } },
      { t: "Mega Saathi", d: { hi: "1,00,000 से ऊपर · 15 लोगों को ₹4,000", en: "Above 1,00,000 · ₹4,000 to 15 people" } },
    ],
    end: { hi: "हर महीने नक़द · CEO का पत्र · certificate · साल में ₹50,000 तक", en: "Monthly cash · CEO's letter · certificate · up to ₹50,000 a year" },
  },

  plan: {
    title: { hi: "किसान भाई इसे कैसे शुरू करें — व्यावहारिक तरीक़ा", en: "How farmers can get started — a practical plan" },
    text: {
      hi: "सबसे बड़ी ग़लती यह होती है कि लोग जुड़ तो जाते हैं, पर काम शुरू नहीं करते। नीचे वह तरीक़ा है जो खेती के काम के साथ-साथ चल सकता है।",
      en: "The biggest mistake is joining but never starting. Here is a routine that fits alongside farm work.",
    },
    blocks: [
      {
        icon: "🗓️",
        t: { hi: "पहला हफ़्ता — तैयारी", en: "First week — preparation" },
        items: {
          hi: ["saathi.mygov.in पर account बनाएँ।", "अपना Facebook और Instagram account ठीक करें — असली नाम, अपनी फ़ोटो, गाँव का नाम।", "MyGov के page को follow करें, ताकि पता चलता रहे कि कौन-सा अभियान चल रहा है।"],
          en: ["Create an account at saathi.mygov.in.", "Tidy up your Facebook and Instagram — real name, your own photo, village name.", "Follow MyGov's page so you know which campaign is running."],
        },
      },
      {
        icon: "🔁",
        t: { hi: "हर हफ़्ते — यह करते रहें", en: "Every week — keep doing this" },
        items: {
          hi: ["**खेत से 2 छोटे video** (1 मिनट से कम) — बुवाई, सिंचाई, निराई, कीट की पहचान, गोबर की खाद बनाना", "**1 post किसी सरकारी योजना पर** — PM-KISAN की किस्त, फसल बीमा की आख़िरी तारीख़, मृदा स्वास्थ्य कार्ड", "Post के साथ MyGov का **hashtag** ज़रूर डालें, और post का link अपने Saathi account में दर्ज करें"],
          en: ["**2 short farm videos** (under 1 minute) — sowing, irrigation, weeding, identifying pests, making dung manure", "**1 post on a government scheme** — a PM-KISAN instalment, crop insurance deadline, Soil Health Card", "Always add the MyGov **hashtag**, and record the post's link in your Saathi account"],
        },
      },
      {
        icon: "🏘️",
        t: { hi: "हर महीने — एक कार्यक्रम", en: "Every month — one event" },
        items: {
          hi: ["गाँव में एक चौपाल या गोष्ठी करें — 30 से 50 लोग बुला लें", "विषय ऐसा रखें जिसमें लोगों का अपना फ़ायदा हो — \"बीमा की तारीख़ निकल रही है\", \"मिट्टी जाँच कैसे कराएँ\"", "फ़ोटो, नाम की सूची और video ज़रूर रखें"],
          en: ["Hold a chaupal or meeting in the village — invite 30 to 50 people", "Pick a topic that benefits people directly — \"the insurance deadline is near\", \"how to get your soil tested\"", "Always keep photos, a list of names and a video"],
        },
      },
      {
        icon: "👀",
        t: { hi: "किस विषय पर लोग सबसे ज़्यादा देखते हैं", en: "What people watch the most" },
        items: {
          hi: ["खेत का असली काम, जो अपने हाथ से करते दिखे", "पैसे की बात — किस फ़सल में कितना लागत और कितनी कमाई", "देसी नुस्खे — नीम का घोल, जीवामृत, मटका खाद", "किसी योजना की आख़िरी तारीख़ की चेतावनी", "अपनी बोली (भोजपुरी, मगही, मैथिली) में बोलें — लोग ज़्यादा देखते हैं"],
          en: ["Real farm work, done with your own hands", "Money talk — cost and earnings of each crop", "Home remedies — neem spray, Jeevamrit, matka manure", "Warnings about a scheme's last date", "Speak in your own dialect (Bhojpuri, Magahi, Maithili) — people watch more"],
        },
      },
    ],
    referral: {
      hi: "**जोड़ने का काम भी ज़रूरी है** — 50 referral पर CEO का पत्र और goodie bag मिलता है। गाँव के 50 नौजवानों को जोड़ना मुश्किल नहीं। समूह (group) बनाकर काम करें — एक-दूसरे की post देखें, तो views भी बढ़ेंगे।",
      en: "**Referring others matters too** — 50 referrals earn the CEO's letter and a goodie bag. Getting 50 village youngsters to join isn't hard. Work as a group — watch each other's posts and views go up too.",
    },
  },

  safety: {
    title: { hi: "ज़रूरी बातें और सावधानियाँ", en: "Important points and cautions" },
    items: [
      { icon: "🚫", t: { hi: "पैसे का कोई लेन-देन नहीं", en: "No money changes hands" }, d: { hi: "Saathi बनने की कोई fees नहीं है। अगर कोई कहे कि \"पैसा दो, Saathi बना देंगे\" या \"points बेच देंगे\" — वह ठग है। MyGov कभी पैसा नहीं माँगता।", en: "There is no fee to become a Saathi. Anyone saying \"pay and we'll make you a Saathi\" or \"we'll sell you points\" is a fraud. MyGov never asks for money." } },
      { icon: "🔐", t: { hi: "OTP किसी को न बताएँ", en: "Never share your OTP" }, d: { hi: "कोई भी सरकारी विभाग फ़ोन पर OTP, बैंक का खाता नम्बर या ATM का PIN नहीं पूछता। कोई पूछे तो फ़ोन काट दें।", en: "No government department asks for an OTP, bank account number or ATM PIN over the phone. If someone asks, hang up." } },
      { icon: "🌐", t: { hi: "सिर्फ़ असली website", en: "Only the real website" }, d: { hi: "सही पता है **saathi.mygov.in**। WhatsApp पर आए किसी अनजान link से account न बनाएँ।", en: "The correct address is **saathi.mygov.in**. Don't sign up through unknown links received on WhatsApp." } },
      { icon: "📰", t: { hi: "ग़लत ख़बर न फैलाएँ", en: "Don't spread false news" }, d: { hi: "जो बात MyGov, कृषि विभाग या सरकारी website पर लिखी हो, वही आगे बढ़ाएँ। झूठी या बिना जाँची ख़बर फैलाने पर account बंद हो सकता है और क़ानूनी परेशानी भी हो सकती है।", en: "Share only what MyGov, the agriculture department or government websites say. Spreading false or unchecked news can get your account closed and cause legal trouble." } },
      { icon: "📁", t: { hi: "सबूत सँभालकर रखें", en: "Keep your proof safe" }, d: { hi: "हर post का link, उसके views का screenshot, और कार्यक्रम की फ़ोटो एक folder में रखें। इनाम की जाँच के समय यही काम आएगा।", en: "Keep every post's link, a screenshot of its views and event photos in one folder. You'll need them when rewards are checked." } },
      { icon: "♻️", t: { hi: "एक ही post बार-बार न डालें", en: "Don't repost the same thing" }, d: { hi: "वही video बार-बार डालने से points नहीं बढ़ते, बल्कि social media उसे दिखाना बंद कर देता है। हर बार नई बात रखें।", en: "Reposting the same video doesn't add points — social media stops showing it. Say something new each time." } },
      { icon: "⏳", t: { hi: "धीरज रखें", en: "Be patient" }, d: { hi: "Points और इनाम की गिनती महीने के अंत में होती है। पहले महीने में इनाम न मिले तो काम बंद न करें — points तो जुड़ ही रहे हैं।", en: "Points and rewards are counted at month end. If you don't win in the first month, don't stop — your points are still adding up." } },
    ],
  },

  footer: {
    note: {
      hi: "यह जानकारी 20 नवम्बर 2026 को MyGov Saathi की website पर दी गई जानकारी के आधार पर बनी है। नियम और राशि सरकार बदल सकती है, इसलिए किसी भी बात पर अमल करने से पहले **saathi.mygov.in** पर एक बार देख लें।",
      en: "This information is based on the MyGov Saathi website as of 20 November 2026. The government may change the rules and amounts, so check **saathi.mygov.in** before acting on anything.",
    },
    preparedBy: { hi: "Prepared By : Engineer Abhinav Rathore", en: "Prepared by: Engineer Abhinav Rathore" },
    back: { hi: "← जनभागीदारी एवं सरकारी अभियान", en: "← Public Participation & Campaigns" },
  },
}
