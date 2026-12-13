import { useCallback, useEffect, useMemo, useState } from "react"

export type Flavor = "pepino" | "limon" | "maracuya"

export type Cap = {
  id: string
  code: string
  flavor: Flavor
  place: string
  date: string
}

export const FLAVORS: Record<Flavor, { name: string; points: number; note: string }> = {
  pepino: { name: "Pepino · Sandía · Menta", points: 10, note: "La clásica. Como tu ex: siempre vuelve." },
  limon: { name: "Limón Crisis Existencial", points: 10, note: "Ácida, como tus comentarios en TikTok." },
  maracuya: { name: "Maracuyá Drama Edición Limitada", points: 15, note: "Vale más. Igual que tú, según tu mamá." },
}

const KEY = "holii-tapas-v1"
const CODE_RE = /^[A-Z0-9]{8}$/

function load(): Cap[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Cap[]) : []
  } catch {
    return []
  }
}

export function randomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
  let out = ""
  for (let i = 0; i < 8; i++) out += chars[Math.floor(Math.random() * chars.length)]
  return out
}

export function useCaps() {
  const [caps, setCaps] = useState<Cap[]>(load)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(caps))
  }, [caps])

  const addCap = useCallback(
    (rawCode: string, flavor: Flavor, place: string): { ok: boolean; message: string } => {
      const code = rawCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, "")
      if (!CODE_RE.test(code)) {
        return { ok: false, message: "El código tiene 8 caracteres. Contar también es un talento." }
      }
      if (caps.some((c) => c.code === code)) {
        return { ok: false, message: "Esa tapa ya está registrada. Buen intento, estafador." }
      }
      const cap: Cap = {
        id: `${Date.now()}-${code}`,
        code,
        flavor,
        place: place.trim() || "Lugar clasificado",
        date: new Date().toISOString(),
      }
      setCaps((prev) => [cap, ...prev])
      return { ok: true, message: `+${FLAVORS[flavor].points} puntos. Tu hígado y nosotros te aplaudimos.` }
    },
    [caps],
  )

  const removeCap = useCallback((id: string) => {
    setCaps((prev) => prev.filter((c) => c.id !== id))
  }, [])

  const points = useMemo(() => caps.reduce((sum, c) => sum + FLAVORS[c.flavor].points, 0), [caps])

  return { caps, addCap, removeCap, points }
}
