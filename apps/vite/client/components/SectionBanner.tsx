import { Pointer } from "lucide-react"
import { cn } from "@vibe/ui"

export function SectionBanner({ title, className }: { title: string; className?: string }) {
  return (
    <div className={cn("flex items-center gap-ds-md border-2 border-foreground px-ds-md py-ds-md shadow-[5px_5px_0_var(--foreground)]", className)} data-oid="a222b9c54a" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-background" data-oid="ea950e4a4e" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
        <Pointer className="h-6 w-6 rotate-90" strokeWidth={2.5} data-oid="08dc13824f" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
      </span>
      <h2 className="font-heading text-2xl uppercase leading-none md:text-4xl" data-oid="2731aa7cde" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{title}</h2>
    </div>
  )
}
