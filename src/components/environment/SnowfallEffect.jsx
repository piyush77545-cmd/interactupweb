import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

/* Single shared Canvas multi-layer snowfall renderer (3 depth layers).
   Soft organic flakes, gentle sinusoidal wind drift, mobile-optimized counts. */
export default function SnowfallEffect({
  isTabVisible = true,
  reduceMotion = false,
}) {
  const canvasRef = useRef(null)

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
    const count = isMobile ? 42 : 88

    const flakes = Array.from({ length: count }, (_, i) => {
      const r = i / count
      const layer = r < 0.5 ? 0 : r < 0.85 ? 1 : 2
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius:
          layer === 0
            ? 1.1 + Math.random() * 1.1
            : layer === 1
              ? 2.0 + Math.random() * 1.4
              : 3.1 + Math.random() * 1.8,
        speedY:
          layer === 0
            ? 0.42 + Math.random() * 0.35
            : layer === 1
              ? 0.78 + Math.random() * 0.45
              : 1.2 + Math.random() * 0.55,
        driftAmp:
          layer === 0 ? 0.25 : layer === 1 ? 0.48 : 0.75,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: 0.008 + Math.random() * 0.012,
        alpha:
          layer === 0
            ? 0.42 + Math.random() * 0.2
            : layer === 1
              ? 0.65 + Math.random() * 0.2
              : 0.8 + Math.random() * 0.16,
      }
    })

    let rafId
    let lastTime = performance.now()

    const draw = (now) => {
      const dt = Math.min((now - lastTime) / 16.67, 2.2)
      lastTime = now

      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i]
        f.phase += f.phaseSpeed * dt
        f.y += f.speedY * dt
        f.x += (Math.sin(f.phase) * f.driftAmp + 0.18) * dt

        if (f.y > height + 10) {
          f.y = -10
          f.x = Math.random() * width
        }
        if (f.x > width + 10) f.x = -10
        if (f.x < -10) f.x = width + 10

        ctx.beginPath()
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`
        ctx.fill()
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
  }, [isTabVisible, reduceMotion])

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-0"
    >
      {reduceMotion ? (
        <div
          className="h-full w-full opacity-55"
          style={{
            backgroundImage:
              'radial-gradient(2px 2px at 18% 22%, rgba(255,255,255,0.85), transparent), radial-gradient(2.5px 2.5px at 74% 38%, rgba(255,255,255,0.75), transparent), radial-gradient(1.5px 1.5px at 42% 68%, rgba(255,255,255,0.8), transparent)',
            backgroundSize: '260px 260px',
          }}
        />
      ) : (
        <canvas ref={canvasRef} className="block h-full w-full" />
      )}
    </motion.div>
  )
}
