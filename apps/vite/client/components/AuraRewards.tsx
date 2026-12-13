import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Check, Crown, Lock, Shirt, ShoppingBag, Sticker, Gift } from "lucide-react"
import { toast } from "sonner"
import { SectionBanner } from "./SectionBanner"

const KEY = "holii-rewards-v1"

export const REWARDS = [
  { id: "stickers", goal: 300, name: "Pack de stickers HOLii", note: "Pégalos en el portátil y finge que trabajas en una startup." },
  { id: "tote", goal: 800, name: "Tote “Aura portátil”", note: "Cabe una laptop, tres latas y tu ansiedad." },
  { id: "gorra", goal: 1500, name: "Gorra “Alto rendimiento”", note: "Tapa el sol, la calvicie incipiente y las malas decisiones." },
  { id: "camiseta", goal: 2200, name: "Camiseta “Memeólogo”", note: "Algodón, sarcasmo y una mancha de HOLii opcional." },
  { id: "vip", goal: 3000, name: "Pase VIP HOLii Show + after", note: "Primera fila para ver fracasar a otros en el amor." },
]

export function nextReward(aura: number) {
  return REWARDS.find((r) => r.goal > aura)
}

function loadClaimed(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {}
  } catch {
    return {}
  }
}

function pct(aura: number, goal: number) {
  return `${Math.max(0, Math.min(100, Math.round((aura / goal) * 100)))}%`
}

export function AuraRewards({ aura }: { aura: number }) {
  const ref = useRef<HTMLElement>(null)
  const [claimed, setClaimed] = useState<Record<string, boolean>>(loadClaimed)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const bigY = useTransform(scrollYProgress, [0, 1], ["20%", "-40%"])
  const c1 = useTransform(scrollYProgress, [0, 1], [40, -20])
  const c2 = useTransform(scrollYProgress, [0, 1], [80, -40])
  const c3 = useTransform(scrollYProgress, [0, 1], [120, -60])
  const c4 = useTransform(scrollYProgress, [0, 1], [160, -80])
  const c5 = useTransform(scrollYProgress, [0, 1], [200, -100])

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(claimed))
  }, [claimed])

  const unlockedCount = REWARDS.filter((r) => aura >= r.goal).length
  const next = nextReward(aura)

  const claim = (id: string, name: string) => {
    setClaimed((c) => ({ ...c, [id]: true }))
    toast.success(`${name} reclamado. Muéstralo en el próximo HOLii Show. Qué nivel, parce.`)
  }

  return (
    <section id="premios" ref={ref} className="relative scroll-mt-6 overflow-hidden px-ds-md py-ds-2xl md:px-ds-2xl" data-oid="23f40ab70b" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div style={{ y: bigY }} className="pointer-events-none absolute -right-10 top-0 opacity-20" aria-hidden="true" data-oid="66325cb648" data-oid-style-dynamic="y">
        <p className="font-display text-[45vw] uppercase leading-none text-background md:text-[300px]" data-oid="7d21e6767c">Premios</p>
      </motion.div>

      <div className="relative mx-auto max-w-5xl" data-oid="3b000623c8">
        <SectionBanner title="Premios por aura" className="bg-[hsl(0_100%_87.5%)]" />
        <p className="mt-ds-md max-w-lg font-body text-base" data-oid="9ad91fd81e">Cumple misiones, acumula aura y cámbiala por souvenirs HOLii. No es magia, es memeología con inventario.</p>

        <div className="mt-ds-lg grid grid-cols-3 gap-ds-sm" data-oid="93d71dcbe5">
          <div className="rounded-xl border-2 border-foreground bg-foreground p-ds-sm text-background shadow-[4px_4px_0_var(--background)]" data-oid="3328943bc3">
            <p className="font-caption text-[10px] uppercase opacity-70" data-oid="195ba0ad95">Tu aura</p>
            <p className="font-display text-4xl leading-none text-primary" data-oid="1205b982d8">{aura}</p>
          </div>
          <div className="rounded-xl border-2 border-foreground bg-secondary p-ds-sm shadow-[4px_4px_0_var(--foreground)]" data-oid="d3b42a77f3">
            <p className="font-caption text-[10px] uppercase" data-oid="beac82e7d3">Desbloqueados</p>
            <p className="font-display text-4xl leading-none" data-oid="71057b1be4" data-oid-text-editable="false" data-oid-text-source="expression:367b5a14af9d|text|expression:ac51e130e209">{unlockedCount}/{REWARDS.length}</p>
          </div>
          <div className="rounded-xl border-2 border-foreground bg-accent p-ds-sm shadow-[4px_4px_0_var(--foreground)]" data-oid="0b5cda981b">
            <p className="font-caption text-[10px] uppercase" data-oid="20312e07c3">Te faltan</p>
            <p className="font-display text-4xl leading-none" data-oid="015c1c9ae7">{next ? next.goal - aura : 0}</p>
          </div>
        </div>
        <p className="mt-ds-sm font-label text-sm font-semibold" data-oid="05abcec087">{next ? `Próximo premio: ${next.name}` : "Lo desbloqueaste todo. Tu aura ya tiene aura."}</p>

        <div className="mt-ds-xl flex flex-col gap-ds-lg" data-oid="1bc9d67240">
          <motion.div style={{ y: c1 }} data-oid="1a0fb2cb3d" data-oid-style-dynamic="y">
            <article data-unlocked={aura >= 300} className="group flex -rotate-1 gap-ds-md rounded-xl border-2 border-foreground bg-background p-ds-md shadow-[5px_5px_0_var(--foreground)] data-[unlocked=true]:bg-secondary" data-oid="692c7c8159">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border-2 border-foreground bg-primary" data-oid="e066b7a138"><Sticker className="h-8 w-8" data-oid="be59537ad2" /></span>
              <div className="min-w-0 flex-1" data-oid="782f89897f">
                <div className="flex items-center justify-between gap-ds-sm" data-oid="9a3d0331ca" data-oid-text-editable="false" data-oid-text-source="element:h3|expression:6003d275b98c">
                  <h3 className="font-heading text-lg uppercase leading-tight" data-oid="4f6b542dd4">Pack de stickers HOLii</h3>
                  {aura >= 300 ? <Check className="h-5 w-5 shrink-0" data-oid="b66ae9d067" /> : <Lock className="h-5 w-5 shrink-0" data-oid="5f72fc3976" />}
                </div>
                <p className="mt-ds-xs font-body text-sm text-muted-foreground" data-oid="cf36ed7afd">Pégalos en el portátil y finge que trabajas en una startup.</p>
                <div className="mt-ds-sm h-3 overflow-hidden rounded-full border-2 border-foreground bg-background" data-oid="6061b7cce0">
                  <div className="h-full bg-foreground transition-all duration-700" style={{ width: pct(aura, 300) }} data-oid="9ca58e4479" data-oid-style-dynamic="width" />
                </div>
                <div className="mt-ds-sm flex items-center justify-between gap-ds-sm" data-oid="825c64aedc">
                  <p className="font-display text-2xl leading-none" data-oid="134bee5843">300 aura</p>
                  <button type="button" disabled={aura < 300 || !!claimed.stickers} aria-pressed={!!claimed.stickers} onClick={() => claim("stickers", "Pack de stickers")} className="ds-button ds-button-primary min-h-11 border-2 border-foreground disabled:opacity-50 aria-pressed:bg-accent aria-pressed:opacity-100" data-oid="e6eae052ef">{claimed.stickers ? "Reclamado" : "Reclamar"}</button>
                </div>
              </div>
            </article>
          </motion.div>

          <motion.div style={{ y: c2 }} data-oid="822644fb25" data-oid-style-dynamic="y">
            <article data-unlocked={aura >= 800} className="flex rotate-1 gap-ds-md rounded-xl border-2 border-foreground bg-background p-ds-md shadow-[5px_5px_0_var(--foreground)] data-[unlocked=true]:bg-secondary" data-oid="0d10f1db28">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border-2 border-foreground bg-accent" data-oid="b4a977f7b1"><ShoppingBag className="h-8 w-8" data-oid="39f7881423" /></span>
              <div className="min-w-0 flex-1" data-oid="555b4ee8de">
                <div className="flex items-center justify-between gap-ds-sm" data-oid="e92e0c51af" data-oid-text-editable="false" data-oid-text-source="element:h3|expression:0c264fe48e3d">
                  <h3 className="font-heading text-lg uppercase leading-tight" data-oid="5522342d4b">Tote “Aura portátil”</h3>
                  {aura >= 800 ? <Check className="h-5 w-5 shrink-0" data-oid="282cf79095" /> : <Lock className="h-5 w-5 shrink-0" data-oid="e81570238e" />}
                </div>
                <p className="mt-ds-xs font-body text-sm text-muted-foreground" data-oid="d6a1d6bae6">Cabe una laptop, tres latas y tu ansiedad.</p>
                <div className="mt-ds-sm h-3 overflow-hidden rounded-full border-2 border-foreground bg-background" data-oid="7acce8ef65">
                  <div className="h-full bg-foreground transition-all duration-700" style={{ width: pct(aura, 800) }} data-oid="24d82db112" data-oid-style-dynamic="width" />
                </div>
                <div className="mt-ds-sm flex items-center justify-between gap-ds-sm" data-oid="cbb2181377">
                  <p className="font-display text-2xl leading-none" data-oid="d08d26c278">800 aura</p>
                  <button type="button" disabled={aura < 800 || !!claimed.tote} aria-pressed={!!claimed.tote} onClick={() => claim("tote", "Tote Aura portátil")} className="ds-button ds-button-primary min-h-11 border-2 border-foreground disabled:opacity-50 aria-pressed:bg-accent aria-pressed:opacity-100" data-oid="ccb30b6542">{claimed.tote ? "Reclamado" : "Reclamar"}</button>
                </div>
              </div>
            </article>
          </motion.div>

          <motion.div style={{ y: c3 }} data-oid="13d7120c52" data-oid-style-dynamic="y">
            <article data-unlocked={aura >= 1500} className="flex -rotate-1 gap-ds-md rounded-xl border-2 border-foreground bg-background p-ds-md shadow-[5px_5px_0_var(--foreground)] data-[unlocked=true]:bg-secondary" data-oid="3461acdc7c">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border-2 border-foreground bg-[hsl(0_100%_87.5%)]" data-oid="9655d3d29e"><Gift className="h-8 w-8" data-oid="f155d43969" /></span>
              <div className="min-w-0 flex-1" data-oid="faf0bfe026">
                <div className="flex items-center justify-between gap-ds-sm" data-oid="2448ad7abd" data-oid-text-editable="false" data-oid-text-source="element:h3|expression:a313497647a0">
                  <h3 className="font-heading text-lg uppercase leading-tight" data-oid="693cc2ffeb">Gorra “Alto rendimiento”</h3>
                  {aura >= 1500 ? <Check className="h-5 w-5 shrink-0" data-oid="0fc091afbb" /> : <Lock className="h-5 w-5 shrink-0" data-oid="648d7a686f" />}
                </div>
                <p className="mt-ds-xs font-body text-sm text-muted-foreground" data-oid="02a583139c">Tapa el sol, la calvicie incipiente y las malas decisiones.</p>
                <div className="mt-ds-sm h-3 overflow-hidden rounded-full border-2 border-foreground bg-background" data-oid="d76468dd43">
                  <div className="h-full bg-foreground transition-all duration-700" style={{ width: pct(aura, 1500) }} data-oid="9f7d8b7cb9" data-oid-style-dynamic="width" />
                </div>
                <div className="mt-ds-sm flex items-center justify-between gap-ds-sm" data-oid="dde0c7ea2a">
                  <p className="font-display text-2xl leading-none" data-oid="c09432724e">1500 aura</p>
                  <button type="button" disabled={aura < 1500 || !!claimed.gorra} aria-pressed={!!claimed.gorra} onClick={() => claim("gorra", "Gorra Alto rendimiento")} className="ds-button ds-button-primary min-h-11 border-2 border-foreground disabled:opacity-50 aria-pressed:bg-accent aria-pressed:opacity-100" data-oid="7d9a9d70a7">{claimed.gorra ? "Reclamado" : "Reclamar"}</button>
                </div>
              </div>
            </article>
          </motion.div>

          <motion.div style={{ y: c4 }} data-oid="5cc1d188f3" data-oid-style-dynamic="y">
            <article data-unlocked={aura >= 2200} className="flex rotate-1 gap-ds-md rounded-xl border-2 border-foreground bg-background p-ds-md shadow-[5px_5px_0_var(--foreground)] data-[unlocked=true]:bg-secondary" data-oid="42f16ed13f">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border-2 border-foreground bg-secondary" data-oid="27ee272813"><Shirt className="h-8 w-8" data-oid="386a95a089" /></span>
              <div className="min-w-0 flex-1" data-oid="54fc720185">
                <div className="flex items-center justify-between gap-ds-sm" data-oid="95098cde22" data-oid-text-editable="false" data-oid-text-source="element:h3|expression:21c3fbdea019">
                  <h3 className="font-heading text-lg uppercase leading-tight" data-oid="c75adc418b">Camiseta “Memeólogo”</h3>
                  {aura >= 2200 ? <Check className="h-5 w-5 shrink-0" data-oid="7d7861e16f" /> : <Lock className="h-5 w-5 shrink-0" data-oid="c7eebea0f7" />}
                </div>
                <p className="mt-ds-xs font-body text-sm text-muted-foreground" data-oid="e33b610048">Algodón, sarcasmo y una mancha de HOLii opcional.</p>
                <div className="mt-ds-sm h-3 overflow-hidden rounded-full border-2 border-foreground bg-background" data-oid="73b15cfc71">
                  <div className="h-full bg-foreground transition-all duration-700" style={{ width: pct(aura, 2200) }} data-oid="b281cf02c3" data-oid-style-dynamic="width" />
                </div>
                <div className="mt-ds-sm flex items-center justify-between gap-ds-sm" data-oid="224b8f2011">
                  <p className="font-display text-2xl leading-none" data-oid="4dc4f580c5">2200 aura</p>
                  <button type="button" disabled={aura < 2200 || !!claimed.camiseta} aria-pressed={!!claimed.camiseta} onClick={() => claim("camiseta", "Camiseta Memeólogo")} className="ds-button ds-button-primary min-h-11 border-2 border-foreground disabled:opacity-50 aria-pressed:bg-accent aria-pressed:opacity-100" data-oid="bbe94df2d9">{claimed.camiseta ? "Reclamado" : "Reclamar"}</button>
                </div>
              </div>
            </article>
          </motion.div>

          <motion.div style={{ y: c5 }} data-oid="1053eff00e" data-oid-style-dynamic="y">
            <article data-unlocked={aura >= 3000} className="flex -rotate-1 gap-ds-md rounded-xl border-2 border-foreground bg-foreground p-ds-md text-background shadow-[5px_5px_0_var(--background)]" data-oid="6876f9390b">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border-2 border-background bg-primary text-foreground" data-oid="b1d36e775e"><Crown className="h-8 w-8" data-oid="d03b9b2a81" /></span>
              <div className="min-w-0 flex-1" data-oid="eeb3d2c7f2">
                <div className="flex items-center justify-between gap-ds-sm" data-oid="28f73e9a50" data-oid-text-editable="false" data-oid-text-source="element:h3|expression:fcfbd8d1f8d9">
                  <h3 className="font-heading text-lg uppercase leading-tight" data-oid="8353f4dd61">Pase VIP HOLii Show + after</h3>
                  {aura >= 3000 ? <Check className="h-5 w-5 shrink-0" data-oid="ecb5533e19" /> : <Lock className="h-5 w-5 shrink-0" data-oid="39dfba82b8" />}
                </div>
                <p className="mt-ds-xs font-body text-sm opacity-80" data-oid="828f66503d">Primera fila para ver fracasar a otros en el amor. After party incluido, obvio.</p>
                <div className="mt-ds-sm h-3 overflow-hidden rounded-full border-2 border-background bg-background/20" data-oid="e076552a6c">
                  <div className="h-full bg-primary transition-all duration-700" style={{ width: pct(aura, 3000) }} data-oid="329b3a3f50" data-oid-style-dynamic="width" />
                </div>
                <div className="mt-ds-sm flex items-center justify-between gap-ds-sm" data-oid="4eac82ee13">
                  <p className="font-display text-2xl leading-none" data-oid="6eee3644fc">3000 aura</p>
                  <button type="button" disabled={aura < 3000 || !!claimed.vip} aria-pressed={!!claimed.vip} onClick={() => claim("vip", "Pase VIP")} className="ds-button min-h-11 border-2 border-background bg-accent text-foreground disabled:opacity-50 aria-pressed:bg-secondary aria-pressed:opacity-100" data-oid="efd62c7bff">{claimed.vip ? "Reclamado" : "Reclamar"}</button>
                </div>
              </div>
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
