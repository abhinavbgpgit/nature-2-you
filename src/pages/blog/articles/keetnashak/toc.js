// "इस लेख में" सूची: चार भाग और उनके सेक्शन (छोटे नाम)।
// कोई सेक्शन जोड़ें या हटाएँ, तो यहाँ भी बदलें। `id` वही होना चाहिए जो
// उस सेक्शन की फ़ाइल में <SectionTitle id=…> पर लिखा है।
export const CHAPTERS = [
  {
    id: "bhag-1",
    label: "भाग 1 · समझ",
    title: "दवा पौधे में क्या करती है",
    sections: [
      { id: "kaise", n: 1, title: "दवा पौधे में कैसे जाती है" },
      { id: "teen-dawa", n: 2, title: "तीन आम दवाएँ" },
      { id: "dhona", n: 3, title: "क्या धोने से दवा निकलती है" },
    ],
  },
  {
    id: "bhag-2",
    label: "भाग 2 · असर",
    title: "मिट्टी, पानी और शरीर पर असर",
    sections: [
      { id: "metabolite", n: 4, title: "टूटकर बना नया रसायन" },
      { id: "jamav", n: 5, title: "शरीर में जमाव" },
      { id: "bhujal", n: 6, title: "भूजल तक पहुँच" },
    ],
  },
  {
    id: "bhag-3",
    label: "भाग 3 · जाल",
    title: "दवा, ख़र्च और कर्ज़ का चक्र",
    sections: [
      { id: "upyog", n: 7, title: "भारत में कौन-सी दवा ज़्यादा" },
      { id: "pratirodh", n: 8, title: "दवा बेअसर क्यों लगती है" },
      { id: "karz", n: 9, title: "कर्ज़ का चक्र" },
      { id: "sehat", n: 10, title: "सेहत पर असर" },
    ],
  },
  {
    id: "bhag-4",
    label: "भाग 4 · रास्ता",
    title: "प्राकृतिक खेती और सावधानी",
    sections: [
      { id: "samadhan", n: 11, title: "प्राकृतिक खेती और IPM" },
      { id: "suraksha", n: 12, title: "छिड़काव के समय सावधानी" },
    ],
  },
]
