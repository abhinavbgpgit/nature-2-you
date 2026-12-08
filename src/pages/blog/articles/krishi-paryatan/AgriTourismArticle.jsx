import content from "./content.md?raw"
import farmVisit from "../../../../assets/audience/kids.jpg"
import fishPond from "../../../../assets/natural_farming/b_water.jpg"
import farmAnimals from "../../../../assets/natural_farming/e_cow.jpg"
import biharField from "../../../../assets/blog/agritourism/bihar-field.jpg"
import mangoOrchard from "../../../../assets/blog/agritourism/mango-orchard.jpg"
import ruralKitchen from "../../../../assets/blog/agritourism/rural-kitchen.jpg"
import soilLife from "../../../../assets/natural_farming/e_soil.jpg"
import beekeeping from "../../../../assets/farming_modules/beekeeping.jpg"
import { Callout } from "../../../../components/khet"
import Hero from "./Hero"
import { Fragment } from "react"

const articleImages = { farmVisit, fishPond, farmAnimals, biharField, mangoOrchard, ruralKitchen, soilLife, beekeeping }

const inlinePattern = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)|\*\*(.+?)\*\*|\*(.+?)\*/g

function inline(text) {
  const normalized = text.replace(/\\&/g, "&")
  const parts = []
  let last = 0

  for (const match of normalized.matchAll(inlinePattern)) {
    if (match.index > last) parts.push(normalized.slice(last, match.index))
    if (match[1]) {
      parts.push(
        <a key={`${match.index}-link`} href={match[2]} target="_blank" rel="noreferrer" className="text-primary hover:text-primary-dark underline-offset-2 hover:underline">
          {match[1]}
        </a>,
      )
    } else if (match[3]) {
      parts.push(<strong key={`${match.index}-bold`}>{match[3]}</strong>)
    } else {
      parts.push(<em key={`${match.index}-italic`}>{match[4]}</em>)
    }
    last = match.index + match[0].length
  }

  if (last < normalized.length) parts.push(normalized.slice(last))
  return parts
}

function parseMarkdown(markdown) {
  const lines = markdown.replace(/^\uFEFF/, "").split(/\r?\n/)
  const blocks = []
  let mainNumber = 0
  let subNumber = 0
  let i = 0

  while (i < lines.length) {
    const line = lines[i].trim()
    if (!line) { i += 1; continue }

    const heading = line.match(/^(##|###)\s+(.+)$/)
    if (heading) {
      const isMain = heading[1] === "##"
      if (isMain) mainNumber += 1
      else subNumber += 1
      blocks.push({
        type: isMain ? "mainHeading" : "subHeading",
        id: isMain ? `section-${mainNumber}` : `subsection-${subNumber}`,
        number: isMain ? mainNumber : subNumber,
        text: heading[2].replace(/^\*\*(.*)\*\*$/, "$1").replace(/^\d+(?:\.\d+)?\.\s*/, ""),
      })
      i += 1
      continue
    }

    const image = line.match(/^!\[([^\]]+)\]\((\w+)\)$/)
    if (image && articleImages[image[2]]) {
      blocks.push({ type: "image", alt: image[1], src: articleImages[image[2]] })
      i += 1
      continue
    }

    if (/^\|/.test(line)) {
      const rows = []
      while (i < lines.length && /^\s*\|/.test(lines[i])) {
        const cells = lines[i].trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim())
        if (!cells.every((cell) => /^:?-{3,}:?$/.test(cell))) rows.push(cells)
        i += 1
      }
      blocks.push({ type: "table", rows })
      continue
    }

    if (/^(?:[-*]|\d+\.)\s+/.test(line)) {
      const ordered = /^\d+\./.test(line)
      const items = []
      while (i < lines.length && /^(?:[-*]|\d+\.)\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^(?:[-*]|\d+\.)\s+/, ""))
        i += 1
      }
      blocks.push({ type: ordered ? "orderedList" : "unorderedList", items })
      continue
    }

    if (/^---+$/.test(line)) { blocks.push({ type: "rule" }); i += 1; continue }

    const paragraph = [line]
    i += 1
    while (i < lines.length && lines[i].trim() && !/^(?:#{2,3}\s|\||[-*]\s|\d+\.\s|---+$)/.test(lines[i].trim())) {
      paragraph.push(lines[i].trim())
      i += 1
    }
    blocks.push({ type: "paragraph", text: paragraph.join(" ") })
  }

  return blocks
}

const blocks = parseMarkdown(content)
const chapters = []
for (const block of blocks) {
  if (block.type === "mainHeading") {
    chapters.push({ id: block.id, title: block.text, sections: [] })
  } else if (block.type === "subHeading" && chapters.length) {
    chapters[chapters.length - 1].sections.push({ id: block.id, title: block.text.replace(/^\*\*(.*)\*\*$/, "$1") })
  }
}

function MarkdownBlocks() {
  return blocks.map((block, index) => {
    if (block.type === "mainHeading" || block.type === "subHeading") {
      const images = Object.values(articleImages)
      const image = images[(block.number - 1) % images.length]
      const heading = block.type === "mainHeading"
        ? <h2 id={block.id} className="mt-14 mb-5 scroll-mt-28 border-b-4 border-khet-stripe pb-3 text-2xl md:text-3xl font-extrabold leading-snug text-primary-dark ar-watch">{inline(block.text)}</h2>
        : <h3 id={block.id} className="mt-10 mb-4 scroll-mt-28 text-xl md:text-2xl font-bold text-primary-dark ar-watch">{inline(block.text)}</h3>
      return <Fragment key={block.id}>{heading}<figure className="my-6 ar-watch"><img src={image} alt={block.text} loading="lazy" className="w-full max-h-[420px] rounded-card object-cover shadow-card" /></figure></Fragment>
    }
    if (block.type === "paragraph") return <p key={index} className="mb-5 text-base md:text-lg leading-relaxed text-ink ar-watch">{inline(block.text)}</p>
    if (block.type === "image") return <figure key={index} className="my-8 ar-watch"><img src={block.src} alt={block.alt} loading="lazy" className="w-full max-h-[440px] rounded-card object-cover shadow-card" /><figcaption className="mt-2 text-sm text-muted">{block.alt}</figcaption></figure>
    if (block.type === "unorderedList" || block.type === "orderedList") {
      return <ul key={index} className="mb-6 list-disc space-y-2 pl-7 text-base md:text-lg leading-relaxed text-ink ar-watch">
        {block.items.map((item, itemIndex) => <li key={itemIndex}>{inline(item)}</li>)}
      </ul>
    }
    if (block.type === "table") {
      const [header, ...rows] = block.rows
      return <div key={index} className="my-7 overflow-x-auto rounded-card border border-line ar-watch">
        <table className="w-full border-collapse text-left text-sm md:text-base">
          <thead className="bg-story-bg text-primary-dark"><tr>{header.map((cell, cellIndex) => <th key={cellIndex} className="border-b border-line px-4 py-3 font-bold">{inline(cell)}</th>)}</tr></thead>
          <tbody>{rows.map((row, rowIndex) => <tr key={rowIndex} className={rowIndex % 2 ? "bg-surface" : "bg-paper"}>{row.map((cell, cellIndex) => <td key={cellIndex} className="border-b border-line px-4 py-3 align-top text-ink">{inline(cell)}</td>)}</tr>)}</tbody>
        </table>
      </div>
    }
    if (block.type === "rule") return <hr key={index} className="my-8 border-line" />
    return null
  })
}

export default function AgriTourismArticle() {
  return <>
    <Hero />
    <div className="max-w-3xl mx-auto px-4 sm:px-6">
      <Callout type="info" title="इस ब्लॉग में क्या मिलेगा?">
        बिहार में खेती और ग्रामीण जीवन को पर्यटक अनुभव से जोड़ने के तरीके, छोटे खेत के लिए एक नमूना मॉडल, कमाई का केवल उदाहरण समझाने वाला हिसाब और सरकारी सहायता की पात्रता जाँचने के बिंदु।
      </Callout>
      <nav aria-label="ब्लॉग के भाग" className="my-8 rounded-card bg-surface p-5 sm:p-6 ar-watch">
        <p className="mb-4 text-lg font-bold text-primary-dark">इस ब्लॉग में</p>
        <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {chapters.map((chapter) => <li key={chapter.id}>
            <a href={`#${chapter.id}`} className="font-bold leading-relaxed text-ink hover:text-primary">{chapter.title}</a>
            {chapter.sections.length > 0 && <ul className="mt-1 space-y-1 border-l-2 border-line pl-3">
              {chapter.sections.map((section) => <li key={section.id}><a href={`#${section.id}`} className="text-sm leading-relaxed text-muted hover:text-primary">{section.title}</a></li>)}
            </ul>}
          </li>)}
        </ul>
      </nav>
      <MarkdownBlocks />
    </div>
  </>
}
