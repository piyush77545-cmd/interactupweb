import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Calendar, Users } from 'lucide-react'
import { COMPETITIONS } from '../data/competitions'
import { EDITORIAL_BADGES, getIcon } from './uiHelpers'
import SpotlightCard from './SpotlightCard'
import MagneticButton from './MagneticButton'
import { DURATION, EASE_APPLE } from '../motion'

export default function Competitions({ onApply }) {
  const reduceMotion = useReducedMotion()

  const nexus = COMPETITIONS.find((c) => c.id === 'nexus-hackathon')
  const coFounder = COMPETITIONS.find((c) => c.id === 'co-founder')
  const featuredArenas = [nexus, coFounder].filter(Boolean)
  const otherArenas = COMPETITIONS.filter(
    (c) => c.id !== 'nexus-hackathon' && c.id !== 'co-founder',
  )

  return (
    <section id="arenas" className="section-optical-tint py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: DURATION.base, ease: EASE_APPLE }}
              className="text-[13px] font-semibold text-[var(--accent-text)]"
            >
              Active Arenas
            </motion.p>
            <motion.h2
              initial={
                reduceMotion
                  ? false
                  : { clipPath: 'inset(0 100% 0 0)', opacity: 0 }
              }
              whileInView={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: DURATION.headline, ease: EASE_APPLE }}
              className="mt-2 font-heading text-[32px] leading-[1.12] font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[40px]"
            >
              Don&apos;t just watch.{' '}
              <span
                className="font-normal italic text-[var(--accent-text)]"
                style={{ fontFamily: 'var(--font-serif)', fontSize: '1.14em' }}
              >
                Jump in.
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: DURATION.reveal, delay: 0.1, ease: EASE_APPLE }}
            className="max-w-md text-[15.5px] leading-relaxed text-[var(--text-secondary)]"
          >
            Competitions, hackathons, debates, and community mixers open right now—free
            to enter for students, professionals, and founders.
          </motion.p>
        </div>

        {/* Highlighted Liquid Glass Flagship Row */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {featuredArenas.map((arena, idx) => {
            const Icon = getIcon(arena.icon)
            return (
              <motion.div
                key={arena.id}
                initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.99 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: DURATION.reveal,
                  delay: idx * 0.08,
                  ease: EASE_APPLE,
                }}
              >
                <SpotlightCard
                  glass
                  maxTilt={2.1}
                  snowVariant={idx === 0 ? 'driftA' : 'driftC'}
                  snowScale={1.08}
                  denseDroplets
                  className="flex h-full flex-col p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] font-medium ${EDITORIAL_BADGES.champagne}`}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: 'var(--accent)' }}
                        />
                        {arena.id === 'nexus-hackathon' ? 'NEXUS Highlight' : 'Featured'}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-1 text-[11.5px] font-medium ${EDITORIAL_BADGES.neutral}`}
                      >
                        {arena.category}
                      </span>
                    </div>
                  </div>

                  <p className="mt-6 text-[13px] font-semibold text-[var(--accent-text)]">
                    {arena.highlight}
                  </p>
                  <h3 className="mt-1.5 font-heading text-[22px] leading-snug font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[24px]">
                    {arena.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {arena.summary}
                  </p>

                  <div className="mt-auto pt-7">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
                      <div className="flex flex-wrap items-center gap-4 text-[12.5px] font-medium text-[var(--text-secondary)]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                          {arena.deadline}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5 text-[var(--text-tertiary)]" />
                          {arena.teamSize}
                        </span>
                      </div>

                      <MagneticButton
                        type="button"
                        onClick={() => onApply(arena)}
                        variant="primary"
                        tilt={4}
                        className="inline-flex h-10 items-center px-4 text-[13.5px] font-semibold"
                      >
                        Explore Arena
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </MagneticButton>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>

        {/* Remaining Arena Cards (subtle glass surfaces) */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {otherArenas.map((arena, idx) => {
            const Icon = getIcon(arena.icon)
            return (
              <motion.div
                key={arena.id}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: DURATION.reveal,
                  delay: (idx % 2) * 0.06,
                  ease: EASE_APPLE,
                }}
              >
                <SpotlightCard
                  glass
                  maxTilt={2}
                  snowVariant={['driftB', 'driftA', 'driftC', 'driftB'][idx % 4]}
                  snowScale={0.92}
                  className="flex h-full flex-col p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--glass-well-bg)] text-[var(--text-primary)] transition-colors duration-200 group-hover:border-[var(--accent-border)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent-text)]">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <span
                      className={`rounded-md border px-2.5 py-1 text-[11.5px] font-medium ${EDITORIAL_BADGES.sage}`}
                    >
                      {arena.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-[18.5px] font-semibold leading-snug text-[var(--text-primary)]">
                    {arena.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
                    {arena.summary}
                  </p>

                  <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                      <span className="text-[12.5px] font-medium text-[var(--text-secondary)]">
                        {arena.highlight} · {arena.deadline}
                      </span>
                      <MagneticButton
                        type="button"
                        onClick={() => onApply(arena)}
                        variant="minimal"
                        className="inline-flex shrink-0 items-center gap-1 py-1 text-[13.5px] font-semibold"
                      >
                        Learn More
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </MagneticButton>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
