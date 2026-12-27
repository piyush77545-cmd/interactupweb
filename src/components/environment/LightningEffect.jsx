import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

/* Rare, distant cloud-to-cloud sheet lightning illumination.
   No harsh white flashes, no strobing, no thunder audio.
   Briefly toggles html[data-lightning="on"] so glass surfaces catch a soft reflection. */
export default function LightningEffect({
  isTabVisible = true,
  reduceMotion = false,
}) {
  const [flashOpacity, setFlashOpacity] = useState(0)

  useEffect(() => {
    if (reduceMotion || !isTabVisible) {
      setFlashOpacity(0)
      document.documentElement.removeAttribute('data-lightning')
      return
    }

    let timeoutIds = []
    let cancelled = false

    const scheduleNext = () => {
      // Calm, realistic pause: 10 to 20 seconds between distant flashes
      const delay = 10000 + Math.random() * 10000
      const mainId = window.setTimeout(() => {
        if (cancelled) return
        // Soft distant double-shimmer inside clouds
        document.documentElement.setAttribute('data-lightning', 'on')
        setFlashOpacity(0.11)

        timeoutIds.push(
          window.setTimeout(() => {
            if (!cancelled) setFlashOpacity(0.025)
          }, 120),
          window.setTimeout(() => {
            if (!cancelled) setFlashOpacity(0.085)
          }, 230),
          window.setTimeout(() => {
            if (!cancelled) {
              setFlashOpacity(0)
              document.documentElement.removeAttribute('data-lightning')
              scheduleNext()
            }
          }, 560),
        )
      }, delay)
      timeoutIds.push(mainId)
    }

    scheduleNext()

    return () => {
      cancelled = true
      timeoutIds.forEach((id) => window.clearTimeout(id))
      document.documentElement.removeAttribute('data-lightning')
    }
  }, [isTabVisible, reduceMotion])

  if (reduceMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      animate={{ opacity: flashOpacity }}
      transition={{ duration: 0.14, ease: 'easeOut' }}
      className="pointer-events-none fixed inset-0"
      style={{
        background:
          'radial-gradient(ellipse 68% 42% at 62% 10%, rgba(242, 248, 250, 0.95), rgba(220, 232, 236, 0.45) 45%, transparent 78%)',
      }}
    />
  )
}
