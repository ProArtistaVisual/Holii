import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { CalendarDays, Check, MapPin, PartyPopper, Ticket } from "lucide-react"
import { toast } from "sonner"
import { assetPath } from "../lib/assetPath"

function nextShowDate() {
  const now = new Date()
  let target = new Date(now.getFullYear(), 10, 27, 20, 0, 0)
  if (target.getTime() < now.getTime()) target = new Date(now.getFullYear() + 1, 10, 27, 20, 0, 0)
  return target.getTime()
}

function useShowCountdown() {
  const [target] = useState(nextShowDate)
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(t)
  }, [])
  const diff = Math.max(0, target - now)
  const pad = (n: number) => String(n).padStart(2, "0")
  return {
    d: String(Math.floor(diff / 86400000)),
    h: pad(Math.floor((diff / 3600000) % 24)),
    m: pad(Math.floor((diff / 60000) % 60)),
    s: pad(Math.floor((diff / 1000) % 60)),
    year: new Date(target).getFullYear(),
  }
}

export function Events() {
  const ref = useRef<HTMLElement>(null)
  const [going, setGoing] = useState<Record<string, boolean>>({})
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const posterY = useTransform(scrollYProgress, [0, 1], [80, -80])
  const posterRot = useTransform(scrollYProgress, [0, 1], [8, -6])
  const imgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"])
  const headX = useTransform(scrollYProgress, [0, 1], [-100, 60])
  const showRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: showP } = useScroll({ target: showRef, offset: ["start end", "end start"] })
  const showImgY = useTransform(showP, [0, 1], ["-45%", "5%"])
  const showImgScale = useTransform(showP, [0, 0.5, 1], [1.5, 1.15, 1.4])
  const showImgRot = useTransform(showP, [0, 1], [-3, 3])
  const showTagY = useTransform(showP, [0, 1], [120, -120])
  const showTagRot = useTransform(showP, [0, 1], [-18, 14])
  const showTextX = useTransform(showP, [0, 1], ["5%", "-60%"])
  const showTextX2 = useTransform(showP, [0, 1], ["-60%", "0%"])
  const showTitleY = useTransform(showP, [0, 1], [40, -50])
  const cd = useShowCountdown()
  const buyTickets = () => {
    const on = !going.show
    toggle("show")
    if (on) toast.success("Boletas apartadas. After party incluido, excusas no.")
  }

  const toggle = (id: string) => setGoing((g) => ({ ...g, [id]: !g[id] }))

  return (
    <section id="eventos" ref={ref} className="relative overflow-hidden px-ds-md py-ds-2xl md:px-ds-2xl" data-oid="31d256d875" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-5xl" data-oid="62202c5e41">
        <motion.div style={{ x: headX }} data-oid="fa6b886e23" data-oid-style-dynamic="x">
          <h2 className="font-display text-7xl uppercase leading-[0.85] md:text-9xl" data-oid="39144ba267">Eventos en vivo</h2>
        </motion.div>
        <p className="mt-ds-sm max-w-md font-body text-base" data-oid="9952bdf203">Comedia, calle y caos controlado. Ven a reírte de otros antes de que nos riamos de ti.</p>

        <div className="mt-ds-xl grid gap-ds-xl md:grid-cols-[0.9fr_1.1fr] md:items-start" data-oid="0a706a3a40">
          <motion.div style={{ y: posterY, rotate: posterRot }} className="mx-auto w-4/5 max-w-sm md:sticky md:top-10 md:w-full" data-oid="4addf29994" data-oid-style-dynamic="y,rotate">
            <img src={assetPath("mercury-attachments/holii-show.png")} alt="Póster HOLii Show de citas" className="w-full rounded-xl border-2 border-foreground bg-primary shadow-[8px_8px_0_var(--foreground)]" data-oid="7b33b248b1" />
          </motion.div>

          <div className="flex flex-col gap-ds-lg" data-oid="9157673cbc">
            <article className="overflow-hidden rounded-xl border-2 border-foreground bg-background shadow-[5px_5px_0_var(--foreground)]" data-oid="2526a436b2">
              <div ref={showRef} className="relative h-80 overflow-hidden bg-accent" data-oid="203c9f72f1">
                <motion.img style={{ y: showImgY, scale: showImgScale, rotate: showImgRot }} src={assetPath("mercury-stock/adobe-stock-330459601-9becc417164f.jpg")} alt="Chica muerta de la risa" className="absolute inset-x-0 top-0 h-[160%] w-full object-cover" onError={(e) => { e.currentTarget.hidden = true }} data-oid="1d19479eb4" data-oid-style-dynamic="y,scale,rotate" />
                <motion.div style={{ x: showTextX }} className="pointer-events-none absolute inset-x-0 top-[22%] z-[1] whitespace-nowrap" aria-hidden="true" data-oid="979922da0f" data-oid-style-dynamic="x">
                  <p className="font-display text-7xl uppercase leading-none text-background/40" data-oid="9bc75e51b1">De citas ✦ De citas ✦ De citas ✦</p>
                </motion.div>
                <motion.div style={{ x: showTextX2 }} className="pointer-events-none absolute inset-x-0 top-[48%] z-[1] whitespace-nowrap" aria-hidden="true" data-oid="7dfc12ce9d" data-oid-style-dynamic="x">
                  <p className="font-heading text-2xl uppercase leading-none text-accent [text-shadow:2px_2px_0_var(--foreground)]" data-oid="46403bc4b4">Match ✦ Visto ✦ Ghosteo ✦ Delulu ✦ Match ✦ Visto ✦ Ghosteo ✦</p>
                </motion.div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent" data-oid="4093caff60" />
                <span className="absolute left-ds-sm top-ds-sm rounded-full border-2 border-foreground bg-accent px-ds-sm py-ds-xs font-caption text-xs uppercase" data-oid="0a00dcb24c">Comedia</span>
                <motion.div style={{ y: showTagY, rotate: showTagRot }} className="pointer-events-none absolute bottom-ds-md right-ds-sm" data-oid="879fe71bfe" data-oid-style-dynamic="y,rotate">
                  <p className="rounded-full border-2 border-foreground bg-primary px-ds-md py-ds-xs font-heading text-sm uppercase shadow-[3px_3px_0_var(--foreground)]" data-oid="c98f3f1245">Cero garantía de amor</p>
                </motion.div>
                <motion.div style={{ y: showTitleY }} className="pointer-events-none absolute bottom-ds-sm left-ds-sm" data-oid="98fc7d3798" data-oid-style-dynamic="y">
                  <p className="font-display text-5xl uppercase leading-none text-background [text-shadow:3px_3px_0_var(--foreground)]" data-oid="0cfb4dd0ed">De citas</p>
                </motion.div>
              </div>
              <div className="p-ds-md" data-oid="337cd3ef28">
                <h3 className="font-heading text-xl uppercase" data-oid="ed51afb53d">HOLii Show: De citas</h3>
                <p className="mt-ds-xs font-body text-sm text-muted-foreground" data-oid="c63190b79d">Con invitados especiales y cero garantía de amor. Ven a ver cómo otros fracasan en el amor en vivo.</p>
                <div className="mt-ds-md rounded-lg border-2 border-foreground bg-foreground p-ds-sm text-background" data-oid="798e2f23ae">
                  <p className="text-center font-caption text-xs uppercase tracking-wider opacity-80" data-oid="d49ae407c2">Faltan para el show</p>
                  <div className="mt-ds-xs grid grid-cols-4 gap-ds-xs" data-oid="324deb2f75">
                    <div className="rounded-md bg-primary py-ds-xs text-center text-foreground" data-oid="124e9cd8d6">
                      <p className="font-display text-3xl leading-none" data-oid="ad3aefda64">{cd.d}</p>
                      <p className="font-caption text-[10px] uppercase" data-oid="ac81027f3b">Días</p>
                    </div>
                    <div className="rounded-md bg-secondary py-ds-xs text-center text-foreground" data-oid="325f9b29f2">
                      <p className="font-display text-3xl leading-none" data-oid="c4a47b57df">{cd.h}</p>
                      <p className="font-caption text-[10px] uppercase" data-oid="610e679f0b">Horas</p>
                    </div>
                    <div className="rounded-md bg-accent py-ds-xs text-center text-foreground" data-oid="f41f160161">
                      <p className="font-display text-3xl leading-none" data-oid="3ebce282ea">{cd.m}</p>
                      <p className="font-caption text-[10px] uppercase" data-oid="4d694011a6">Min</p>
                    </div>
                    <div className="rounded-md bg-[hsl(0_100%_87.5%)] py-ds-xs text-center text-foreground" data-oid="eaa89473d0">
                      <p className="font-display text-3xl leading-none" data-oid="ed9a5c497c">{cd.s}</p>
                      <p className="font-caption text-[10px] uppercase" data-oid="4516b1d05e">Seg</p>
                    </div>
                  </div>
                </div>
                <p className="mt-ds-md flex items-center gap-ds-xs font-label text-sm font-semibold" data-oid="3e96f50ad1"><CalendarDays className="h-4 w-4" data-oid="c0bc819c6d" /><span data-oid="3857074097">27 NOV · 8:00 PM</span></p>
                <p className="mt-ds-xs flex items-center gap-ds-xs font-label text-sm" data-oid="2c08f9173b"><MapPin className="h-4 w-4" data-oid="97954e7ada" /><span data-oid="a147cba95e">La Pámpara, Bogotá D.C.</span></p>
                <p className="mt-ds-md flex items-start gap-ds-sm rounded-lg border-2 border-dashed border-foreground bg-secondary p-ds-sm font-label text-sm font-semibold" data-oid="ed00207d20"><PartyPopper className="mt-0.5 h-5 w-5 shrink-0" data-oid="7c58033608" /><span data-oid="c049d87a92">After party post show incluido con tu boleta. Llora en el show, baila en el after.</span></p>
                <button type="button" aria-pressed={!!going.show} onClick={buyTickets} className="ds-button ds-button-primary mt-ds-md min-h-14 w-full border-2 border-foreground text-base shadow-[4px_4px_0_var(--foreground)] active:translate-x-1 active:translate-y-1 active:shadow-none aria-pressed:bg-secondary" data-oid="1ddb1c9852" data-oid-text-editable="false" data-oid-text-source="expression:e53a8c46fc7c|element:span">
                  {going.show ? <Check className="h-5 w-5" data-oid="c10a1698ef" /> : <Ticket className="h-5 w-5" data-oid="ba0d0dca37" />}
                  <span data-oid="683c50323e">{going.show ? "Boletas listas. No te rajes." : "Comprar boletas"}</span>
                </button>
              </div>
            </article>

            <article className="overflow-hidden rounded-xl border-2 border-foreground bg-background shadow-[5px_5px_0_var(--foreground)]" data-oid="1351712bdf">
              <div className="relative h-44 overflow-hidden bg-secondary" data-oid="df2a2903c4">
                <motion.img style={{ y: imgY }} src={assetPath("mercury-stock/adobe-stock-667047504-80318247367d.jpg")} alt="Man con cabeza de gallo bailando" className="absolute inset-0 h-[125%] w-full object-cover" onError={(e) => { e.currentTarget.hidden = true }} data-oid="c0165c7deb" data-oid-style-dynamic="y" />
                <span className="absolute left-ds-sm top-ds-sm rounded-full border-2 border-foreground bg-secondary px-ds-sm py-ds-xs font-caption text-xs uppercase" data-oid="97ded05314">Calle</span>
              </div>
              <div className="p-ds-md" data-oid="32bf4585bb">
                <h3 className="font-heading text-xl uppercase" data-oid="727a35ee0a">HOLii Preguntas</h3>
                <p className="mt-ds-xs font-body text-sm text-muted-foreground" data-oid="a2659c58b1">Te paramos en la calle con un micrófono y preguntas que ni tu psicólogo se atreve. Si sales en el video, ganas +1000 de aura y vergüenza eterna.</p>
                <p className="mt-ds-sm flex items-center gap-ds-xs font-label text-sm font-semibold" data-oid="c0a6a5980e"><CalendarDays className="h-4 w-4" data-oid="42e9a00655" /><span data-oid="42f11c08f3">Todos los sábados · 3:00 PM</span></p>
                <p className="mt-ds-xs flex items-center gap-ds-xs font-label text-sm" data-oid="40e6678085"><MapPin className="h-4 w-4" data-oid="e2ce905afa" /><span data-oid="6bb66e13e4">Zona T y Chapinero (o donde haya víctimas)</span></p>
                <button type="button" aria-pressed={!!going.calle} onClick={() => toggle("calle")} className="ds-button ds-button-primary mt-ds-md min-h-12 w-full border-2 border-foreground shadow-[3px_3px_0_var(--foreground)] aria-pressed:bg-secondary" data-oid="1dcba5b1dd" data-oid-text-editable="false" data-oid-text-source="expression:e9e29cb17d27|element:span">
                  {going.calle ? <Check className="h-4 w-4" data-oid="c7d6b09ca6" /> : null}
                  <span data-oid="1e2c558e0a">{going.calle ? "Listo, prepara tu mejor ángulo" : "Quiero salir en cámara"}</span>
                </button>
              </div>
            </article>

            <article className="overflow-hidden rounded-xl border-2 border-foreground bg-foreground text-background shadow-[5px_5px_0_var(--background)]" data-oid="cf80cb0c88">
              <div className="relative h-44 overflow-hidden bg-primary" data-oid="6eaf8e37ce">
                <motion.img style={{ y: imgY }} src={assetPath("mercury-stock/adobe-stock-352398785-4fcec8653f73.jpg")} alt="Señor bailando con toda" className="absolute inset-0 h-[125%] w-full object-cover" onError={(e) => { e.currentTarget.hidden = true }} data-oid="1ebe2ac14c" data-oid-style-dynamic="y" />
                <span className="absolute left-ds-sm top-ds-sm rounded-full border-2 border-foreground bg-primary px-ds-sm py-ds-xs font-caption text-xs uppercase text-foreground" data-oid="4f72a4bc72">After party</span>
              </div>
              <div className="p-ds-md" data-oid="95ce4b1348">
                <h3 className="font-heading text-xl uppercase" data-oid="9cfe8f0f8c">After Party Post Show</h3>
                <p className="mt-ds-xs font-body text-sm opacity-80" data-oid="36d8f97123">Llega con tu peor outfit y farmea aura en la pista. Si bailas como tu tío en diciembre: -500, qué oso.</p>
                <p className="mt-ds-sm flex items-center gap-ds-xs font-label text-sm font-semibold" data-oid="195993dc45"><CalendarDays className="h-4 w-4" data-oid="552fc4468f" /><span data-oid="6c03ffd3a2">19 DIC · 11:00 PM</span></p>
                <button type="button" aria-pressed={!!going.after} onClick={() => toggle("after")} className="ds-button mt-ds-md min-h-12 w-full border-2 border-background bg-accent text-foreground aria-pressed:bg-secondary" data-oid="d1309e970a" data-oid-text-editable="false" data-oid-text-source="expression:78651fbbf6ac|element:span">
                  {going.after ? <Check className="h-4 w-4" data-oid="8477892e93" /> : null}
                  <span data-oid="269427fe33">{going.after ? "Nos vemos en la pista" : "Apúntame al after"}</span>
                </button>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
