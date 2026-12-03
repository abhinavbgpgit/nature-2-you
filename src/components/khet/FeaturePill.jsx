// KhetKitab: one short line with a green ✓ in front.
export default function FeaturePill({ children }) {
  return (
    <div className="flex items-center gap-3 bg-surface rounded-card px-4 py-2.5">
      <span className="shrink-0 w-6 h-6 rounded-full bg-leaf text-white grid place-items-center text-sm">✓</span>
      <span className="text-ink font-medium">{children}</span>
    </div>
  )
}
