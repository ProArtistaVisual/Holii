import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { assetPath } from "../lib/assetPath"

export function CoolPeople() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const headX = useTransform(scrollYProgress, [0, 1], [-80, 80])
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60])
  const y2 = useTransform(scrollYProgress, [0, 1], [160, -120])
  const y3 = useTransform(scrollYProgress, [0, 1], [100, -80])
  const img1 = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])
  const img2 = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"])

  return (
    <section id="parche" ref={ref} className="relative overflow-hidden px-ds-md py-ds-2xl md:px-ds-2xl" data-oid="2cd39c5e8e" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-5xl" data-oid="957622b0f2">
        <motion.div style={{ x: headX }} data-oid="51b0490b37" data-oid-style-dynamic="x">
          <h2 className="font-display text-7xl uppercase leading-[0.85] md:text-9xl" data-oid="6042a849fd">El parche con aura</h2>
        </motion.div>
        <p className="mt-ds-sm max-w-md font-body text-base" data-oid="4dda617620">Gente que entendió que la edad es un número y la vergüenza, una opción. Ellos ya farmearon. ¿Y tú qué, NPC?</p>

        <div className="mt-ds-xl grid grid-cols-2 gap-ds-md md:grid-cols-3 md:gap-ds-lg" data-oid="b5e7440387">
          <motion.div style={{ y: y1 }} className="col-span-2 md:col-span-1" data-oid="83fdcd3657" data-oid-style-dynamic="y">
            <figure className="-rotate-2 overflow-hidden rounded-xl border-2 border-foreground bg-accent shadow-[6px_6px_0_var(--foreground)]" data-oid="999caa9e57">
              <div className="relative aspect-[4/3] overflow-hidden bg-accent md:aspect-[3/4]" data-oid="6ffb563c10">
                <motion.img style={{ y: img1 }} src={assetPath("mercury-stock/adobe-stock-322766395-65e458a8df91.jpg")} alt="Abuela con gafas naranjas" className="absolute inset-0 h-[120%] w-full object-cover" onError={(e) => { e.currentTarget.hidden = true }} data-oid="6d5a0e479e" data-oid-style-dynamic="y" />
                <span className="absolute right-ds-sm top-ds-sm rotate-6 rounded-full border-2 border-foreground bg-primary px-ds-sm py-ds-xs font-heading text-xs uppercase" data-oid="8c0e974ac3">+10.000 aura</span>
              </div>
              <figcaption className="border-t-2 border-foreground bg-background p-ds-md font-label text-sm font-semibold" data-oid="bb42049607">La abuela que te gana en TikTok y en vida.</figcaption>
            </figure>
          </motion.div>

          <motion.div style={{ y: y2 }} data-oid="3902d47732" data-oid-style-dynamic="y">
            <figure className="rotate-2 overflow-hidden rounded-xl border-2 border-foreground bg-secondary shadow-[6px_6px_0_var(--foreground)]" data-oid="9a9272d696">
              <div className="relative aspect-[3/4] overflow-hidden bg-secondary" data-oid="c1a64aec98">
                <motion.img style={{ y: img2 }} src={assetPath("mercury-stock/adobe-stock-289030660-84b07509a866.jpg")} alt="Señor con barba, gafas y chaqueta de jean" className="absolute inset-0 h-[120%] w-full object-cover" onError={(e) => { e.currentTarget.hidden = true }} data-oid="a23f0ac166" data-oid-style-dynamic="y" />
                <span className="absolute left-ds-sm top-ds-sm -rotate-6 rounded-full border-2 border-foreground bg-accent px-ds-sm py-ds-xs font-heading text-xs uppercase" data-oid="9dc29387bc">Sigma</span>
              </div>
              <figcaption className="border-t-2 border-foreground bg-background p-ds-md font-label text-sm font-semibold" data-oid="6d7895ce00">Don Jairo. Mewing desde 1974.</figcaption>
            </figure>
          </motion.div>

          <motion.div style={{ y: y3 }} data-oid="4cf131a9f1" data-oid-style-dynamic="y">
            <figure className="-rotate-1 overflow-hidden rounded-xl border-2 border-foreground bg-[hsl(0_100%_87.5%)] shadow-[6px_6px_0_var(--foreground)]" data-oid="47e535472c">
              <div className="relative aspect-[3/4] overflow-hidden bg-[hsl(0_100%_87.5%)]" data-oid="75137d94c1">
                <motion.img style={{ y: img1 }} src={assetPath("mercury-stock/adobe-stock-529004798-e27037201972.jpg")} alt="Chica con gafas locas caminando" className="absolute inset-0 h-[120%] w-full object-cover" onError={(e) => { e.currentTarget.hidden = true }} data-oid="6933613a9e" data-oid-style-dynamic="y" />
                <span className="absolute right-ds-sm top-ds-sm rotate-3 rounded-full border-2 border-foreground bg-secondary px-ds-sm py-ds-xs font-heading text-xs uppercase" data-oid="cd16d67cf8">Main character</span>
              </div>
              <figcaption className="border-t-2 border-foreground bg-background p-ds-md font-label text-sm font-semibold" data-oid="da629ff2ef">Camina como si sonara su canción. Sí suena.</figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
