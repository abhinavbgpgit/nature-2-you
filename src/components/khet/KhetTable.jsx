import { REVEAL } from "./reveal"

// KhetKitab: table with a green header. `highlightCol` shows that column in
// red (for "बचें" type things). Scrolls sideways on phones.
export default function KhetTable({ head, rows, highlightCol }) {
  return (
    <div className={`overflow-x-auto rounded-card border border-line my-5 ${REVEAL}`}>
      <table className="w-full min-w-[480px] text-left text-base">
        <thead className="bg-leaf text-white">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-line even:bg-surface align-top">
              {r.map((c, j) => (
                <td
                  key={j}
                  className={`px-4 py-3 leading-relaxed ${j === 0 ? "font-semibold" : ""} ${j === highlightCol ? "text-danger font-semibold" : ""}`}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
