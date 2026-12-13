import { useCallback, useEffect, useState } from "react"

const KEY = "holii-aura-v1"

type AuraState = {
  aura: number
  done: Record<string, boolean>
  doneDay: string
  streak: number
  best: number
  lastDay: string
  days: string[]
  prev: { streak: number; lastDay: string } | null
}

export function dayKey(d = new Date()) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return `${y}-${m}-${day}`
}

function shiftDay(key: string, delta: number) {
  const [y, m, d] = key.split("-").map(Number)
  return dayKey(new Date(y, m - 1, d + delta))
}

const EMPTY: AuraState = { aura: 0, done: {}, doneDay: "", streak: 0, best: 0, lastDay: "", days: [], prev: null }

function load(): AuraState {
  try {
    const raw = localStorage.getItem(KEY)
    const s = raw ? { ...EMPTY, ...(JSON.parse(raw) as Partial<AuraState>) } : EMPTY
    const today = dayKey()
    // Missions reset every day; aura and streak history stay.
    if (s.doneDay !== today) return { ...s, done: {}, doneDay: today, prev: null }
    return s
  } catch {
    return { ...EMPTY, doneDay: dayKey() }
  }
}

export const RANKS = [
  { min: -Infinity, name: "NPC de fondo", note: "Existes. Técnicamente." },
  { min: 300, name: "Parcero promedio", note: "Ya te saludan en el parche. Por lástima, pero te saludan." },
  { min: 1000, name: "Main character", note: "Caminas como si sonara tu canción. No suena." },
  { min: 2000, name: "Sigma de Chapinero", note: "Mewing, café de especialidad y cero mensajes respondidos." },
  { min: 3000, name: "Leyenda con aura infinita", note: "Ya ni farmeas. El aura te farmea a ti." },
]

export const STREAK_BADGES = [
  { min: 0, name: "Sin racha", note: "Cero días. Tu constancia está en modo avión." },
  { min: 1, name: "Chispita", note: "Un día. Todo imperio empieza con una pereza menos." },
  { min: 3, name: "En racha", note: "Tres días seguidos. Tu mamá ya no te reconoce." },
  { min: 7, name: "Imparable", note: "Una semana entera. Esto ya es personalidad." },
  { min: 14, name: "Leyenda del parche", note: "Dos semanas. Te deberían hacer una estatua en Chapinero." },
  { min: 30, name: "Aura eterna", note: "Un mes. Ya no farmeas aura, la emites." },
]

export function streakBadge(streak: number) {
  let b = STREAK_BADGES[0]
  for (const badge of STREAK_BADGES) if (streak >= badge.min) b = badge
  const level = STREAK_BADGES.indexOf(b)
  const next = STREAK_BADGES[level + 1]
  return { ...b, level, next }
}

export function rankFor(aura: number) {
  let r = RANKS[0]
  for (const rank of RANKS) if (aura >= rank.min) r = rank
  return r
}

export function useAura() {
  const [state, setState] = useState<AuraState>(load)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state))
  }, [state])

  const today = dayKey()
  const yesterday = shiftDay(today, -1)
  // A streak is alive if the last active day is today or yesterday.
  const streak = state.lastDay === today || state.lastDay === yesterday ? state.streak : 0
  const doneToday = state.lastDay === today

  const toggleMission = useCallback((id: string, value: number) => {
    setState((s) => {
      const now = dayKey()
      const base = s.doneDay === now ? s : { ...s, done: {}, doneDay: now, prev: null }
      const on = !base.done[id]
      const done = { ...base.done, [id]: on }
      const anyDone = Object.values(done).some(Boolean)
      let { streak, lastDay, best, days, prev } = base

      if (on && lastDay !== now) {
        prev = { streak, lastDay }
        streak = lastDay === shiftDay(now, -1) ? streak + 1 : 1
        lastDay = now
        best = Math.max(best, streak)
        days = [...days.filter((d) => d !== now), now].slice(-60)
      } else if (!on && !anyDone && lastDay === now && prev) {
        streak = prev.streak
        lastDay = prev.lastDay
        days = days.filter((d) => d !== now)
        prev = null
      }

      return { ...base, aura: base.aura + (on ? value : -value), done, streak, lastDay, best, days, prev }
    })
  }, [])

  const reset = useCallback(() => setState({ ...EMPTY, doneDay: dayKey() }), [])

  const week = Array.from({ length: 7 }, (_, i) => {
    const key = shiftDay(today, i - 6)
    const [y, m, d] = key.split("-").map(Number)
    const label = ["D", "L", "M", "M", "J", "V", "S"][new Date(y, m - 1, d).getDay()]
    return { key, label, active: state.days.includes(key), isToday: key === today }
  })

  return { aura: state.aura, done: state.done, streak, best: state.best, doneToday, week, toggleMission, reset }
}
