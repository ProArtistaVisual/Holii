import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowDown, Sparkles, Zap } from "lucide-react"
import { assetPath } from "../lib/assetPath"
import { useCutout } from "../lib/useCutout"

const ease = [0.16, 1, 0.3, 1] as const
const CAN = assetPath("mercury-attachments/holii-can.png")

export function Hero({ aura }: { aura: number }) {
  const ref = useRef<HTMLElement>(null)
  const [isDesktop, setIsDesktop] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)")
    const update = () => setIsDesktop(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])
  const can = useCutout(CAN)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const logoY = useTransform(scrollYProgress, [0, 1], [0, -160])
  const logoScale = useTransform(scrollYProgress, [0, 1], [1, 0.8])
  const word1X = useTransform(scrollYProgress, [0, 1], [0, -220])
  const word2X = useTransform(scrollYProgress, [0, 1], [0, 220])
  const canY = useTransform(scrollYProgress, [0, 1], [0, 260])
  const canRotate = useTransform(scrollYProgress, [0, 1], [10, -24])
  const p1Y = useTransform(scrollYProgress, [0, 1], [0, -260])
  const p2Y = useTransform(scrollYProgress, [0, 1], isDesktop ? [0, -420] : [0, -180])
  const p2X = useTransform(scrollYProgress, [0, 1], isDesktop ? [0, 80] : [0, -24])
  const p2S = useTransform(scrollYProgress, [0, 1], isDesktop ? [1, 1.25] : [1, 1.12])
  const p3Y = useTransform(scrollYProgress, [0, 1], [0, -380])
  const p1R = useTransform(scrollYProgress, [0, 1], [-8, -22])
  const p2R = useTransform(scrollYProgress, [0, 1], [6, -16])
  const p3R = useTransform(scrollYProgress, [0, 1], [-4, 12])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section id="inicio" ref={ref} className="relative min-h-[100svh] overflow-hidden px-ds-lg pb-32 pt-16 md:px-ds-2xl md:pt-ds-2xl" data-oid="2e84f45c16" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="relative z-20 mx-auto flex max-w-5xl items-center justify-between" data-oid="4463f88727">
        <span className="rounded-full border-2 border-foreground bg-background px-ds-md py-ds-xs font-heading text-sm uppercase" data-oid="50fbe64c09">HOLii · Aura Club</span>
        <a href="#aura" className="inline-flex items-center gap-ds-xs rounded-full border-2 border-foreground bg-accent px-ds-md py-ds-xs font-label text-sm font-semibold shadow-[3px_3px_0_var(--foreground)]" data-oid="0a9355a8ce">
          <Zap className="h-4 w-4" data-oid="11aed7ab68" />
          <span data-oid="78bbdbf8c7" data-oid-text-editable="false" data-oid-text-source="expression:2c2a89c1c45d|text">{aura} aura</span>
        </a>
      </div>

      <motion.div style={{ y: p1Y, rotate: p1R }} className="pointer-events-none absolute left-[3%] top-[44%] z-10 w-24 md:left-[4%] md:w-36" data-oid="bf263b7137" data-oid-style-dynamic="y,rotate">
        <img src={assetPath("mercury-stock/adobe-stock-289030769-4993e0132c31.jpg")} alt="" className="aspect-[3/4] w-full rounded-lg border-2 border-foreground bg-accent object-cover shadow-[4px_4px_0_var(--foreground)]" onError={(e) => { e.currentTarget.hidden = true }} data-oid="489f87213d" />
        <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-foreground bg-secondary px-ds-sm font-caption text-[10px] uppercase" data-oid="b617993990">+9999 aura</span>
      </motion.div>
      <motion.div style={{ y: p2Y, x: p2X, rotate: p2R, scale: p2S }} className="pointer-events-none absolute bottom-2 left-[2%] z-[5] w-32 sm:w-40 md:bottom-auto md:left-auto md:right-[2%] md:top-[8%] md:w-96" data-oid="439a1ee64e" data-oid-style-dynamic="y,x,rotate,scale">
        <motion.div initial={{ opacity: 0, y: 80, rotate: 18 }} animate={{ opacity: 1, y: [0, -14, 0], rotate: [6, -3, 6] }} transition={{ opacity: { duration: 0.8 }, y: { repeat: Infinity, duration: 3.4, ease: "easeInOut" }, rotate: { repeat: Infinity, duration: 4.2, ease: "easeInOut" } }} data-oid="db5e43dfff">
          <div className="relative rounded-xl border-2 border-foreground bg-[linear-gradient(135deg,var(--accent),var(--secondary)_50%,var(--primary))] p-ds-xs shadow-[6px_6px_0_var(--foreground)] md:p-ds-sm" data-oid="1dab61a4d5">
            <span className="absolute -top-3 left-ds-sm z-10 inline-flex items-center gap-ds-xs whitespace-nowrap rounded-full border-2 border-foreground bg-background px-ds-sm font-caption text-[9px] uppercase md:-top-4 md:text-xs" data-oid="5795c40e95">
              <span className="h-2 w-2 animate-pulse rounded-full bg-destructive" data-oid="0583a84cef" />
              En vivo · La Mano
            </span>
            <span className="absolute -bottom-3 -right-2 z-10 rotate-6 whitespace-nowrap rounded-full border-2 border-foreground bg-accent px-ds-sm font-heading text-[9px] uppercase md:-bottom-4 md:text-xs" data-oid="30b8b412e0">+500 aura</span>
            <div className="overflow-hidden rounded-lg border-2 border-foreground bg-muted" data-oid="58a40a4c2e">
          <video
            src={assetPath("mercury-assets/urn_aaid_sc_US_2621923c-158d-432c-8707-ad5061baf862-anima_este_personaje_con_movimie_418643_vIz.mp4")}
            poster={assetPath("mercury-attachments/holii-mano-mascota.png")}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="Mascota HOLii animada: la mano"
            className="block h-auto w-full object-contain" data-oid="c875676243"
          />
            </div>
          </div>
        </motion.div>
      </motion.div>
      <motion.div style={{ y: p3Y, rotate: p3R }} className="pointer-events-none absolute bottom-[18%] right-[6%] z-10 hidden w-36 md:block" data-oid="202c701ddd" data-oid-style-dynamic="y,rotate">
        <img src={assetPath("mercury-stock/adobe-stock-410123152-70b26c8e5c43.jpg")} alt="" className="aspect-[4/5] w-full rounded-lg border-2 border-foreground bg-secondary object-cover shadow-[4px_4px_0_var(--foreground)]" onError={(e) => { e.currentTarget.hidden = true }} data-oid="863c2a4137" />
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-foreground bg-accent px-ds-sm font-caption text-[10px] uppercase" data-oid="20f2f30a22">Tilín certificado</span>
      </motion.div>

      <div className="relative z-10 mx-auto mt-ds-xl max-w-5xl md:grid md:grid-cols-[1.2fr_1fr] md:items-center md:gap-ds-xl" data-oid="4ce871d9f1">
        <div data-oid="0d2a343561">
          <motion.div
            style={{ y: logoY, scale: logoScale }}
            initial={{ opacity: 0, rotate: -4 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease }}
            className="origin-left" data-oid="d1dd79843d" data-oid-style-dynamic="y,scale"
          >
            <img src={assetPath("mercury-attachments/holii-logo-hand.png")} alt="HOLii" className="w-full max-w-md rounded-xl border-2 border-foreground shadow-[6px_6px_0_var(--foreground)]" data-oid="91c137002e" />
          </motion.div>

          <div className="mt-ds-lg overflow-visible" data-oid="213e3d0547">
            <motion.div style={{ x: word1X }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.15, ease }} data-oid="f61777b448" data-oid-style-dynamic="x">
              <h1 className="font-display text-[21vw] uppercase leading-[0.85] text-foreground [text-shadow:5px_5px_0_var(--background)] md:text-[150px]" data-oid="e43bb4c817">Farmea aura</h1>
            </motion.div>
            <motion.div style={{ x: word2X }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.3, ease }} data-oid="f23f107cee" data-oid-style-dynamic="x">
              <p className="font-display text-[21vw] uppercase leading-[0.85] text-background [text-shadow:5px_5px_0_var(--foreground)] md:text-[150px]" data-oid="5f4bdc1ba3">pierde dignidad</p>
            </motion.div>
          </div>
        </div>

        <motion.div style={{ y: canY, rotate: canRotate }} className="pointer-events-none absolute -right-6 top-28 w-36 sm:w-44 md:relative md:right-0 md:top-0 md:-ml-ds-2xl md:mr-auto md:w-full md:max-w-xs" data-oid="7d402469cf" data-oid-style-dynamic="y,rotate">
          <div className="absolute inset-x-[10%] bottom-[2%] h-[8%] rounded-full bg-foreground opacity-30 blur-md" data-oid="e7e69dd8aa" />
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }} data-oid="1ec6a94551">
            <img
              src={can.src}
              alt="Lata HOLii pepino, sandía y menta"
              data-ready={can.ready}
              className="relative w-full opacity-0 contrast-[1.08] saturate-[1.2] drop-shadow-[6px_6px_0_var(--foreground)] transition-opacity duration-500 data-[ready=true]:opacity-100" data-oid="08626c7cf4"
            />
          </motion.div>
        </motion.div>
      </div>

      <motion.div style={{ y: copyY, opacity: fade }} className="relative z-10 mx-auto mt-ds-xl max-w-5xl" data-oid="378267389c" data-oid-style-dynamic="y,opacity">
        <div className="max-w-xl rounded-xl border-2 border-foreground bg-background p-ds-lg shadow-[6px_6px_0_var(--foreground)]" data-oid="4c27cab082">
          <p className="inline-flex items-center gap-ds-xs rounded-full bg-secondary px-ds-sm py-ds-xs font-caption text-xs uppercase tracking-wider" data-oid="3de5658d44">
            <Sparkles className="h-3 w-3" data-oid="06c68fe58d" />
            <span data-oid="5b154aeacb">Estudio creativo · Memeología aplicada</span>
          </p>
          <h2 className="mt-ds-md font-heading text-2xl leading-tight md:text-3xl" data-oid="26e2849852">Memeología de élite y alto rendimiento en estupideces. Una chimba, parce.</h2>
          <p className="mt-ds-sm font-body text-base text-muted-foreground" data-oid="69ae9f5bea">Comedia, calle y souvenirs para gente con más aura que vergüenza. Ven a los shows, sal en HOLii Preguntas, compra merch y farmea aura. Si no te sale, tranqui: -1000 de aura también es contenido.</p>
          <div className="mt-ds-lg flex flex-wrap gap-ds-sm" data-oid="3f99531caf">
            <a href="#aura" className="ds-button ds-button-primary min-h-12 border-2 border-foreground px-ds-lg text-base shadow-[4px_4px_0_var(--foreground)] active:translate-x-1 active:translate-y-1 active:shadow-none" data-oid="80d07a91e8">Farmear aura</a>
            <a href="#eventos" className="ds-button ds-button-secondary min-h-12 px-ds-lg text-base" data-oid="6f555b31c1">Ver eventos</a>
          </div>
        </div>
      </motion.div>

      <a href="#aura" aria-label="Bajar" className="absolute bottom-24 left-1/2 z-10 -translate-x-1/2 animate-bounce rounded-full border-2 border-foreground bg-background p-ds-sm" data-oid="09738f8157">
        <ArrowDown className="h-5 w-5" data-oid="6d0f9bcae7" />
      </a>
    </section>
  )
}
