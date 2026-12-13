import { useRef, useState, type FormEvent } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ScanLine, Trash2, Zap } from "lucide-react"
import { toast } from "sonner"
import { FLAVORS, randomCode, type Cap, type Flavor } from "../lib/useCaps"
import { BottleCap } from "./BottleCap"
import { SectionBanner } from "./SectionBanner"

const FLAVOR_FILL: Record<Flavor, string> = {
  pepino: "var(--secondary)",
  limon: "var(--accent)",
  maracuya: "hsl(0 100% 87.5%)",
}

type Props = {
  caps: Cap[]
  points: number
  addCap: (code: string, flavor: Flavor, place: string) => { ok: boolean; message: string }
  removeCap: (id: string) => void
}

export function CapRegister({ caps, points, addCap, removeCap }: Props) {
  const ref = useRef<HTMLElement>(null)
  const [code, setCode] = useState("")
  const [flavor, setFlavor] = useState<Flavor>("pepino")
  const [place, setPlace] = useState("")
  const [scanning, setScanning] = useState(false)

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const bannerX = useTransform(scrollYProgress, [0, 0.4], [-60, 0])
  const capY = useTransform(scrollYProgress, [0, 1], [120, -200])
  const capRot = useTransform(scrollYProgress, [0, 1], [-90, 270])

  const scan = () => {
    setScanning(true)
    window.setTimeout(() => {
      setCode(randomCode())
      setScanning(false)
      toast("Tapa detectada. La cámara no te juzga, nosotros sí.")
    }, 1400)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const res = addCap(code, flavor, place)
    if (res.ok) {
      toast.success(res.message)
      setCode("")
      setPlace("")
    } else {
      toast.error(res.message)
    }
  }

  return (
    <section id="tapas" ref={ref} className="relative scroll-mt-6 px-ds-md py-ds-2xl md:px-ds-2xl" data-oid="6431992b28" data-oid-component-root="true">
      <motion.div style={{ y: capY, rotate: capRot }} className="pointer-events-none absolute -right-6 top-10 z-0 w-28 opacity-90 md:w-40" data-oid="af94328de9" data-oid-style-dynamic="y,rotate">
        <BottleCap fill="var(--accent)" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-5xl" data-oid="29691b7ac9">
        <motion.div style={{ x: bannerX }} data-oid="8fbb3165d4" data-oid-style-dynamic="x">
          <SectionBanner title="Registra tu tapa" className="bg-accent" />
        </motion.div>

        <div className="mt-ds-xl grid gap-ds-lg md:grid-cols-[1.1fr_1fr]" data-oid="a4c03f6faf">
          <form onSubmit={submit} className="rounded-xl border-2 border-foreground bg-background p-ds-lg shadow-[6px_6px_0_var(--foreground)]" data-oid="f1abf19daa">
            <p className="font-body text-base text-muted-foreground" data-oid="18fea09a5d">Cada tapa trae un código de 8 caracteres por dentro. Sí, por dentro. Tienes que abrir la lata primero, campeón.</p>

            <div className="mt-ds-lg flex items-center gap-ds-md rounded-xl border-2 border-dashed border-foreground bg-muted p-ds-md" data-oid="dc426eee5e">
              <div className="relative h-20 w-20 shrink-0" data-oid="92a48d7076" data-oid-text-editable="false">
                <motion.div animate={scanning ? { rotate: 360 } : { rotate: 0 }} transition={scanning ? { repeat: Infinity, duration: 0.8, ease: "linear" } : { duration: 0.3 }} data-oid="22b0de89c3">
                  <BottleCap fill={FLAVOR_FILL[flavor]} className="h-20 w-20" />
                </motion.div>
                {scanning && <span className="pointer-events-none absolute inset-x-0 top-0 h-1 animate-[scan_1.1s_ease-in-out_infinite] bg-destructive" data-oid="71bd2b26ba" />}
              </div>
              <div className="flex-1" data-oid="4d0c51fd91">
                <p className="font-label text-sm font-semibold" data-oid="5eae3ab94e">{scanning ? "Escaneando tu decisión de vida..." : "¿Flojera de escribir?"}</p>
                <button type="button" onClick={scan} disabled={scanning} className="ds-button ds-button-secondary mt-ds-sm min-h-11 bg-background" data-oid="7c183fd9a0">
                  <ScanLine className="h-4 w-4" data-oid="4b428467eb" />
                  <span data-oid="acd67597c3">Escanear tapa</span>
                </button>
              </div>
            </div>

            <div className="ds-field mt-ds-lg" data-oid="7d3f421fec">
              <label htmlFor="cap-code" className="ds-field-label" data-oid="d560100e1b">Código de la tapa</label>
              <input
                id="cap-code"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase().slice(0, 8))}
                placeholder="EJ: H0L11XD7"
                autoComplete="off"
                inputMode="text"
                className="ds-input min-h-12 border-2 font-heading text-xl uppercase tracking-[0.3em]" data-oid="c1460c9cd1"
              />
            </div>

            <fieldset className="mt-ds-lg" data-oid="e735df1f4d">
              <legend className="ds-field-label" data-oid="9fdf8a4186">¿Qué te tomaste?</legend>
              <div className="mt-ds-sm grid gap-ds-sm" data-oid="51e0f54564">
                <label className="flex cursor-pointer items-center gap-ds-sm rounded-xl border-2 border-foreground bg-background p-ds-sm transition-transform active:scale-[0.98] has-[:checked]:bg-secondary has-[:checked]:shadow-[3px_3px_0_var(--foreground)]" data-oid="a488827db7">
                  <input type="radio" name="flavor" value="pepino" checked={flavor === "pepino"} onChange={() => setFlavor("pepino")} className="h-5 w-5 accent-[var(--foreground)]" data-oid="c0921f497a" />
                  <span className="flex-1 font-label text-sm font-semibold" data-oid="d8adb0893f">{FLAVORS.pepino.name}</span>
                  <span className="font-caption text-xs" data-oid="58cb4969e0">+10</span>
                </label>
                <label className="flex cursor-pointer items-center gap-ds-sm rounded-xl border-2 border-foreground bg-background p-ds-sm transition-transform active:scale-[0.98] has-[:checked]:bg-accent has-[:checked]:shadow-[3px_3px_0_var(--foreground)]" data-oid="791fd7d626">
                  <input type="radio" name="flavor" value="limon" checked={flavor === "limon"} onChange={() => setFlavor("limon")} className="h-5 w-5 accent-[var(--foreground)]" data-oid="e5f55fcc4b" />
                  <span className="flex-1 font-label text-sm font-semibold" data-oid="ccfcd99784">{FLAVORS.limon.name}</span>
                  <span className="font-caption text-xs" data-oid="0fb7c49716">+10</span>
                </label>
                <label className="flex cursor-pointer items-center gap-ds-sm rounded-xl border-2 border-foreground bg-background p-ds-sm transition-transform active:scale-[0.98] has-[:checked]:bg-[hsl(0_100%_87.5%)] has-[:checked]:shadow-[3px_3px_0_var(--foreground)]" data-oid="155890ae25">
                  <input type="radio" name="flavor" value="maracuya" checked={flavor === "maracuya"} onChange={() => setFlavor("maracuya")} className="h-5 w-5 accent-[var(--foreground)]" data-oid="abc3ad7dd2" />
                  <span className="flex-1 font-label text-sm font-semibold" data-oid="0cac3315fd">{FLAVORS.maracuya.name}</span>
                  <span className="font-caption text-xs" data-oid="5a5e471223">+15</span>
                </label>
              </div>
              <p className="mt-ds-xs font-caption text-xs text-muted-foreground" data-oid="d27cf3c457">{FLAVORS[flavor].note}</p>
            </fieldset>

            <div className="ds-field mt-ds-lg" data-oid="a62365db32">
              <label htmlFor="cap-place" className="ds-field-label" data-oid="ee812337c8">¿Dónde ocurrió el crimen?</label>
              <input id="cap-place" value={place} onChange={(e) => setPlace(e.target.value)} placeholder="Bar, parque, la boda de tu prima..." className="ds-input min-h-12 border-2" data-oid="33222445b1" />
            </div>

            <button type="submit" className="ds-button ds-button-primary mt-ds-lg min-h-14 w-full border-2 border-foreground text-base shadow-[4px_4px_0_var(--foreground)] active:translate-x-1 active:translate-y-1 active:shadow-none" data-oid="fea513e218">
              <Zap className="h-5 w-5" data-oid="603a1e4e0d" />
              <span data-oid="8776819809">Sumar tapa</span>
            </button>
          </form>

          <div className="flex flex-col gap-ds-md" data-oid="e03b695208">
            <div className="grid grid-cols-2 gap-ds-md" data-oid="11be14f026">
              <div className="rounded-xl border-2 border-foreground bg-secondary p-ds-md shadow-[4px_4px_0_var(--foreground)]" data-oid="6b78f9525f">
                <p className="font-caption text-xs uppercase" data-oid="a9e7db4ba2">Tapas</p>
                <p className="font-display text-6xl leading-none" data-oid="fdbf48ac70">{caps.length}</p>
              </div>
              <div className="rounded-xl border-2 border-foreground bg-accent p-ds-md shadow-[4px_4px_0_var(--foreground)]" data-oid="eaf3fde018">
                <p className="font-caption text-xs uppercase" data-oid="d755b398f9">Puntos</p>
                <p className="font-display text-6xl leading-none" data-oid="cca28e9b04">{points}</p>
              </div>
            </div>

            <div className="flex-1 rounded-xl border-2 border-foreground bg-background p-ds-md shadow-[4px_4px_0_var(--foreground)]" data-oid="4271fac488" data-oid-text-editable="false" data-oid-text-source="element:h3|expression:88dedff766bd">
              <h3 className="font-heading text-xl uppercase" data-oid="ab138dfb2c">Tu colección</h3>
              {caps.length === 0 ? (
                <p className="mt-ds-sm font-body text-sm text-muted-foreground" data-oid="87e33a9e68">Cero tapas. Tu lista está más vacía que tu bandeja de mensajes un viernes.</p>
              ) : (
                <ul className="mt-ds-sm flex max-h-96 flex-col gap-ds-sm overflow-y-auto pr-ds-xs" data-oid="b2b2d698c9">
                  {caps.map((cap, index) => (
                    <li key={cap.id} className="flex items-center gap-ds-sm rounded-lg border-2 border-foreground bg-muted p-ds-sm" style={{ animationDelay: `${index * 30}ms` }} data-oid="8bb66cf170" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-style-dynamic="animationDelay">
                      <BottleCap fill={FLAVOR_FILL[cap.flavor]} className="h-10 w-10 shrink-0" />
                      <div className="min-w-0 flex-1" data-oid="464be2fb0b" data-oid-shared="true" data-oid-instance-targetable="true">
                        <p className="truncate font-heading text-sm tracking-widest" data-oid="80152c8eda" data-oid-shared="true" data-oid-instance-targetable="true">{cap.code}</p>
                        <p className="truncate font-caption text-xs text-muted-foreground" data-oid="849451d778" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="expression:879da0049de3|text|expression:6864ecbadaf5">{FLAVORS[cap.flavor].name} · {cap.place}</p>
                      </div>
                      <span className="font-label text-sm font-semibold" data-oid="90cc46248f" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="text|expression:a11cf9d3e049">+{FLAVORS[cap.flavor].points}</span>
                      <button type="button" onClick={() => removeCap(cap.id)} aria-label={`Eliminar tapa ${cap.code}`} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-background" data-oid="cbbd581b18" data-oid-shared="true" data-oid-instance-targetable="true">
                        <Trash2 className="h-4 w-4" data-oid="5a34d38807" data-oid-shared="true" data-oid-instance-targetable="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
      <style data-oid="1fd5d4e703">{`@keyframes scan{0%{top:0}50%{top:calc(100% - 4px)}100%{top:0}}`}</style>
    </section>
  )
}
