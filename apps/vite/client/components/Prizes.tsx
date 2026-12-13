import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Lock, Unlock } from "lucide-react"
import { SectionBanner } from "./SectionBanner"

const DEADLINE = new Date("2026-12-31T23:59:59").getTime()

function useCountdown() {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(t)
  }, [])
  const diff = Math.max(0, DEADLINE - now)
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
  }
}

function pct(points: number, goal: number) {
  return `${Math.min(100, Math.round((points / goal) * 100))}%`
}

export function Prizes({ points }: { points: number }) {
  const ref = useRef<HTMLElement>(null)
  const { d, h, m, s } = useCountdown()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const bigY = useTransform(scrollYProgress, [0, 1], ["30%", "-40%"])
  const c1 = useTransform(scrollYProgress, [0, 1], [60, -30])
  const c2 = useTransform(scrollYProgress, [0, 1], [110, -50])
  const c3 = useTransform(scrollYProgress, [0, 1], [160, -70])
  const c4 = useTransform(scrollYProgress, [0, 1], [210, -90])

  return (
    <section id="premios" ref={ref} className="relative scroll-mt-6 overflow-hidden px-ds-md py-ds-2xl md:px-ds-2xl" data-oid="e703aef3d7" data-oid-component-root="true">
      <motion.div style={{ y: bigY }} className="pointer-events-none absolute inset-x-0 top-0 z-0 text-center" aria-hidden="true" data-oid="4464bf7424" data-oid-style-dynamic="y">
        <p className="font-display text-[38vw] uppercase leading-none text-background/40 md:text-[300px]" data-oid="7f80532372">2026</p>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-5xl" data-oid="6a01f22a72">
        <SectionBanner title="Premios de fin de año" className="bg-[hsl(0_100%_87.5%)]" />

        <div className="mt-ds-xl rounded-xl border-2 border-foreground bg-foreground p-ds-lg text-background shadow-[6px_6px_0_var(--background)]" data-oid="827fc0f6bf">
          <p className="font-label text-sm font-semibold uppercase" data-oid="ded59134cc">El 31 de diciembre se cierra el chiringuito. Te quedan:</p>
          <div className="mt-ds-md grid grid-cols-4 gap-ds-sm text-center" data-oid="75e18643e5">
            <div className="rounded-lg bg-primary py-ds-sm text-foreground" data-oid="f68c95a65a">
              <p className="font-display text-4xl leading-none md:text-6xl" data-oid="017f89a756">{d}</p>
              <p className="font-caption text-xs uppercase" data-oid="7170decd9d">días</p>
            </div>
            <div className="rounded-lg bg-secondary py-ds-sm text-foreground" data-oid="1356bcb77b">
              <p className="font-display text-4xl leading-none md:text-6xl" data-oid="a56e7e265d">{h}</p>
              <p className="font-caption text-xs uppercase" data-oid="870ec66f12">horas</p>
            </div>
            <div className="rounded-lg bg-accent py-ds-sm text-foreground" data-oid="1beaa222e3">
              <p className="font-display text-4xl leading-none md:text-6xl" data-oid="56c029c02b">{m}</p>
              <p className="font-caption text-xs uppercase" data-oid="5c83b00374">min</p>
            </div>
            <div className="rounded-lg bg-[hsl(0_100%_87.5%)] py-ds-sm text-foreground" data-oid="a105362cc2">
              <p className="font-display text-4xl leading-none md:text-6xl" data-oid="5bb9dd094c">{s}</p>
              <p className="font-caption text-xs uppercase" data-oid="0420f2201d">seg</p>
            </div>
          </div>
          <p className="mt-ds-md font-body text-sm opacity-80" data-oid="8d46127c06" data-oid-text-editable="false" data-oid-text-source="text|expression:819f41f05837|text">Llevas {points} puntos. Los premios se reclaman en enero, cuando ya te hayas recuperado.</p>
        </div>

        <div className="mt-ds-xl grid gap-ds-lg sm:grid-cols-2" data-oid="40a97aed10">
          <motion.div style={{ y: c1 }} data-oid="ee11ac4ec9" data-oid-style-dynamic="y">
            <article data-unlocked={points >= 100} className="group -rotate-2 rounded-xl border-2 border-foreground bg-background p-ds-lg shadow-[5px_5px_0_var(--foreground)] data-[unlocked=true]:bg-secondary" data-oid="520bba8994">
              <div className="flex items-center justify-between" data-oid="1f282015db" data-oid-text-editable="false" data-oid-text-source="element:p|expression:b87c6bb1e98c">
                <p className="font-display text-5xl leading-none" data-oid="0d3d844275">100</p>
                {points >= 100 ? <Unlock className="h-6 w-6" data-oid="8927d0a940" /> : <Lock className="h-6 w-6" data-oid="71184e32bc" />}
              </div>
              <h3 className="mt-ds-sm font-heading text-xl uppercase" data-oid="87a6577825">Pack de stickers</h3>
              <p className="mt-ds-xs font-body text-sm text-muted-foreground" data-oid="e014bda94f">Para pegarlos en el portátil y fingir que tienes personalidad.</p>
              <div className="mt-ds-md h-3 overflow-hidden rounded-full border-2 border-foreground bg-muted" data-oid="5815b5a063">
                <div className="h-full bg-foreground transition-all duration-700" style={{ width: pct(points, 100) }} data-oid="ff199d7d6f" data-oid-style-dynamic="width" />
              </div>
            </article>
          </motion.div>
          <motion.div style={{ y: c2 }} data-oid="7e4cab4f6b" data-oid-style-dynamic="y">
            <article data-unlocked={points >= 300} className="rotate-1 rounded-xl border-2 border-foreground bg-background p-ds-lg shadow-[5px_5px_0_var(--foreground)] data-[unlocked=true]:bg-accent" data-oid="8acaa8f28c">
              <div className="flex items-center justify-between" data-oid="7f433e98ea" data-oid-text-editable="false" data-oid-text-source="element:p|expression:c6a0cbae4893">
                <p className="font-display text-5xl leading-none" data-oid="f3a6b753d8">300</p>
                {points >= 300 ? <Unlock className="h-6 w-6" data-oid="089f5d0e52" /> : <Lock className="h-6 w-6" data-oid="2624a63eb7" />}
              </div>
              <h3 className="mt-ds-sm font-heading text-xl uppercase" data-oid="629fa1ae6e">Gorra HOLii</h3>
              <p className="mt-ds-xs font-body text-sm text-muted-foreground" data-oid="a1cddbd2d3">Tapa el sol, la calvicie incipiente y las malas decisiones.</p>
              <div className="mt-ds-md h-3 overflow-hidden rounded-full border-2 border-foreground bg-muted" data-oid="3ea5facbe1">
                <div className="h-full bg-foreground transition-all duration-700" style={{ width: pct(points, 300) }} data-oid="3f1eb3e92a" data-oid-style-dynamic="width" />
              </div>
            </article>
          </motion.div>
          <motion.div style={{ y: c3 }} data-oid="537d2454fd" data-oid-style-dynamic="y">
            <article data-unlocked={points >= 600} className="rotate-2 rounded-xl border-2 border-foreground bg-background p-ds-lg shadow-[5px_5px_0_var(--foreground)] data-[unlocked=true]:bg-[hsl(0_100%_87.5%)]" data-oid="0c9c1c5469">
              <div className="flex items-center justify-between" data-oid="63bea09e36" data-oid-text-editable="false" data-oid-text-source="element:p|expression:91d63cc16b82">
                <p className="font-display text-5xl leading-none" data-oid="7b2ac6556a">600</p>
                {points >= 600 ? <Unlock className="h-6 w-6" data-oid="ef41039723" /> : <Lock className="h-6 w-6" data-oid="26b4ae14b4" />}
              </div>
              <h3 className="mt-ds-sm font-heading text-xl uppercase" data-oid="c36db6f593">2 boletas HOLii Show</h3>
              <p className="mt-ds-xs font-body text-sm text-muted-foreground" data-oid="7acc2b1ec4">Primera fila. Riesgo alto de que te usen de material para un chiste.</p>
              <div className="mt-ds-md h-3 overflow-hidden rounded-full border-2 border-foreground bg-muted" data-oid="166dcb365a">
                <div className="h-full bg-foreground transition-all duration-700" style={{ width: pct(points, 600) }} data-oid="fbe02f0619" data-oid-style-dynamic="width" />
              </div>
            </article>
          </motion.div>
          <motion.div style={{ y: c4 }} data-oid="3e619b6516" data-oid-style-dynamic="y">
            <article data-unlocked={points >= 1000} className="-rotate-1 rounded-xl border-2 border-foreground bg-foreground p-ds-lg text-background shadow-[5px_5px_0_var(--background)] data-[unlocked=true]:bg-primary data-[unlocked=true]:text-foreground" data-oid="b3a0b77107">
              <div className="flex items-center justify-between" data-oid="63b2b27006" data-oid-text-editable="false" data-oid-text-source="element:p|expression:112d63c3c4a3">
                <p className="font-display text-5xl leading-none" data-oid="80b02143c4">1000</p>
                {points >= 1000 ? <Unlock className="h-6 w-6" data-oid="565d760d2d" /> : <Lock className="h-6 w-6" data-oid="7e27c8dda9" />}
              </div>
              <h3 className="mt-ds-sm font-heading text-xl uppercase" data-oid="5bcb52bd2e">Meet &amp; greet + HOLii gratis un año</h3>
              <p className="mt-ds-xs font-body text-sm opacity-80" data-oid="8b46bebe36">Conoce al equipo y descubre que somos igual de tontos en persona.</p>
              <div className="mt-ds-md h-3 overflow-hidden rounded-full border-2 border-background bg-transparent" data-oid="74e1f0a72d">
                <div className="h-full bg-accent transition-all duration-700" style={{ width: pct(points, 1000) }} data-oid="ab7a1cdc97" data-oid-style-dynamic="width" />
              </div>
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
