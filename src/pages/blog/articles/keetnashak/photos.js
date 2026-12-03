// Photos used inside the keetnashak article, all from Wikimedia Commons under
// free licences. `credit` and `href` show the author, licence and source.
// (The card photo for the blog list is set in blogData.js.)
import mahu from "../../../../assets/blog/keetnashak/mahu.jpg"
import ladyBeetle from "../../../../assets/blog/keetnashak/lady-beetle.jpg"
import antarfasal from "../../../../assets/blog/keetnashak/antarfasal.jpg"
import handpump from "../../../../assets/blog/keetnashak/handpump.jpg"
import sabziDhona from "../../../../assets/blog/keetnashak/sabzi-dhona.jpg"

const commons = (file) => `https://commons.wikimedia.org/wiki/File:${file}`

export const PHOTOS = {
  mahu: {
    src: mahu,
    alt: "मक्के की पत्ती पर बैठे हरे माहू (एफिड)",
    credit: "GeorgJander · CC BY-SA 4.0",
    href: commons("Corn_leaf_aphids_(Rhopalosiphum_maidis)_on_maize_(Zea_mays).jpg"),
  },
  ladyBeetle: {
    src: ladyBeetle,
    alt: "लेडी बीटल का बच्चा तने पर बैठे माहू खा रहा है",
    credit: "Gilles San Martin · CC BY-SA 2.0",
    href: commons("Coccinella_septempunctata,_larva_eating_aphids.jpg"),
  },
  antarfasal: {
    src: antarfasal,
    alt: "नारियल के पेड़ों के बीच गेंदे की फ़सल",
    credit: "Ezhuttukari · CC BY-SA 3.0",
    href: commons("Intercropping_coconut_n_Tagetes_erecta.jpg"),
  },
  handpump: {
    src: handpump,
    alt: "राजस्थान के गाँव में एक हैंडपंप",
    credit: "Deccantrap · CC BY-SA 3.0",
    href: commons("Hand_pump_in_Rajasthan,_India.jpg"),
  },
  dhona: {
    src: sabziDhona,
    alt: "छलनी में हरी सब्ज़ी धोते हुए हाथ",
    credit: "Jagaesar · CC BY-SA 4.0",
    href: commons("Washing_vegetables.jpg"),
  },
}
