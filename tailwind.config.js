/** @type {import('tailwindcss').Config} */
// KhetKitab theme (खेतकिताब थीम): tokens from the theme spec. Use only these
// names (bg-primary, text-accent, bg-warn-bg …) in new code, never raw hex.
// Font: same as the rest of the site (Noto Sans Devanagari + Inter, loaded in
// src/index.css). The theme's Mukta/Poppins are deliberately NOT used.
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#0F8B7E", dark: "#0B6B61", light: "#2BB3A0" },
        leaf: { DEFAULT: "#1F9D6B", dark: "#17805A" },
        accent: { DEFAULT: "#F28C28", dark: "#D9731A" },
        danger: "#E23B4E",
        ink: "#1F2937",
        muted: "#6B7280",
        paper: "#FFFFFF",
        surface: "#F6F8FA",
        line: "#E5E7EB",
        warn: { bg: "#FDECEC", border: "#F5B5BC" },
        tip: { bg: "#FFF4E3", border: "#F7C98B" },
        info: { bg: "#E9F1FC", border: "#B7CDEE" },
        story: { bg: "#EEF7F5" },
      },
      borderRadius: { card: "14px" },
      boxShadow: { card: "0 2px 10px rgba(15,139,126,0.08)" },
      backgroundImage: {
        "khet-stripe": "linear-gradient(90deg,#1F9D6B 0%,#F5C542 50%,#F28C28 100%)",
        "khet-band": "linear-gradient(90deg,#0B6B61 0%,#2BB3A0 100%)",
      },
      // Gentle motion for flat illustrations (dot travelling along a path, drop falling).
      keyframes: {
        "khet-along": {
          "0%": { offsetDistance: "0%", opacity: "0" },
          "10%, 85%": { opacity: "1" },
          "100%": { offsetDistance: "100%", opacity: "0" },
        },
        "khet-drop": {
          "0%": { transform: "translateY(-14px)", opacity: "0" },
          "30%": { opacity: "1" },
          "100%": { transform: "translateY(22px)", opacity: "0" },
        },
        "khet-sway": {
          "0%, 100%": { transform: "rotate(-2.5deg)" },
          "50%": { transform: "rotate(2.5deg)" },
        },
      },
      animation: {
        "khet-along": "khet-along 4s linear infinite",
        "khet-drop": "khet-drop 2.4s ease-in infinite",
        "khet-sway": "khet-sway 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}
