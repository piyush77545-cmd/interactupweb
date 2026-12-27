import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react'
import { PARTNERSHIP_BENEFITS } from '../data/partnerships'
import { EDITORIAL_BADGES, getIcon } from './uiHelpers'
import SpotlightCard from './SpotlightCard'
import MagneticButton from './MagneticButton'
import { DURATION, EASE_APPLE } from '../motion'

export default function Partnerships({ onPartnerClick }) {
  const reduceMotion = useReducedMotion()
  const trackRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  function scrollToIndex(idx) {
    const clamped = Math.max(0, Math.min(PARTNERSHIP_BENEFITS.length - 1, idx))
    setActiveIndex(clamped)
    const card = trackRef.current?.children[clamped]
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' })
    }
  }

  function handleScroll() {
    if (!trackRef.current) return
    const width = trackRef.current.firstChild?.offsetWidth || 340
    const next = Math.round(trackRef.current.scrollLeft / (width + 20))
    if (next >= 0 && next < PARTNERSHIP_BENEFITS.length) {
      setActiveIndex(next)
    }
  }

  return (
    <section
      id="partnerships"
      className="section-subtle-band border-y border-[var(--border)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: DURATION.reveal, ease: EASE_APPLE }}
          className="flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <p className="text-[13px] font-semibold text-[var(--sage-text)]">
              University Partnerships
            </p>
            <h2 className="mt-2 font-heading text-[32px] leading-[1.12] font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[40px]">
              Seven benefits for{' '}
              <span
                className="font-normal italic text-[var(--accent-text)]"
                style={{ fontFamily: 'var(--font-serif)', fontSize: '1.14em' }}
              >
                partner campuses.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <MagneticButton
              type="button"
              onClick={() => scrollToIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
              variant="secondary"
              tilt={3}
              aria-label="Previous campus benefit"
              className="flex h-10 w-10 items-center justify-center disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              disabled={activeIndex === PARTNERSHIP_BENEFITS.length - 1}
              variant="secondary"
              tilt={3}
              aria-label="Next campus benefit"
              className="flex h-10 w-10 items-center justify-center disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton
              type="button"
              onClick={onPartnerClick}
              variant="primary"
              tilt={4}
              className="ml-1 inline-flex h-10 items-center px-4 text-[13.5px] font-semibold"
            >
              Partner Campus
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </MagneticButton>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: DURATION.reveal, delay: 0.08, ease: EASE_APPLE }}
          ref={trackRef}
          onScroll={handleScroll}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 no-scrollbar"
        >
          {PARTNERSHIP_BENEFITS.map((benefit, idx) => {
            const Icon = getIcon(benefit.icon)
            return (
              <div
                key={benefit.id}
                className="w-[86%] shrink-0 snap-start sm:w-[48%] lg:w-[32%]"
              >
                <SpotlightCard
                  glass
                  maxTilt={2}
                  snowVariant={['driftB', 'driftC', 'driftA'][idx % 3]}
                  snowScale={0.85}
                  className="flex h-full min-h-[296px] flex-col p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--glass-well-bg)] text-[var(--text-primary)] transition-colors group-hover:border-[var(--accent-border)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent-text)]">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <span
                      className={`rounded-md border px-2.5 py-0.5 text-[11.5px] font-medium ${EDITORIAL_BADGES.champagne}`}
                    >
                      {benefit.metric}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-[18.5px] font-semibold text-[var(--text-primary)]">
                    <span className="mr-2 text-[13px] font-medium text-[var(--text-tertiary)]">
                      {benefit.number}
                    </span>
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                    {benefit.summary}
                  </p>

                  <div className="mt-auto pt-5">
                    <ul className="space-y-2 border-t border-[var(--border)] pt-4">
                      {benefit.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-[13px] leading-snug text-[var(--text-primary)]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--sage-text)]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </div>
            )
          })}
        </motion.div>

        <div className="mt-3 flex items-center justify-center gap-1.5">
          {PARTNERSHIP_BENEFITS.map((b, idx) => (
            <button
              key={b.id}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`View ${b.title}`}
              className="h-1.5 cursor-pointer rounded-full transition-all duration-300"
              style={{
                width: activeIndex === idx ? '24px' : '6px',
                backgroundColor:
                  activeIndex === idx ? 'var(--accent)' : 'var(--border-strong)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
