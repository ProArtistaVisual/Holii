import { useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Check, Flame, RotateCcw, Shuffle, Zap } from "lucide-react"
import { toast } from "sonner"
import { RANKS, rankFor, streakBadge } from "../lib/useAura"
import { SectionBanner } from "./SectionBanner"

const PHRASES = [
  "Hoy no farmeo aura, hoy farmeo ojeras.",
  "Ño, qué boleta. -1000 de aura por cantar en el bus.",
  "Parce, eso estuvo una chimba. +500 de aura.",
  "Estoy mamado, pero con estilo.",
  "Pailas, me dejaron en visto otra vez. Delulu activado.",
  "Mi rizz es como el wifi de TransMilenio: no existe.",
  "De una, parce. Sin leer términos y condiciones.",
  "Main character energy con presupuesto de NPC.",
  "Qué oso, se me chispoteó el audio en el grupo de la familia.",
  "Caminar con una HOLii en la mano: +300 de aura pasiva.",
]

const SLANG = [
  { word: "Farmear aura", meaning: "Hacer cosas para verte épico. Spoiler: no te está saliendo.", className: "bg-primary" },
  { word: "-1000 de aura", meaning: "Lo que perdiste al caerte frente a todo el parche.", className: "bg-[hsl(0_100%_87.5%)]" },
  { word: "Una chimba", meaning: "Algo increíble. Como HOLii. Obvio.", className: "bg-secondary" },
  { word: "Qué oso", meaning: "Vergüenza ajena nivel tu tío bailando reguetón en la novena.", className: "bg-accent" },
  { word: "Pailas", meaning: "Se acabó. Game over. F en el chat.", className: "bg-background" },
  { word: "Delulu", meaning: "Creer que esta vez sí te va a escribir.", className: "bg-primary" },
  { word: "Tilín", meaning: "Bobito pero tierno. Te vimos, no lo niegues.", className: "bg-secondary" },
  { word: "Estar mamado", meaning: "Cansado de todo, como tú desde el lunes a las 7 a.m.", className: "bg-accent" },
]

type Props = {
  aura: number
  done: Record<string, boolean>
  toggleMission: (id: string, value: number) => void
  reset: () => void
  streak: number
  best: number
  doneToday: boolean
  week: { key: string; label: string; active: boolean; isToday: boolean }[]
}

export function AuraFarm({ aura, done, toggleMission, reset, streak, best, doneToday, week }: Props) {
  const badge = streakBadge(streak)
  const ref = useRef<HTMLElement>(null)
  const [phrase, setPhrase] = useState(PHRASES[0])
  const rank = rankFor(aura)
  const nextRank = RANKS.find((r) => r.min > aura)
  const pct = nextRank ? Math.max(4, Math.min(100, (Math.max(aura, 0) / nextRank.min) * 100)) : 100

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const bigX = useTransform(scrollYProgress, [0, 1], ["10%", "-55%"])
  const cardY = useTransform(scrollYProgress, [0, 1], [80, -60])
  const slangY = useTransform(scrollYProgress, [0, 1], [140, -40])

  const mission = (id: string, value: number, label: string) => {
    const on = !done[id]
    toggleMission(id, value)
    if (on && !doneToday) {
      const nextStreak = streak + 1
      const nb = streakBadge(nextStreak)
      toast.success(nb.level > badge.level ? `Racha de ${nextStreak} días. Nuevo badge: ${nb.name}. Qué nivel.` : `Racha de ${nextStreak} ${nextStreak === 1 ? "día" : "días"}. Vuelve mañana o pierdes todo, sin presión.`)
      return
    }
    if (on) toast(value > 0 ? `+${value} de aura: ${label}. Qué nivel, parce.` : `${value} de aura. ${label}. Qué oso.`)
  }

  const shuffle = () => {
    let next = phrase
    while (next === phrase) next = PHRASES[Math.floor(Math.random() * PHRASES.length)]
    setPhrase(next)
  }

  return (
    <section id="aura" ref={ref} className="relative scroll-mt-6 overflow-hidden px-ds-md py-ds-2xl md:px-ds-2xl" data-oid="af39b63149" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div style={{ x: bigX }} className="pointer-events-none absolute left-0 top-ds-xl whitespace-nowrap opacity-20" aria-hidden="true" data-oid="5ad07c5b71" data-oid-style-dynamic="x">
        <p className="font-display text-[40vw] uppercase leading-none text-background md:text-[280px]" data-oid="b25bbbd74c">Aura aura aura</p>
      </motion.div>

      <div className="relative mx-auto max-w-5xl" data-oid="d6a80ba2f9">
        <SectionBanner title="Farmea tu aura" className="bg-accent" />
        <p className="mt-ds-md max-w-lg font-body text-base" data-oid="d294043f1b">Cumple misiones HOLii, sube de rango y deja de ser NPC. Todo queda guardado en tu cel, como las fotos que nunca vas a borrar.</p>

        <div className="mt-ds-xl grid gap-ds-xl md:grid-cols-[1fr_1.1fr] md:items-start" data-oid="73938d3cfd">
          <motion.div style={{ y: cardY }} data-oid="e30a5ff66e" data-oid-style-dynamic="y">
            <div className="-rotate-1 rounded-xl border-2 border-foreground bg-foreground p-ds-lg text-background shadow-[6px_6px_0_var(--background)]" data-oid="94da0ab702">
              <p className="font-caption text-xs uppercase tracking-wider opacity-70" data-oid="d869cc6474">Tu aura actual</p>
              <p className="mt-ds-xs font-display text-8xl leading-none text-primary" data-oid="c714e896ad">{aura}</p>
              <p className="mt-ds-sm font-heading text-xl uppercase" data-oid="36bd6de0eb">{rank.name}</p>
              <p className="mt-ds-xs font-body text-sm opacity-80" data-oid="30b21f1e61">{rank.note}</p>
              <div className="mt-ds-md h-4 overflow-hidden rounded-full border-2 border-background bg-background/20" data-oid="b2a1676bab">
                <div className="h-full rounded-full bg-secondary transition-all duration-700" style={{ width: `${pct}%` }} data-oid="0bf1b1fafa" data-oid-style-dynamic="width" />
              </div>
              <p className="mt-ds-xs font-caption text-xs opacity-70" data-oid="4f041cdb4b">{nextRank ? `Siguiente rango: ${nextRank.name} (${nextRank.min})` : "Rango máximo. Ya puedes dejar de intentarlo."}</p>
              <button type="button" onClick={reset} className="mt-ds-md inline-flex min-h-11 items-center gap-ds-xs rounded-full border-2 border-background px-ds-md font-label text-sm font-semibold active:scale-95" data-oid="0ec87851e3">
                <RotateCcw className="h-4 w-4" data-oid="cb40cc6933" />
                <span data-oid="ab2ad99e68">Reiniciar mi aura (cobarde)</span>
              </button>
            </div>

            <div data-active={doneToday} className="mt-ds-lg rounded-xl border-2 border-foreground bg-accent p-ds-lg shadow-[5px_5px_0_var(--foreground)] data-[active=true]:bg-secondary" data-oid="f2f3690dae">
              <div className="flex items-center gap-ds-md" data-oid="7b31fdf18a">
                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-background shadow-[3px_3px_0_var(--foreground)]" data-oid="0d8e502dd2">
                  <Flame data-active={doneToday} className="h-10 w-10 text-muted-foreground data-[active=true]:fill-warning data-[active=true]:text-destructive" data-oid="ed60457482" />
                  <span className="absolute -bottom-2 -right-2 flex h-9 min-w-9 items-center justify-center rounded-full border-2 border-foreground bg-foreground px-ds-xs font-display text-xl text-background" data-oid="353a4f567d">{streak}</span>
                </div>
                <div className="min-w-0" data-oid="87cb021fc0">
                  <p className="font-caption text-xs uppercase tracking-wider" data-oid="6a819faa75" data-oid-text-editable="false" data-oid-text-source="text|expression:4568f66001bc">Racha diaria · Nivel {badge.level}</p>
                  <p className="font-heading text-xl uppercase leading-tight" data-oid="08735e9365">{badge.name}</p>
                  <p className="mt-ds-xs font-body text-sm text-muted-foreground" data-oid="7da000ccfc">{badge.note}</p>
                </div>
              </div>
              <ol className="mt-ds-md grid grid-cols-7 gap-ds-xs" aria-label="Últimos 7 días" data-oid="6e7eb0ed4b">
                {week.map((d, index) => (
                  <li key={d.key} data-active={d.active} data-today={d.isToday} className="flex flex-col items-center gap-ds-xs rounded-md border-2 border-foreground bg-background py-ds-xs font-caption text-[10px] uppercase data-[active=true]:bg-foreground data-[active=true]:text-background data-[today=true]:ring-2 data-[today=true]:ring-ring" aria-label={`Día ${index + 1}${d.active ? ", completado" : ""}`} data-oid="158e6671eb" data-oid-shared="true" data-oid-instance-targetable="true">
                    <Flame className="h-4 w-4" data-oid="2208a45980" data-oid-shared="true" data-oid-instance-targetable="true" />
                    <span data-oid="8ba91695df" data-oid-shared="true" data-oid-instance-targetable="true">{d.label}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-ds-sm font-label text-sm font-semibold" data-oid="faf9fdc32a">{doneToday ? "Hoy ya sumaste. Vuelve mañana para no romper la racha." : streak > 0 ? "Completa una misión hoy o tu racha muere a medianoche." : "Completa una misión hoy para prender la racha."}</p>
              <p className="mt-ds-xs font-caption text-xs text-muted-foreground" data-oid="0d5b8e69fd">{badge.next ? `Siguiente badge: ${badge.next.name} (${badge.next.min} días) · Mejor racha: ${best}` : `Badge máximo · Mejor racha: ${best}`}</p>
            </div>

            <div className="mt-ds-lg rotate-1 rounded-xl border-2 border-foreground bg-[hsl(0_100%_87.5%)] p-ds-lg shadow-[5px_5px_0_var(--foreground)]" data-oid="4ad2d45043">
              <p className="font-caption text-xs uppercase tracking-wider" data-oid="f2a3f72462">Frase del día</p>
              <p className="mt-ds-sm font-heading text-2xl leading-tight" data-oid="61e6068882">{phrase}</p>
              <button type="button" onClick={shuffle} className="ds-button ds-button-primary mt-ds-md min-h-12 border-2 border-foreground shadow-[3px_3px_0_var(--foreground)] active:translate-x-1 active:translate-y-1 active:shadow-none" data-oid="9e7db54318">
                <Shuffle className="h-4 w-4" data-oid="006243b5e7" />
                <span data-oid="edf5234797">Otra frase, parce</span>
              </button>
            </div>
          </motion.div>

          <div className="flex flex-col gap-ds-sm" data-oid="7c63831a9e">
            <h3 className="font-heading text-2xl uppercase" data-oid="b3914093b0">Misiones de hoy</h3>
            <p className="font-body text-sm text-muted-foreground" data-oid="6abcbbb724">Se reinician cada día a medianoche. Con una sola que completes, tu racha sube.</p>
            <button type="button" aria-pressed={!!done.show} onClick={() => mission("show", 500, "Fuiste a un HOLii Show")} className="flex min-h-16 items-center gap-ds-md rounded-xl border-2 border-foreground bg-background p-ds-md text-left shadow-[4px_4px_0_var(--foreground)] transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none aria-pressed:bg-secondary" data-oid="bcad7408d1">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-accent" data-oid="b83f75bb43">{done.show ? <Check className="h-5 w-5" data-oid="bdcba4242c" /> : <Zap className="h-5 w-5" data-oid="2f887efb64" />}</span>
              <span className="flex-1 font-label text-base font-semibold" data-oid="a6d2496c78">Fui a un HOLii Show y me reí sin pena</span>
              <span className="font-display text-2xl" data-oid="16025649ad">+500</span>
            </button>
            <button type="button" aria-pressed={!!done.calle} onClick={() => mission("calle", 1000, "Saliste en HOLii Preguntas")} className="flex min-h-16 items-center gap-ds-md rounded-xl border-2 border-foreground bg-background p-ds-md text-left shadow-[4px_4px_0_var(--foreground)] transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none aria-pressed:bg-secondary" data-oid="93e2a82b07">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-accent" data-oid="88a8f430b4">{done.calle ? <Check className="h-5 w-5" data-oid="8e741a3496" /> : <Zap className="h-5 w-5" data-oid="68a98e3b31" />}</span>
              <span className="flex-1 font-label text-base font-semibold" data-oid="d409214749">Salí en HOLii Preguntas y respondí algo incómodo</span>
              <span className="font-display text-2xl" data-oid="2cada7d602">+1000</span>
            </button>
            <button type="button" aria-pressed={!!done.merch} onClick={() => mission("merch", 300, "Te compraste merch")} className="flex min-h-16 items-center gap-ds-md rounded-xl border-2 border-foreground bg-background p-ds-md text-left shadow-[4px_4px_0_var(--foreground)] transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none aria-pressed:bg-secondary" data-oid="125089b219">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-accent" data-oid="69f9f35923">{done.merch ? <Check className="h-5 w-5" data-oid="6f7591b21d" /> : <Zap className="h-5 w-5" data-oid="2addb90ebc" />}</span>
              <span className="flex-1 font-label text-base font-semibold" data-oid="bb5889dfa8">Me puse merch HOLii en público</span>
              <span className="font-display text-2xl" data-oid="7631ab69f2">+300</span>
            </button>
            <button type="button" aria-pressed={!!done.fria} onClick={() => mission("fria", 150, "Te tomaste una HOLii bien fría")} className="flex min-h-16 items-center gap-ds-md rounded-xl border-2 border-foreground bg-background p-ds-md text-left shadow-[4px_4px_0_var(--foreground)] transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none aria-pressed:bg-secondary" data-oid="ee4a9c73a6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-accent" data-oid="c61a655697">{done.fria ? <Check className="h-5 w-5" data-oid="80dae2bece" /> : <Zap className="h-5 w-5" data-oid="afec2bfa8e" />}</span>
              <span className="flex-1 font-label text-base font-semibold" data-oid="8241f3070f">Me tomé una HOLii bien fría con el parche</span>
              <span className="font-display text-2xl" data-oid="27bcadb5cf">+150</span>
            </button>
            <button type="button" aria-pressed={!!done.parce} onClick={() => mission("parce", 200, "Dijiste 'parce' en una reunión de trabajo")} className="flex min-h-16 items-center gap-ds-md rounded-xl border-2 border-foreground bg-background p-ds-md text-left shadow-[4px_4px_0_var(--foreground)] transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none aria-pressed:bg-secondary" data-oid="72691f002f">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-accent" data-oid="53dfb3ef1c">{done.parce ? <Check className="h-5 w-5" data-oid="d74f8ebb4a" /> : <Zap className="h-5 w-5" data-oid="0419fe8be3" />}</span>
              <span className="flex-1 font-label text-base font-semibold" data-oid="1995bb5a2a">Dije “parce” en una reunión de Teams</span>
              <span className="font-display text-2xl" data-oid="edb91e7c51">+200</span>
            </button>
            <button type="button" aria-pressed={!!done.meme} onClick={() => mission("meme", -400, "Robaste un meme sin dar créditos")} className="flex min-h-16 items-center gap-ds-md rounded-xl border-2 border-foreground bg-background p-ds-md text-left shadow-[4px_4px_0_var(--foreground)] transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none aria-pressed:bg-[hsl(0_100%_87.5%)]" data-oid="04471f147d">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-destructive text-destructive-foreground" data-oid="a4e566a7d2">{done.meme ? <Check className="h-5 w-5" data-oid="61a65fee96" /> : <Zap className="h-5 w-5" data-oid="79d2d7d31f" />}</span>
              <span className="flex-1 font-label text-base font-semibold" data-oid="2ef41a0740">Robé un meme sin dar créditos</span>
              <span className="font-display text-2xl" data-oid="8b01bd3a3b">-400</span>
            </button>
          </div>
        </div>

        <motion.div style={{ y: slangY }} className="mt-ds-2xl" data-oid="22596e5bd4" data-oid-style-dynamic="y">
          <h3 className="font-display text-6xl uppercase leading-[0.9] text-background [text-shadow:4px_4px_0_var(--foreground)] md:text-8xl" data-oid="1a56c8095e">Diccionario del parche</h3>
          <p className="mt-ds-sm max-w-md font-body text-base" data-oid="a3c8628ce5">Para que tu tía entienda por qué te ríes solo mirando el cel.</p>
          <ul className="mt-ds-lg grid grid-cols-1 gap-ds-md sm:grid-cols-2 lg:grid-cols-4" data-oid="5c956ae107">
            {SLANG.map((s, index) => (
              <li key={s.word} className={`rounded-xl border-2 border-foreground p-ds-md shadow-[4px_4px_0_var(--foreground)] ${index % 2 ? "rotate-1" : "-rotate-1"} ${s.className}`} data-oid="05132e88d4" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-classname-dynamic="true">
                <p className="font-heading text-xl uppercase leading-tight" data-oid="68c10324d6" data-oid-shared="true" data-oid-instance-targetable="true">{s.word}</p>
                <p className="mt-ds-xs font-body text-sm text-muted-foreground" data-oid="28b4613eaa" data-oid-shared="true" data-oid-instance-targetable="true">{s.meaning}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
