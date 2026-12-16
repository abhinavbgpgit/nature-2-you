import { useEffect, useRef, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import farm2homeLogo from "../assets/nature_for_you_logo.png"
import { schemeCategories, schemesMenu } from "../pages/schemes/schemesData"
import { animalsMenu, animalUnits } from "../pages/animals/animalsData"

const headerCopy = {
  en: {
    name: "Nature For You",
    sub: "Natural Farming Movement",
    join: "Join Movement",
    nav: [
      ["Home", "/"],
      ["Earn from Farming", "/farming-model"],
    ],
    naturalFarming: {
      label: "Natural Farming",
      items: [
        ["What is natural farming", "/natural-farming"],
        ["Plant nutrients", "/natural-farming/nutrients"],
        ["Insects & allies", "/natural-farming/keede"],
        ["Common questions", "/natural-farming/faq"],
      ],
    },
    learn: {
      label: "Learn",
      items: [
        ["Videos", "/videos"],
        ["Blog", "/blog"],
        ["Research", "/research"],
        ["Community", "/community"],
      ],
    },
    investor: {
      label: "Investor",
      items: [
        ["CSR Concept", "/investor/csr-concept"],
        ["Model 1", "/investor/model-1"],
      ],
    },
  },
  hi: {
    name: "प्रकृति आप के लिए ",
    sub: "प्राकृतिक खेती आंदोलन",
    join: "आंदोलन से जुड़ें",
    nav: [
      ["होम", "/"],
      ["खेती से कमाई", "/farming-model"],
    ],
    naturalFarming: {
      label: "प्राकृतिक खेती",
      items: [
        ["प्राकृतिक खेती क्या है", "/natural-farming"],
        ["पोषक तत्व", "/natural-farming/nutrients"],
        ["कीट-पतंगे", "/natural-farming/keede"],
        ["सामान्य प्रश्न", "/natural-farming/faq"],
      ],
    },
    learn: {
      label: "सीखें",
      items: [
        ["वीडियो", "/videos"],
        ["ब्लॉग", "/blog"],
        ["रिसर्च", "/research"],
        ["समुदाय", "/community"],
      ],
    },
    investor: {
      label: "निवेशक",
      items: [
        ["CSR Concept", "/investor/csr-concept"],
        ["Model 1", "/investor/model-1"],
      ],
    },
  },
}

// "सबके लिए" menu: one guide page per audience.
const audienceMenus = {
  en: {
    label: "For everyone",
    heading: "Who is it for?",
    items: [
      ["🎒 For school children", "/for/school-kids"],
      ["👩‍🏫 For teachers", "/for/teachers"],
      ["🏙️ For city families", "/for/urban-families"],
    ],
  },
  hi: {
    label: "सबके लिए",
    heading: "किसके लिए है?",
    items: [
      ["🎒 स्कूल के बच्चों के लिए", "/for/school-kids"],
      ["👩‍🏫 शिक्षकों के लिए", "/for/teachers"],
      ["🏙️ शहरी परिवारों के लिए", "/for/urban-families"],
    ],
  },
}

// "जानवर" menu: the six units of the Animal Diversity Model.
const animalsNav = (language) => ({
  label: animalsMenu.label[language],
  heading: animalsMenu.heading[language],
  items: animalUnits.map((u) => [`${u.icon} ${u.title[language]}`, `/animals/${u.slug}`]),
})

// "सरकारी योजनाएँ एवं कार्यक्रम" menu, built from the schemes data.
const schemesNav = (language) => ({
  label: schemesMenu.label[language],
  items: schemeCategories.map((s) => [s.title[language], `/schemes/${s.slug}`]),
})

function NavDropdown({ menu }) {
  const [open, setOpen] = useState(false)
  const closeTimer = useRef(null)
  const wrapperRef = useRef(null)

  function handleMouseEnter() {
    clearTimeout(closeTimer.current)
    setOpen(true)
  }

  function handleMouseLeave() {
    closeTimer.current = setTimeout(() => setOpen(false), 200)
  }

  useEffect(() => {
    function onClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", onClickOutside)
    return () => document.removeEventListener("mousedown", onClickOutside)
  }, [])

  return (
    <div
      className="nav-dropdown-wrapper"
      ref={wrapperRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <span className="nav-link nav-dropdown-trigger">
        {menu.label}
        <span className={`dropdown-arrow ${open ? "open" : ""}`}>▾</span>
      </span>
      {open && (
        <div className="nav-dropdown">
          {menu.heading && <span className="nav-dropdown-heading">{menu.heading}</span>}
          {menu.items.map(([label, to]) => (
            <NavLink
              to={to}
              className={({ isActive }) => `nav-dropdown-item ${isActive ? "selected" : ""}`}
              key={to}
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Header({ language, setLanguage }) {
  const content = headerCopy[language]
  const [home, ...rest] = content.nav

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand">
          {/* logo only; the name stays as the image's alt text for screen readers */}
          <img src={farm2homeLogo} alt={content.name.trim()} />
          <span className="brand-cloud c1" aria-hidden="true" />
          <span className="brand-cloud c2" aria-hidden="true" />
          <span className="brand-cloud c3" aria-hidden="true" />
        </Link>
        <nav className="desktop-nav">
          <NavLink
            to={home[1]}
            end
            className={({ isActive }) => `nav-link ${isActive ? "selected" : ""}`}
          >
            {home[0]}
          </NavLink>
          <NavDropdown menu={content.naturalFarming} />
          {rest.map(([label, to]) => (
            <NavLink
              to={to}
              className={({ isActive }) => `nav-link ${isActive ? "selected" : ""}`}
              key={to}
            >
              {label}
            </NavLink>
          ))}
          <NavDropdown menu={animalsNav(language)} />
          <NavDropdown menu={content.learn} />
          <NavDropdown menu={schemesNav(language)} />
          <NavDropdown menu={audienceMenus[language]} />
          <NavDropdown menu={content.investor} />
        </nav>
        <div className="header-actions">
          <button
            className="language-toggle"
            type="button"
            onClick={() => setLanguage(language === "hi" ? "en" : "hi")}
            aria-label="Toggle website language"
          >
            <span className={language === "en" ? "active" : ""}>EN</span>
            <span className={language === "hi" ? "active" : ""}>हिंदी</span>
          </button>
          <Link className="join-link" to="/community">
            {content.join}
          </Link>
        </div>
      </div>
      <MobileNav
        home={home}
        rest={rest}
        menus={[content.naturalFarming, animalsNav(language), content.learn, schemesNav(language), audienceMenus[language], content.investor]}
      />
    </header>
  )
}

// Phone nav: a swipeable row of links and menu buttons. Tapping a menu button
// opens its sub-links in a panel under the row (the row itself scrolls, so the
// panel can't hang off the button).
function MobileNav({ home, rest, menus }) {
  const [openLabel, setOpenLabel] = useState(null)
  const { pathname } = useLocation()
  const open = menus.find((m) => m.label === openLabel)

  // Close the panel whenever the page changes.
  useEffect(() => setOpenLabel(null), [pathname])

  const isInMenu = (menu) => menu.items.some(([, to]) => pathname === to)

  return (
    <div className="mobile-nav-wrap">
      <nav className="mobile-nav">
        <NavLink to={home[1]} end>
          {home[0]}
        </NavLink>
        {[menus[0], ...rest, ...menus.slice(1)].map((item) =>
          Array.isArray(item) ? (
            <NavLink to={item[1]} key={item[1]}>
              {item[0]}
            </NavLink>
          ) : (
            <button
              type="button"
              className={`mobile-nav-toggle ${isInMenu(item) ? "active" : ""} ${openLabel === item.label ? "open" : ""}`}
              aria-expanded={openLabel === item.label}
              onClick={() => setOpenLabel((cur) => (cur === item.label ? null : item.label))}
              key={item.label}
            >
              {item.label}
              <span aria-hidden="true">▾</span>
            </button>
          ),
        )}
      </nav>
      {open && (
        <div className="mobile-submenu">
          {open.heading && <span className="mobile-submenu-heading">{open.heading}</span>}
          {open.items.map(([label, to]) => (
            <NavLink to={to} end key={to}>
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  )
}
