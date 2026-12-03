import { Link } from "react-router-dom"

// KhetKitab buttons. variant = primary | accent | outline.
// `to` for links inside the site, `href` for outside links.
const variants = {
  primary: "bg-primary hover:bg-primary-dark text-white font-semibold",
  accent: "bg-accent hover:bg-accent-dark text-white font-bold shadow-card",
  outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold",
}

export default function KhetButton({ variant = "primary", to, href, children }) {
  const cls = `inline-flex items-center gap-2 px-6 py-3 rounded-full transition-colors ${variants[variant]}`
  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} className={cls} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}
