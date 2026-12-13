import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion"
import { Pause, Play, RotateCcw, Sparkles, Zap } from "lucide-react"
import { assetPath } from "../lib/assetPath"
import { useCutout } from "../lib/useCutout"

const CAN = assetPath("mercury-attachments/holii-can.png")

const DURATION = 12000
const SCENE_MS = 4000
const ease = [0.16, 1, 0.3, 1] as const

const SUBS = [
  "Esto no es publicidad. Es memeología con presupuesto.",
  "Pepino, sandía y menta. Sí, suena raro. Sí, está buenísima.",
  "Farmear aura con una HOLii en la mano: +500. Fin del comunicado.",
]

export function VideoReel() {
  const ref = useRef<HTMLElement>(null)
  const [playing, setPlaying] = useState(true)
  const [elapsed, setElapsed] = useState(0)
  const can = useCutout(CAN)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const frameScale = useTransform(scrollYProgress, [0, 0.45], [0.86, 1])
  const frameRotate = useTransform(scrollYProgress, [0, 0.45], [-5, 0])
  const titleX = useTransform(scrollYProgress, [0, 1], [80, -120])

  useEffect(() => {
    if (!playing) return
    const start = performance.now() - elapsed
    let raf = 0
    const tick = (t: number) => {
      setElapsed((t - start) % DURATION)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing])

  const scene = Math.floor(elapsed / SCENE_MS) % 3
  const secs = Math.floor(elapsed / 1000)

  return (
    <section id="videos" ref={ref} className="relative scroll-mt-6 px-ds-md py-ds-2xl md:px-ds-2xl" data-oid="75e14fe508" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-5xl" data-oid="ca92c346c5">
        <motion.div style={{ x: titleX }} data-oid="1544c7e018" data-oid-style-dynamic="x">
          <h2 className="font-display text-7xl uppercase leading-none text-background [text-shadow:4px_4px_0_var(--foreground)] md:text-9xl" data-oid="0d4ebea48b">HOLii TV</h2>
        </motion.div>
        <p className="mt-ds-sm max-w-md font-body text-base" data-oid="0960444344">Nuestro reel oficial. Lo hicimos con la misma seriedad con la que tú lees los términos y condiciones.</p>

        <motion.div style={{ scale: frameScale, rotate: frameRotate }} className="mt-ds-lg" data-oid="baa2d87f1d" data-oid-style-dynamic="scale,rotate">
          <div className="overflow-hidden rounded-xl border-2 border-foreground bg-foreground shadow-[8px_8px_0_var(--foreground)]" data-oid="0c01b6798a">
            <div className="flex items-center gap-ds-sm px-ds-md py-ds-sm" data-oid="2b9e700864">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary" data-oid="48315dafd0">
                <Sparkles className="h-5 w-5 text-foreground" data-oid="3ef847485c" />
              </span>
              <div className="min-w-0" data-oid="c29ed8623a">
                <p className="truncate font-label text-sm font-semibold text-background" data-oid="3aeb589318">HOLii · Reel de la memeología</p>
                <p className="font-caption text-xs text-background/70" data-oid="c76daa1a19">Holii</p>
              </div>
            </div>

            <div className="relative aspect-[9/12] overflow-hidden bg-primary sm:aspect-video" data-oid="3dab0e8c10" data-oid-text-editable="false">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--foreground)_1px,transparent_1.4px)] bg-[length:12px_12px] opacity-15" data-oid="968aa2498e" />
              <AnimatePresence mode="wait">
                {scene === 0 && (
                  <motion.div key="s0" className="absolute inset-0 flex items-center justify-center p-ds-lg" initial={{ opacity: 0, scale: 1.4 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7, rotate: -8 }} transition={{ duration: 0.6, ease }} data-oid="f9a5cb9c9d">
                    <motion.img src={assetPath("mercury-attachments/holii-logo-hand.png")} alt="" className="w-full max-w-lg" animate={playing ? { rotate: [-3, 3, -3] } : {}} transition={{ repeat: Infinity, duration: 0.9 }} data-oid="e2176319cb" />
                  </motion.div>
                )}
                {scene === 1 && (
                  <motion.div key="s1" className="absolute inset-0 flex items-center justify-center bg-secondary" initial={{ opacity: 0, x: "100%" }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: "-100%" }} transition={{ duration: 0.6, ease }} data-oid="ac936a0fb8">
                    <p className="pointer-events-none absolute font-display text-[30vw] uppercase leading-none text-background sm:text-[180px]" data-oid="40a1137e61">HOLii</p>
                    <motion.img src={can.src} alt="" className="relative h-4/5 saturate-[1.2] drop-shadow-[6px_6px_0_var(--foreground)]" animate={playing ? { rotate: [-14, 10, -14], y: [0, -16, 0] } : {}} transition={{ repeat: Infinity, duration: 1.6 }} data-oid="7bae22f15e" />
                  </motion.div>
                )}
                {scene === 2 && (
                  <motion.div key="s2" className="absolute inset-0 flex flex-col items-center justify-center gap-ds-md bg-accent p-ds-lg text-center" initial={{ opacity: 0, y: "100%" }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 1.3 }} transition={{ duration: 0.6, ease }} data-oid="92d14c1778">
                    <motion.div animate={playing ? { rotate: 360 } : {}} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} className="w-24" data-oid="70452b6e96">
                      <Zap className="h-24 w-24 fill-background" strokeWidth={2} data-oid="e43f8c9d2e" />
                    </motion.div>
                    <p className="font-display text-5xl uppercase leading-[0.9] md:text-7xl" data-oid="b734f5d5c3">Alto rendimiento en estupideces</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-x-0 bottom-ds-md flex justify-center px-ds-md" data-oid="b1993cde0a">
                <p className="rounded-md bg-foreground/85 px-ds-sm py-ds-xs text-center font-label text-sm font-semibold text-background" data-oid="7bb34ce6da">{SUBS[scene]}</p>
              </div>

              {!playing && (
                <button type="button" onClick={() => setPlaying(true)} aria-label="Reproducir" className="absolute inset-0 m-auto flex h-20 w-28 items-center justify-center rounded-2xl bg-destructive text-background shadow-lg transition-transform active:scale-90" data-oid="abde10cee6">
                  <Play className="h-10 w-10 fill-current" data-oid="b1810e47d5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-ds-sm px-ds-md py-ds-sm" data-oid="91c5524a95">
              <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pausar" : "Reproducir"} className="flex h-11 w-11 items-center justify-center rounded-full bg-background text-foreground active:scale-90" data-oid="6ef1051154">
                {playing ? <Pause className="h-5 w-5" data-oid="810559d666" /> : <Play className="h-5 w-5" data-oid="b19d244d9a" />}
              </button>
              <button type="button" onClick={() => setElapsed(0)} aria-label="Reiniciar" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-background text-background active:scale-90" data-oid="8e8dde7a7b">
                <RotateCcw className="h-4 w-4" data-oid="9845d2b28b" />
              </button>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-background/25" data-oid="255d99d1f4">
                <div className="h-full bg-primary" style={{ width: `${(elapsed / DURATION) * 100}%` }} data-oid="f4f6dadb7d" data-oid-style-dynamic="width" />
              </div>
              <span className="font-caption text-xs text-background" data-oid="d7ada6b5e7" data-oid-text-editable="false" data-oid-text-source="text|expression:b5a6e50871b3|text">0:{String(secs).padStart(2, "0")} / 0:12</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
