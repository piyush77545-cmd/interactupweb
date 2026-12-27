import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { RAIN_INTENSITIES } from '../../data/themes'

/* Single shared Canvas multi-layer diagonal rain renderer (3 parallax depth layers).
   Scaled for mobile, paused when tab hidden, calm static mist under reduced-motion. */
export default function RainEffect({
  intensity = 'steady',
  isTabVisible = true,
  reduceMotion = false,
}) {
  const canvasRef = useRef(null)
  const factor =
    RAIN_INTENSITIES.find((r) => r.id === intensity)?.factor ?? 1

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || reduceMotion) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })

    const isMobile = width < 768
    const baseCount = isMobile ? 75 : 155
    const totalDrops = Math.round(baseCount * factor)

    // Create 3 distinct depth layers (far fine mist, mid steady, sparse fast near)
    const drops = Array.from({ length: totalDrops }, (_, i) => {
      const r = i / totalDrops
      const layer = r < 0.5 ? 0 : r < 0.86 ? 1 : 2
      const length =
        layer === 0
          ? 12 + Math.random() * 12
          : layer === 1
            ? 20 + Math.random() * 18
            : 30 + Math.random() * 24
      const speedY =
        layer === 0
          ? 7.5 + Math.random() * 3.5
          : layer === 1
            ? 12 + Math.random() * 5
            : 17 + Math.random() * 6
      const windX =
        layer === 0
          ? -1.4 - Math.random() * 0.5
          : layer === 1
            ? -2.5 - Math.random() * 0.9
            : -3.6 - Math.random() * 1.1
      return {
        x: Math.random() * (width + 200),
        y: Math.random() * height,
        length,
        speedY,
        windX,
        alpha:
          layer === 0
            ? 0.14 + Math.random() * 0.12
            : layer === 1
              ? 0.22 + Math.random() * 0.16
              : 0.34 + Math.random() * 0.2,
        width: layer === 0 ? 0.7 : layer === 1 ? 1.0 : 1.4,
        layer,
      }
    })

    let rafId
    let lastTime = performance.now()
    let gustPhase = 0

    const draw = (now) => {
      const dt = Math.min((now - lastTime) / 16.67, 2.2)
      lastTime = now
      gustPhase += 0.004 * dt
      const gust = Math.sin(gustPhase) * 0.35

      ctx.clearRect(0, 0, width, height)
      ctx.lineCap = 'round'

      for (let i = 0; i < drops.length; i++) {
        const d = drops[i]
        const dx = d.windX + gust * (d.layer + 1) * 0.25
        const dy = d.speedY

        // Tail angle matches actual velocity vector
        const norm = Math.hypot(dx, dy) || 1
        const tx = (dx / norm) * d.length
        const ty = (dy / norm) * d.length

        ctx.strokeStyle =
          d.layer === 2
            ? `rgba(245, 250, 250, ${d.alpha})`
            : `rgba(72, 92, 92, ${d.alpha})`
        ctx.lineWidth = d.width
        ctx.beginPath()
        ctx.moveTo(d.x, d.y)
        ctx.lineTo(d.x - tx, d.y - ty)
        ctx.stroke()

        d.x += dx * dt
        d.y += dy * dt

        if (d.y > height + 40 || d.x < -80) {
          d.y = -20 - Math.random() * 80
          d.x = Math.random() * (width + 240)
        }
      }

      rafId = requestAnimationFrame(draw)
    }

    if (isTabVisible) {
      rafId = requestAnimationFrame(draw)
    }

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [factor, isTabVisible, reduceMotion])

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-0"
    >
      {reduceMotion ? (
        /* Static subtle diagonal rain mist for reduced motion */
        <div
          className="h-full w-full opacity-25"
          style={{
            backgroundImage:
              'repeating-linear-gradient(104deg, rgba(72,92,92,0.16) 0px, rgba(72,92,92,0.16) 1px, transparent 1px, transparent 28px)',
          }}
        />
      ) : (
        <canvas ref={canvasRef} className="block h-full w-full" />
      )}
    </motion.div>
  )
}
