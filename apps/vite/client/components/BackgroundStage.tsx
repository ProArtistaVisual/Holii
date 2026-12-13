import { useEffect, useState } from "react"
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion"
import { assetPath } from "../lib/assetPath"
import { useCutout } from "../lib/useCutout"

const LAYERS = [
  { src: assetPath("mercury-attachments/holii-logo-hand.png"), className: "object-cover opacity-40" },
  { src: assetPath("mercury-attachments/holii-can.png"), className: "object-contain opacity-40" },
  { src: assetPath("mercury-attachments/holii-logo.png"), className: "object-cover opacity-35" },
]

export function BackgroundStage() {
  const [index, setIndex] = useState(0)
  const can = useCutout(LAYERS[1].src)
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"])
  const rotate = useTransform(scrollYProgress, [0, 1], [-4, 8])
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.35])

  useEffect(() => {
    const t = window.setInterval(() => setIndex((i) => (i + 1) % LAYERS.length), 4800)
    return () => window.clearInterval(t)
  }, [])

  const layer = LAYERS[index]

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-primary" aria-hidden="true" data-oid="39e7792042" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div style={{ y, rotate, scale }} className="absolute -inset-[12%]" data-oid="033e68cdbe" data-oid-style-dynamic="y,rotate,scale">
        <AnimatePresence>
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.25, filter: "blur(16px)", rotate: -6 }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)", rotate: 0 }}
            exit={{ opacity: 0, scale: 0.85, filter: "blur(10px)", rotate: 6 }}
            transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] as const }} data-oid="37b929c9f2"
          >
            <img src={index === 1 ? can.src : layer.src} alt="" className={`h-full w-full ${layer.className}`} onError={(e) => { e.currentTarget.hidden = true }} data-oid="49db876559" data-oid-classname-dynamic="true" />
          </motion.div>
        </AnimatePresence>
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--foreground)_1px,transparent_1.4px)] bg-[length:14px_14px] opacity-10" data-oid="4c4535b5ab" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-primary/30 to-primary/80" data-oid="96e9dba0a6" />
    </div>
  )
}
