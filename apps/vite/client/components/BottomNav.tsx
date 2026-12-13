import { useEffect, useState } from "react"
import { CalendarDays, Home, Play, ShoppingBag, Zap } from "lucide-react"

const IDS = ["inicio", "aura", "videos", "eventos", "tienda"]

export function BottomNav() {
  const [active, setActive] = useState("inicio")

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 px-ds-md pb-[max(env(safe-area-inset-bottom),0.75rem)]" aria-label="Navegación principal" data-oid="327a099d26" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto flex max-w-md items-center justify-between rounded-full border-2 border-foreground bg-background px-ds-sm py-ds-xs shadow-[4px_4px_0_var(--foreground)]" data-oid="e45c2a897d">
        <a href="#inicio" aria-current={active === "inicio" ? "true" : undefined} className="flex min-h-12 min-w-12 flex-col items-center justify-center rounded-full px-ds-sm font-caption text-[10px] text-muted-foreground aria-[current=true]:bg-primary aria-[current=true]:text-foreground" data-oid="2913f2ecec">
          <Home className="h-5 w-5" data-oid="2a30e61dd5" />
          <span data-oid="60fac72c3d">Inicio</span>
        </a>
        <a href="#eventos" aria-current={active === "eventos" ? "true" : undefined} className="flex min-h-12 min-w-12 flex-col items-center justify-center rounded-full px-ds-sm font-caption text-[10px] text-muted-foreground aria-[current=true]:bg-primary aria-[current=true]:text-foreground" data-oid="42c14956cf">
          <CalendarDays className="h-5 w-5" data-oid="e04b63ac48" />
          <span data-oid="ebe3135f72">Eventos</span>
        </a>
        <a href="#aura" aria-current={active === "aura" ? "true" : undefined} aria-label="Farmear aura" className="-mt-8 flex h-16 w-16 items-center justify-center rounded-full border-2 border-foreground bg-accent shadow-[3px_3px_0_var(--foreground)] transition-transform active:scale-90 aria-[current=true]:bg-secondary" data-oid="fa857b38c8">
          <Zap className="h-8 w-8" strokeWidth={2.5} data-oid="5b45d5fd7e" />
        </a>
        <a href="#videos" aria-current={active === "videos" ? "true" : undefined} className="flex min-h-12 min-w-12 flex-col items-center justify-center rounded-full px-ds-sm font-caption text-[10px] text-muted-foreground aria-[current=true]:bg-primary aria-[current=true]:text-foreground" data-oid="cbf592bdd5">
          <Play className="h-5 w-5" data-oid="0435b8058b" />
          <span data-oid="18cde253bc">Videos</span>
        </a>
        <a href="#tienda" aria-current={active === "tienda" ? "true" : undefined} className="flex min-h-12 min-w-12 flex-col items-center justify-center rounded-full px-ds-sm font-caption text-[10px] text-muted-foreground aria-[current=true]:bg-primary aria-[current=true]:text-foreground" data-oid="0eb4487e1d">
          <ShoppingBag className="h-5 w-5" data-oid="fda7904f0a" />
          <span data-oid="7b27a83684">Tienda</span>
        </a>
      </div>
    </nav>
  )
}
