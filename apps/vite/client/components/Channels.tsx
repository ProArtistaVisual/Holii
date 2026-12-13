import { useRef, useState } from "react"
import { Play } from "lucide-react"
import { SectionBanner } from "./SectionBanner"

const EXPERIMENTS = [
  { id: "e1", tag: "5 · 4 · 3 · 2 · 1", big: "¿Cuál está más bueno?", title: "¿Quién está más lindo?", className: "bg-accent" },
  { id: "e2", tag: "Pregunta incómoda", big: "¿Saldrías con ella?", title: "¿Todos los hombres piensan igual?", className: "bg-[hsl(0_100%_87.5%)]" },
  { id: "e3", tag: "Acuerdo / Desacuerdo", big: "Mujeres", title: "¿Las mujeres piensan igual?", className: "bg-secondary" },
  { id: "e4", tag: "Pelí de terror", big: "Pasar o matar", title: "Y tú, ¿qué elegirías?", className: "bg-primary" },
]

const STREET = [
  { id: "s1", tag: "Historias reales", big: "Asesinaron a mi amigo", title: "Asesinaron a un amigo (casi)", className: "bg-secondary" },
  { id: "s2", tag: "No era por el ombligo", big: "La primera vez", title: "¿Cómo perdí la virginidad?", className: "bg-destructive text-background" },
  { id: "s3", tag: "Los manes son…", big: "Peor cita", title: "¿Cuál ha sido tu peor cita?", className: "bg-accent" },
  { id: "s4", tag: "Educación sexual", big: "Mal sexo", title: "¿Cómo no tener mal sexo?", className: "bg-primary" },
]

function useScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)
  const [p, setP] = useState(0.25)
  const onScroll = () => {
    const el = ref.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setP(max > 0 ? Math.max(0.25, (el.scrollLeft + el.clientWidth) / el.scrollWidth) : 1)
  }
  return { ref, p, onScroll }
}

export function Channels() {
  const a = useScrollProgress()
  const b = useScrollProgress()

  return (
    <section className="px-ds-md py-ds-xl md:px-ds-2xl" data-oid="6df793b450" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-5xl" data-oid="b13bc16040">
        <SectionBanner title="Experimentos sociales" className="bg-accent" />
        <div ref={a.ref} onScroll={a.onScroll} className="-mx-ds-md mt-ds-lg flex snap-x snap-mandatory gap-ds-md overflow-x-auto px-ds-md pb-ds-sm [scrollbar-width:none] md:mx-0 md:px-0" data-oid="9d82221b20">
          {EXPERIMENTS.map((v, index) => (
            <article key={v.id} className="w-[78%] shrink-0 snap-start border-2 border-foreground bg-background sm:w-[45%] md:w-[31%]" data-index={index} data-oid="e3fe6f59c5" data-oid-shared="true" data-oid-instance-targetable="true">
              <div className={`relative flex aspect-video flex-col justify-between overflow-hidden border-b-2 border-foreground p-ds-sm ${v.className}`} data-oid="df0976da2f" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-classname-dynamic="true">
                <p className="font-caption text-xs uppercase" data-oid="db40110f23" data-oid-shared="true" data-oid-instance-targetable="true">{v.tag}</p>
                <p className="font-display text-3xl uppercase leading-none" data-oid="96bb1df6fb" data-oid-shared="true" data-oid-instance-targetable="true">{v.big}</p>
                <span className="absolute right-ds-sm top-1/2 flex h-10 w-14 -translate-y-1/2 items-center justify-center rounded-xl bg-destructive text-background" data-oid="b023d8ee8c" data-oid-shared="true" data-oid-instance-targetable="true">
                  <Play className="h-5 w-5 fill-current" data-oid="f3463ef95b" data-oid-shared="true" data-oid-instance-targetable="true" />
                </span>
              </div>
              <h3 className="p-ds-md font-label text-base font-semibold" data-oid="30a287677e" data-oid-shared="true" data-oid-instance-targetable="true">{v.title}</h3>
            </article>
          ))}
        </div>
        <div className="mt-ds-sm h-2 overflow-hidden rounded-full bg-background" data-oid="f7120b723f">
          <div className="h-full rounded-full bg-foreground transition-all" style={{ width: `${a.p * 100}%` }} data-oid="585cb544fe" data-oid-style-dynamic="width" />
        </div>

        <SectionBanner title="HOLii en la calle" className="mt-ds-2xl bg-[hsl(0_100%_87.5%)]" />
        <div ref={b.ref} onScroll={b.onScroll} className="-mx-ds-md mt-ds-lg flex snap-x snap-mandatory gap-ds-md overflow-x-auto px-ds-md pb-ds-sm [scrollbar-width:none] md:mx-0 md:px-0" data-oid="ab8264b35e">
          {STREET.map((v, index) => (
            <article key={v.id} className="w-[78%] shrink-0 snap-start border-2 border-foreground bg-background sm:w-[45%] md:w-[31%]" data-index={index} data-oid="e2132ed7a4" data-oid-shared="true" data-oid-instance-targetable="true">
              <div className={`relative flex aspect-video flex-col justify-between overflow-hidden border-b-2 border-foreground p-ds-sm ${v.className}`} data-oid="d403ebf47c" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-classname-dynamic="true">
                <p className="font-caption text-xs uppercase" data-oid="d77d1d3fa2" data-oid-shared="true" data-oid-instance-targetable="true">{v.tag}</p>
                <p className="font-display text-3xl uppercase leading-none" data-oid="9b003a8ed3" data-oid-shared="true" data-oid-instance-targetable="true">{v.big}</p>
                <span className="absolute right-ds-sm top-1/2 flex h-10 w-14 -translate-y-1/2 items-center justify-center rounded-xl bg-destructive text-background" data-oid="9e4369f8a7" data-oid-shared="true" data-oid-instance-targetable="true">
                  <Play className="h-5 w-5 fill-current" data-oid="7010c2ab08" data-oid-shared="true" data-oid-instance-targetable="true" />
                </span>
              </div>
              <h3 className="p-ds-md font-label text-base font-semibold" data-oid="fab90fdc67" data-oid-shared="true" data-oid-instance-targetable="true">{v.title}</h3>
            </article>
          ))}
        </div>
        <div className="mt-ds-sm h-2 overflow-hidden rounded-full bg-background" data-oid="6c0ee744b4">
          <div className="h-full rounded-full bg-foreground transition-all" style={{ width: `${b.p * 100}%` }} data-oid="a30a5bebab" data-oid-style-dynamic="width" />
        </div>
      </div>
    </section>
  )
}
