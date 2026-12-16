import { Link } from "react-router-dom"
import founderPortrait from "../../assets/home/home_hero.png"
// Old photo background — kept for reference, replaced by the animated scene.
// import heroBackground from "../../assets/hero_bg.png"
// import heroBackground from "../../assets/hero1.png"
// Cartoon-style animated scene — kept for reference, replaced by the realistic one.
// import HeroScene from "./HeroScene"
import HeroRealistic from "./HeroRealistic"

export default function Hero({ hero }) {
  return (
    <section className="home-hero home-hero-real relative flex min-h-[calc(100vh-74px)] mt-[74px] items-center overflow-hidden px-5 py-6 lg:px-10">
      {/* <HeroScene /> */}
      <HeroRealistic />
      <div className="relative z-[1] mx-auto grid min-h-[calc(100vh-122px)] w-full max-w-[1200px] grid-cols-1 items-stretch gap-2 md:grid-cols-[0.8fr_1.2fr] md:gap-8">
        <div className="flex min-h-[calc(100vh-122px)] items-end justify-center md:justify-start">
          <img src={founderPortrait} alt="Nature For You के संस्थापक" className="h-[calc(100vh-122px)] max-w-full object-contain object-bottom md:object-left-bottom" />
        </div>
        <div className="home-hero-copy !ml-0 w-full max-w-none animate-[fadeInUp_0.8s_ease_both] text-center">
          <p className="home-hero-badge inline-flex mb-[22px] border border-[#1d5630]/25 rounded-full bg-white/70 px-4 py-[10px] text-[0.8rem] font-bold text-[#1d5630] backdrop-blur animate-[fadeInUp_0.6s_ease_both]">
            {hero.badge}
          </p>
          <h1 className="m-0 mx-auto max-w-[700px] text-[clamp(2.2rem,5vw,4.4rem)] font-black leading-[1.08] text-[#183022] animate-[fadeInUp_0.8s_ease_both]">
            {hero.title}
          </h1>
          {hero.text && <p className="mx-auto mt-5 max-w-[620px] text-base font-medium leading-relaxed text-white drop-shadow-md sm:text-lg">{hero.text}</p>}
          <div className="flex flex-wrap justify-center gap-3 mt-8 animate-[fadeInUp_1s_ease_both]">
            <Link className="primary-btn" to="/natural-farming">
              {hero.learn}
            </Link>
            <Link className="home-hero-outline" to="/farming-model">
              {hero.explore}
            </Link>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
      `}</style>
    </section>
  )
}
