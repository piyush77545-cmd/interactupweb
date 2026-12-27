import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { STATS } from '../data/siteData'
import SpotlightCard from './SpotlightCard'
import { DURATION, EASE_APPLE } from '../motion'

function AnimatedMetric({ target, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduceMotion = useReducedMotion()
  const [value, setValue] = useState(target)

  useEffect(() => {
    if (!inView || reduceMotion) {
      setValue(target)
      return
    }
    const start = performance.now()
    const duration = 950
    let rafId
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1)
      setValue(Math.round((1 - Math.pow(1 - t, 3)) * target))
      if (t < 1) rafId = requestAnimationFrame(step)
    }
    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [inView, reduceMotion, target])

  return (
    <span ref={ref} className="tabular-nums">
      {value.toLocaleString('en-IN')}
      {suffix}
    </span>
  )
}

export default function StatsStrip() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      aria-label="Community statistics"
      className="section-subtle-band border-y border-[var(--border)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: DURATION.reveal,
                delay: idx * 0.06,
                ease: EASE_APPLE,
              }}
            >
              <SpotlightCard
                glass
                maxTilt={2}
                snowVariant={['driftA', 'driftC', 'driftB', 'driftA'][idx % 4]}
                snowScale={0.85}
                className="p-6"
              >
                <p className="font-heading text-[36px] font-semibold leading-none tracking-[-0.035em] text-[var(--text-primary)] sm:text-[40px]">
                  <AnimatedMetric target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2.5 text-[14.5px] font-semibold text-[var(--text-primary)]">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                  {stat.sub}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
