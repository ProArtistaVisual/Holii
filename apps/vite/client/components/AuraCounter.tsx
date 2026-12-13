import { useEffect, useState } from "react"
import { Flame, Zap } from "lucide-react"
import { nextReward } from "./AuraRewards"

export function AuraCounter({ aura, streak, doneToday }: { aura: number; streak: number; doneToday: boolean }) {
  const [shown, setShown] = useState(false)
  const [bump, setBump] = useState(false)
  const next = nextReward(aura)

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 420)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setBump(true)
    const t = window.setTimeout(() => setBump(false), 450)
    return () => window.clearTimeout(t)
  }, [aura])

  return (
    <a
      href="#premios"
      data-shown={shown}
      data-bump={bump}
      aria-label={`Tienes ${aura} de aura. Ver premios`}
      className="pointer-events-none fixed right-ds-md top-[max(env(safe-area-inset-top),0.75rem)] z-40 flex -translate-y-24 items-center gap-ds-xs rounded-full border-2 border-foreground bg-accent py-ds-xs pl-ds-xs pr-ds-md opacity-0 shadow-[3px_3px_0_var(--foreground)] transition-all duration-300 data-[shown=true]:pointer-events-auto data-[shown=true]:translate-y-0 data-[shown=true]:opacity-100 data-[bump=true]:scale-110" data-oid="dc2b7129c2" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-foreground bg-primary" data-oid="876b226126">
        <Zap className="h-4 w-4" data-oid="145322d7e2" />
      </span>
      <span className="flex flex-col leading-none" data-oid="8cc57c6299">
        <span className="font-display text-xl leading-none" data-oid="5f8d547d02">{aura}</span>
        <span className="font-caption text-[10px] uppercase" data-oid="f93f32f464">{next ? `${next.goal - aura} p/ premio` : "Todo listo"}</span>
      </span>
      <span data-active={doneToday} className="ml-ds-xs flex items-center gap-0.5 rounded-full border-2 border-foreground bg-background px-ds-xs font-display text-base leading-none data-[active=true]:bg-foreground data-[active=true]:text-background" data-oid="6448fbd593">
        <Flame className="h-4 w-4" data-oid="1a09cabcff" />
        <span data-oid="bef63797a8">{streak}</span>
      </span>
    </a>
  )
}
