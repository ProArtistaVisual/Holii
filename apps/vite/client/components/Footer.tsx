import { assetPath } from "../lib/assetPath"

export function Footer() {
  return (
    <footer className="border-t-2 border-foreground bg-foreground px-ds-md pb-36 pt-ds-2xl text-background md:px-ds-2xl" data-oid="53c04e894a" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-5xl" data-oid="319c0e1838">
        <img src={assetPath("mercury-attachments/holii-logo.png")} alt="HOLii" className="w-48 rounded-lg border-2 border-background" data-oid="26960514c6" />
        <p className="mt-ds-lg max-w-lg font-heading text-2xl leading-tight" data-oid="93c7bdd960">Estudio creativo con énfasis en memeología y alto rendimiento en estupideces.</p>
        <p className="mt-ds-sm max-w-lg font-body text-sm opacity-75" data-oid="110b037bef">Hacemos comedia, salimos a la calle a incomodar gente y vendemos souvenirs. Y ahora una bebida. Nadie nos detuvo a tiempo.</p>
        <p className="mt-ds-xl rounded-lg border-2 border-background p-ds-sm font-caption text-xs uppercase" data-oid="e5e6855555">El exceso de alcohol es perjudicial para la salud. Prohíbese el expendio de bebidas embriagantes a menores de edad. Programa solo para mayores de 18 años.</p>
        <p className="mt-ds-md font-caption text-xs opacity-60" data-oid="84e87e3de1">© 2026 HOLii. Todos los derechos reservados, los memes no.</p>
      </div>
    </footer>
  )
}
