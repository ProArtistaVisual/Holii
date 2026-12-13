import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

export function Marquee() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-45%"])
  const x2 = useTransform(scrollYProgress, [0, 1], ["-45%", "0%"])

  return (
    <div ref={ref} className="relative overflow-hidden py-ds-xl" aria-hidden="true" data-oid="e9933e7105" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="-rotate-3 border-y-2 border-foreground bg-accent py-ds-sm" data-oid="58dc3df13d">
        <motion.div style={{ x: x1 }} className="flex whitespace-nowrap" data-oid="263afff340" data-oid-style-dynamic="x">
          <p className="font-display text-5xl uppercase md:text-7xl" data-oid="2b034e023c">Farmea aura ✦ Memeología ✦ Una chimba, parce ✦ Alto rendimiento en estupideces ✦ Farmea aura ✦ Memeología ✦</p>
        </motion.div>
      </div>
      <div className="-mt-2 rotate-2 border-y-2 border-foreground bg-[hsl(0_100%_87.5%)] py-ds-sm" data-oid="3e51e4b7e8">
        <motion.div style={{ x: x2 }} className="flex whitespace-nowrap" data-oid="141f6bd214" data-oid-style-dynamic="x">
          <p className="font-heading text-3xl uppercase md:text-5xl" data-oid="84c00d9f3c">-1000 de aura ✦ Qué oso ✦ Pailas ✦ Delulu pero feliz ✦ De una ✦ Bebe con responsabilidad (o finge) ✦ -1000 de aura ✦</p>
        </motion.div>
      </div>
    </div>
  )
}
