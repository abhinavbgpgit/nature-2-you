import { SourceList } from "../khet"

// स्रोत: इस लेख की बातें कहाँ से ली गई हैं।
export default function Sources() {
  return (
    <SourceList
      items={[
        { label: "भारत में कीटनाशक प्रदूषण: सेहत और पर्यावरण पर जोखिम (2024 समीक्षा)", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11615616/" },
        { label: "भारत में भूजल और पर्यावरण में कीटनाशक अवशेष (2023 समीक्षा)", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10183316/" },
        { label: "WHO: टिकाऊ जैविक प्रदूषक (POPs) और खाद्य सुरक्षा", href: "https://www.who.int/news-room/questions-and-answers/item/food-safety-persistent-organic-pollutants-(pops)" },
        { label: "ATSDR: एंडोसल्फ़ान पर वैज्ञानिक रिपोर्ट", href: "https://www.atsdr.cdc.gov/toxprofiles/tp41-c2.pdf" },
        { label: "FAO: कीटनाशक प्रतिरोध प्रबंधन के दिशानिर्देश", href: "https://www.fao.org/fileadmin/templates/agphome/documents/Pests_Pesticides/Code/FAO_RMG_Sept_12.pdf" },
        { label: "भारत सरकार: रासायनिक कीटनाशकों की राज्यवार खपत, 2020-21 से 2024-25", href: "https://chemicals.gov.in/sites/default/files/inline-files/Glance-2025_1.pdf" },
      ]}
    />
  )
}
