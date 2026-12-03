import { REVEAL } from "./reveal"

// KhetKitab: one photo with a plain caption and its credit (author · licence, linked to the source).
// `photo` = { src, alt, credit, href }.
export default function KhetFigure({ photo, caption, wide = false }) {
  return (
    <figure className={`my-6 ${REVEAL}`}>
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        className={`w-full object-cover rounded-card shadow-card ${wide ? "aspect-video" : "aspect-[4/3]"}`}
      />
      <figcaption className="mt-2">
        {caption && <span className="block text-ink font-medium leading-relaxed">{caption}</span>}
        <a href={photo.href} target="_blank" rel="noreferrer" className="text-muted text-xs hover:underline">
          📷 {photo.credit}
        </a>
      </figcaption>
    </figure>
  )
}
