import { useEffect, useState } from "react"

const cache = new Map<string, Promise<string>>()

/**
 * Removes the white studio background of a product photo in the browser:
 * flood-fills near-white pixels connected to the image border and turns them
 * transparent, feathering the edge so the cutout looks clean. Returns a PNG
 * data URL (or the original src while processing / on failure).
 */
function cutout(src: string): Promise<string> {
  const cached = cache.get(src)
  if (cached) return cached
  const job = new Promise<string>((resolve) => {
    const img = new Image()
    img.decoding = "async"
    img.onload = () => {
      try {
        // Render at 2K (2048px longest edge), upscaling small sources with
        // high-quality smoothing so the can stays crisp on retina screens.
        const max = 2048
        const ratio = max / Math.max(img.naturalWidth, img.naturalHeight)
        const w = Math.round(img.naturalWidth * ratio)
        const h = Math.round(img.naturalHeight * ratio)
        const canvas = document.createElement("canvas")
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext("2d", { willReadFrequently: true })
        if (!ctx) return resolve(src)
        ctx.imageSmoothingEnabled = true
        ctx.imageSmoothingQuality = "high"
        ctx.drawImage(img, 0, 0, w, h)
        // Already a transparent PNG? Use the original file untouched (sharpest).
        const corners = [ctx.getImageData(0, 0, 1, 1), ctx.getImageData(w - 1, 0, 1, 1), ctx.getImageData(0, h - 1, 1, 1), ctx.getImageData(w - 1, h - 1, 1, 1)]
        if (corners.every((c) => c.data[3] < 10)) return resolve(src)
        const data = ctx.getImageData(0, 0, w, h)
        const px = data.data
        const isBg = (i: number) => {
          const r = px[i], g = px[i + 1], b = px[i + 2]
          const mn = Math.min(r, g, b)
          const mx = Math.max(r, g, b)
          return mn >= 222 && mx - mn <= 28
        }
        const removed = new Uint8Array(w * h)
        const stack: number[] = []
        for (let x = 0; x < w; x++) {
          stack.push(x, (h - 1) * w + x)
        }
        for (let y = 0; y < h; y++) {
          stack.push(y * w, y * w + w - 1)
        }
        while (stack.length) {
          const p = stack.pop() as number
          if (removed[p]) continue
          if (!isBg(p * 4)) continue
          removed[p] = 1
          const x = p % w
          const y = (p - x) / w
          if (x > 0) stack.push(p - 1)
          if (x < w - 1) stack.push(p + 1)
          if (y > 0) stack.push(p - w)
          if (y < h - 1) stack.push(p + w)
        }
        for (let p = 0; p < w * h; p++) {
          const i = p * 4
          if (removed[p]) {
            px[i + 3] = 0
            continue
          }
          const x = p % w
          const edge =
            (x > 0 && removed[p - 1]) ||
            (x < w - 1 && removed[p + 1]) ||
            (p - w >= 0 && removed[p - w]) ||
            (p + w < w * h && removed[p + w])
          if (edge) {
            const mn = Math.min(px[i], px[i + 1], px[i + 2])
            const a = Math.max(0, Math.min(1, (255 - mn) / 70))
            px[i + 3] = Math.round(px[i + 3] * Math.max(0.35, a))
          }
        }
        ctx.putImageData(data, 0, 0)
        resolve(canvas.toDataURL("image/png"))
      } catch {
        resolve(src)
      }
    }
    img.onerror = () => resolve(src)
    img.src = src
  })
  cache.set(src, job)
  return job
}

export function useCutout(src: string) {
  const [out, setOut] = useState<{ src: string; ready: boolean }>({ src, ready: false })
  useEffect(() => {
    let alive = true
    cutout(src).then((url) => {
      if (alive) setOut({ src: url, ready: true })
    })
    return () => {
      alive = false
    }
  }, [src])
  return out
}
