import { cn } from "@vibe/ui"

const teeth = Array.from({ length: 21 }, (_, i) => {
  const a = (i / 21) * Math.PI * 2
  const a2 = ((i + 0.5) / 21) * Math.PI * 2
  return `${50 + Math.cos(a) * 48},${50 + Math.sin(a) * 48} ${50 + Math.cos(a2) * 42},${50 + Math.sin(a2) * 42}`
}).join(" ")

export function BottleCap({ className, fill = "var(--secondary)" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("block", className)} aria-hidden="true" data-oid="c3f7103739" data-oid-component-root="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true">
      <polygon points={teeth} fill={fill} stroke="var(--foreground)" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="var(--foreground)" strokeWidth="3" />
      <path d="M40 36v28M60 36v28M40 50h20" stroke="var(--foreground)" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}
