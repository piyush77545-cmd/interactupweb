import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { ECOSYSTEMS, ECOSYSTEM_CATEGORIES } from '../data/ecosystems'
import { EDITORIAL_BADGES, getIcon } from './uiHelpers'
import SpotlightCard from './SpotlightCard'
import { DURATION, EASE_APPLE, SPRING_CONTROL } from '../motion'

export default function Ecosystems({ onSelectEcosystem }) {
  const reduceMotion = useReducedMotion()
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filtered =
    selectedCategory === 'all'
      ? ECOSYSTEMS
      : ECOSYSTEMS.filter((item) => item.category === selectedCategory)

  return (
    <section id="ecosystems" className="hero-optical-bg py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.98, y: 10 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: DURATION.reveal, ease: EASE_APPLE }}
          className="text-center"
        >
          <p className="text-[13px] font-semibold text-[var(--accent-text)]">
            13+ Specialized Ecosystems
          </p>
          <h2 className="mt-2 font-heading text-[32px] leading-[1.12] font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[40px]">
            Built around how you{' '}
            <span
              className="font-normal italic text-[var(--accent-text)]"
              style={{ fontFamily: 'var(--font-serif)', fontSize: '1.14em' }}
            >
              actually grow.
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
            Filter across soft skills, hard skills, startup execution, and global
            wellness circles—each run by active community moderators.
          </p>
        </motion.div>

        {/* Apple Segmented Control Filter Bar */}
        <div className="mt-10 flex justify-start overflow-x-auto pb-1 no-scrollbar sm:justify-center">
          <div
            role="tablist"
            aria-label="Filter ecosystems by category"
            className="glass-segmented inline-flex shrink-0 items-center gap-0.5 rounded-2xl p-1"
          >
            {ECOSYSTEM_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative shrink-0 cursor-pointer rounded-xl px-4 py-2 text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="eco-glass-segment"
                      transition={reduceMotion ? { duration: 0 } : SPRING_CONTROL}
                      className="glass-segmented-thumb absolute inset-0 rounded-xl"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Three-Column Liquid Glass Grid */}
        <motion.div
          layout={!reduceMotion}
          className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((eco, idx) => {
              const Icon = getIcon(eco.icon)
              return (
                <motion.div
                  key={eco.id}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: DURATION.base, ease: EASE_APPLE }}
                >
                  <SpotlightCard
                    glass
                    maxTilt={2.1}
                    snowVariant={['driftA', 'driftB', 'driftC'][idx % 3]}
                    snowScale={0.86}
                    role="button"
                    tabIndex={0}
                    onClick={() => onSelectEcosystem(eco)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        onSelectEcosystem(eco)
                      }
                    }}
                    className="flex h-full cursor-pointer flex-col p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--glass-well-bg)] text-[var(--text-primary)] transition-all duration-200 group-hover:scale-105 group-hover:-rotate-3 group-hover:border-[var(--accent-border)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent-text)]">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <span
                        className={`rounded-md border px-2.5 py-0.5 text-[11.5px] font-medium ${EDITORIAL_BADGES.neutral}`}
                      >
                        {eco.cadence}
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-[17.5px] font-semibold text-[var(--text-primary)]">
                      {eco.name}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                      {eco.summary}
                    </p>

                    <div className="mt-auto pt-5">
                      <div className="flex items-center justify-between border-t border-[var(--border)] pt-3.5">
                        <span className="text-[12px] font-medium text-[var(--text-secondary)]">
                          {eco.categoryLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--accent-text)]">
                          Explore
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
