import { useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Check, ShoppingBag } from "lucide-react"
import { toast } from "sonner"
import { assetPath } from "../lib/assetPath"
import { SectionBanner } from "./SectionBanner"

export function Souvenirs() {
  const ref = useRef<HTMLElement>(null)
  const [bag, setBag] = useState<Record<string, boolean>>({})
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y1 = useTransform(scrollYProgress, [0, 1], [40, -40])
  const y2 = useTransform(scrollYProgress, [0, 1], [120, -100])
  const y3 = useTransform(scrollYProgress, [0, 1], [70, -60])
  const count = Object.values(bag).filter(Boolean).length

  const toggle = (id: string, name: string) => {
    setBag((b) => {
      const next = !b[id]
      if (next) toast.success(`${name} a la bolsa. Tu billetera llora en silencio.`)
      return { ...b, [id]: next }
    })
  }

  return (
    <section id="tienda" ref={ref} className="relative scroll-mt-6 px-ds-md py-ds-2xl md:px-ds-2xl" data-oid="f83a6eff5f" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-5xl" data-oid="78c8332698">
        <SectionBanner title="Souvenirs HOLii" className="bg-secondary" />
        <div className="mt-ds-md flex items-center justify-between gap-ds-md" data-oid="5d99a72c11">
          <p className="font-body text-base" data-oid="207a14cd73">Merch oficial para que todos sepan que tienes humor (o lo finges bien).</p>
          <span className="flex shrink-0 items-center gap-ds-xs rounded-full border-2 border-foreground bg-background px-ds-sm py-ds-xs font-label text-sm font-semibold" data-oid="7f4cf65f6b">
            <ShoppingBag className="h-4 w-4" data-oid="33b113babe" />
            <span data-oid="065ae508dd">{count}</span>
          </span>
        </div>

        <div className="mt-ds-xl grid grid-cols-1 gap-ds-lg sm:grid-cols-3" data-oid="ce8fc35203">
          <motion.div style={{ y: y1 }} data-oid="619020270f" data-oid-style-dynamic="y">
            <article className="overflow-hidden rounded-xl border-2 border-foreground bg-background shadow-[5px_5px_0_var(--foreground)]" data-oid="ef0f5ba581">
              <div className="aspect-[4/3] bg-accent" data-oid="36e182dccd">
                <img src={assetPath("mercury-stock/adobe-stock-486820221-e068413e8553.jpg")} alt="Señora con gafas y mucha actitud" className="h-full w-full object-cover object-top" onError={(e) => { e.currentTarget.hidden = true }} data-oid="9c6ee14f4c" />
              </div>
              <div className="p-ds-md" data-oid="2af7f8cd7d">
                <h3 className="font-heading text-lg uppercase" data-oid="1b0feebbc1">Camiseta “Memeólogo”</h3>
                <p className="mt-ds-xs font-body text-sm text-muted-foreground" data-oid="bf5dbd03e4">Algodón, sarcasmo y una mancha de HOLii opcional.</p>
                <div className="mt-ds-md flex items-center justify-between" data-oid="0c7ca0b6a8">
                  <p className="font-display text-3xl" data-oid="c7df3ccc8c">$79.000</p>
                  <button type="button" aria-pressed={!!bag.tee} onClick={() => toggle("tee", "Camiseta")} className="ds-button ds-button-primary min-h-11 border-2 border-foreground aria-pressed:bg-secondary" data-oid="7a8d5384c3" data-oid-text-editable="false" data-oid-text-source="expression:7c0f6fc8e972|element:span">
                    {bag.tee ? <Check className="h-4 w-4" data-oid="ae833a490d" /> : <ShoppingBag className="h-4 w-4" data-oid="f36a6074cc" />}
                    <span data-oid="87751bb15a">{bag.tee ? "En bolsa" : "Agregar"}</span>
                  </button>
                </div>
              </div>
            </article>
          </motion.div>

          <motion.div style={{ y: y2 }} data-oid="5dbdbceecb" data-oid-style-dynamic="y">
            <article className="overflow-hidden rounded-xl border-2 border-foreground bg-background shadow-[5px_5px_0_var(--foreground)] sm:-rotate-2" data-oid="cad5f9d4ff">
              <div className="aspect-[4/3] bg-[hsl(0_100%_87.5%)]" data-oid="6fe1e30a1f">
                <img src={assetPath("mercury-stock/adobe-stock-283638713-ed7e6d70b04d.jpg")} alt="Chica con gafas sobre fondo amarillo" className="h-full w-full object-cover object-top" onError={(e) => { e.currentTarget.hidden = true }} data-oid="592768eac9" />
              </div>
              <div className="p-ds-md" data-oid="4cb205807a">
                <h3 className="font-heading text-lg uppercase" data-oid="e4a61c989a">Gorra “Alto rendimiento”</h3>
                <p className="mt-ds-xs font-body text-sm text-muted-foreground" data-oid="a6cfb8c8aa">+300 de aura instantánea. Científicamente comprobado (no).</p>
                <div className="mt-ds-md flex items-center justify-between" data-oid="181a96495c">
                  <p className="font-display text-3xl" data-oid="f1828d3dc2">$65.000</p>
                  <button type="button" aria-pressed={!!bag.cap} onClick={() => toggle("cap", "Gorra")} className="ds-button ds-button-primary min-h-11 border-2 border-foreground aria-pressed:bg-secondary" data-oid="94b7bc12af" data-oid-text-editable="false" data-oid-text-source="expression:cc2b4a332fe8|element:span">
                    {bag.cap ? <Check className="h-4 w-4" data-oid="670fc10919" /> : <ShoppingBag className="h-4 w-4" data-oid="2638516780" />}
                    <span data-oid="d27d29a021">{bag.cap ? "En bolsa" : "Agregar"}</span>
                  </button>
                </div>
              </div>
            </article>
          </motion.div>

          <motion.div style={{ y: y3 }} data-oid="13c9b63e2c" data-oid-style-dynamic="y">
            <article className="overflow-hidden rounded-xl border-2 border-foreground bg-background shadow-[5px_5px_0_var(--foreground)]" data-oid="7a1fd70670">
              <div className="aspect-[4/3] bg-secondary" data-oid="757d0ed672">
                <img src={assetPath("mercury-stock/adobe-stock-496945151-6348723f7513.jpg")} alt="Mujer con gafas amarillas y blusa animal print" className="h-full w-full object-cover object-top" onError={(e) => { e.currentTarget.hidden = true }} data-oid="e6c33499cf" />
              </div>
              <div className="p-ds-md" data-oid="93ae9e968f">
                <h3 className="font-heading text-lg uppercase" data-oid="1db046fd9a">Tote “Aura portátil”</h3>
                <p className="mt-ds-xs font-body text-sm text-muted-foreground" data-oid="5f831efac3">Cabe una laptop, tres latas y tu ansiedad.</p>
                <div className="mt-ds-md flex items-center justify-between" data-oid="78be7c5b03">
                  <p className="font-display text-3xl" data-oid="29ee0987f4">$45.000</p>
                  <button type="button" aria-pressed={!!bag.tote} onClick={() => toggle("tote", "Tote")} className="ds-button ds-button-primary min-h-11 border-2 border-foreground aria-pressed:bg-secondary" data-oid="c3dcbbaac6" data-oid-text-editable="false" data-oid-text-source="expression:25597ba45178|element:span">
                    {bag.tote ? <Check className="h-4 w-4" data-oid="ba0bb1f466" /> : <ShoppingBag className="h-4 w-4" data-oid="d59b94c002" />}
                    <span data-oid="3ba4581664">{bag.tote ? "En bolsa" : "Agregar"}</span>
                  </button>
                </div>
              </div>
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
