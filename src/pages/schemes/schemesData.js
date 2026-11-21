// "सरकारी योजनाएँ एवं कार्यक्रम" — one entry per scheme category.
// Used by the header menu and by the (for now placeholder) /schemes/:slug pages.
export const schemesMenu = {
  label: { hi: "सरकारी योजनाएँ एवं कार्यक्रम", en: "Govt Schemes & Programmes" },
}

export const schemeCategories = [
  {
    slug: "agriculture-welfare",
    icon: "🌾",
    title: { hi: "कृषि एवं किसान कल्याण", en: "Agriculture & Farmer Welfare" },
    summary: { hi: "किसान सम्मान निधि, कृषि विकास योजनाएँ", en: "PM-KISAN, agriculture development schemes" },
  },
  {
    slug: "natural-organic-farming",
    icon: "🌱",
    title: { hi: "प्राकृतिक एवं जैविक खेती", en: "Natural & Organic Farming" },
    summary: { hi: "प्राकृतिक खेती मिशन, जैविक खेती सहायता", en: "Natural Farming Mission, organic farming support" },
  },
  {
    slug: "irrigation-water",
    icon: "💧",
    title: { hi: "सिंचाई एवं जल संरक्षण", en: "Irrigation & Water Conservation" },
    summary: { hi: "सूक्ष्म सिंचाई, जल संरक्षण, तालाब", en: "Micro-irrigation, water conservation, ponds" },
  },
  {
    slug: "farm-energy",
    icon: "⚡",
    title: { hi: "कृषि ऊर्जा", en: "Farm Energy" },
    summary: { hi: "सोलर पंप, PM-KUSUM", en: "Solar pumps, PM-KUSUM" },
  },
  {
    slug: "credit-insurance",
    icon: "🏦",
    title: { hi: "कृषि ऋण एवं बीमा", en: "Farm Credit & Insurance" },
    summary: { hi: "KCC, फसल बीमा, वित्तीय सहायता", en: "KCC, crop insurance, financial support" },
  },
  {
    slug: "bihar-schemes",
    icon: "🏛️",
    title: { hi: "बिहार सरकार की योजनाएँ", en: "Bihar Government Schemes" },
    summary: { hi: "बिहार के किसानों के लिए राज्य स्तरीय योजनाएँ", en: "State-level schemes for Bihar's farmers" },
  },
  {
    slug: "public-participation",
    icon: "🤝",
    title: { hi: "जनभागीदारी एवं सरकारी अभियान", en: "Public Participation & Campaigns" },
    summary: { hi: "MyGov Saathi 2.0, जागरूकता अभियान, नागरिक सहभागिता", en: "MyGov Saathi 2.0, awareness campaigns, citizen participation" },
    // Programmes listed as cards on this category's page.
    programs: [
      {
        to: "/schemes/public-participation/mygov-saathi",
        icon: "🤝",
        tag: { hi: "भारत सरकार · MyGov", en: "Govt of India · MyGov" },
        title: { hi: "MyGov Saathi 2.0", en: "MyGov Saathi 2.0" },
        summary: {
          hi: "सरकारी योजनाओं की जानकारी गाँव-गाँव पहुँचाइए और बदले में points, प्रमाण-पत्र और हर महीने ₹2,000–₹4,000 तक का नकद इनाम पाइए। जुड़ना पूरी तरह मुफ़्त।",
          en: "Spread word of government schemes in your village and earn points, certificates and monthly cash rewards of ₹2,000–₹4,000. Joining is completely free.",
        },
        points: {
          hi: ["कोई fees नहीं", "खेती के साथ-साथ", "साल में ₹50,000 तक"],
          en: ["No fees", "Alongside farming", "Up to ₹50,000 a year"],
        },
      },
    ],
  },
  {
    slug: "training-skills",
    icon: "🎓",
    title: { hi: "प्रशिक्षण एवं कौशल विकास", en: "Training & Skill Development" },
    summary: { hi: "किसान प्रशिक्षण, कृषि उद्यमिता, SWAYAM", en: "Farmer training, agri-entrepreneurship, SWAYAM" },
  },
]

export const findScheme = (slug) => schemeCategories.find((s) => s.slug === slug)
