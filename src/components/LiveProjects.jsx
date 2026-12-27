import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, Clock, MapPin, Users } from 'lucide-react'
import { LIVE_PROJECTS, PROJECT_CITIES } from '../data/projects'
import { getIcon } from './uiHelpers'
import MagneticButton from './MagneticButton'
import GlassSurface from './environment/GlassSurface'
import { DURATION, EASE_APPLE, SPRING_CONTROL } from '../motion'

export default function LiveProjects({ onApplyProject }) {
  const reduceMotion = useReducedMotion()
  const [activeId, setActiveId] = useState(LIVE_PROJECTS[0].id)
  const activeProject =
    LIVE_PROJECTS.find((p) => p.id === activeId) || LIVE_PROJECTS[0]
  const [selectedCity, setSelectedCity] = useState(activeProject.cities[0])

  useEffect(() => {
    if (!activeProject.cities.includes(selectedCity)) {
      setSelectedCity(activeProject.cities[0])
    }
  }, [activeProject, selectedCity])

  const ActiveIcon = getIcon(activeProject.icon)

  return (
    <section
      id="projects"
      className="section-subtle-band border-y border-[var(--border)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: DURATION.reveal, ease: EASE_APPLE }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="text-[13px] font-semibold text-[var(--sage-text)]">
              Live Projects
            </p>
            <h2 className="mt-2 font-heading text-[32px] leading-[1.12] font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[40px]">
              Hands-on industry{' '}
              <span
                className="font-normal italic text-[var(--accent-text)]"
                style={{ fontFamily: 'var(--font-serif)', fontSize: '1.14em' }}
              >
                execution.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
            Select a track to explore scope, skills, and active city hubs across
            India&apos;s metros and emerging markets.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left: Glass Segmented Track Selector */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: DURATION.reveal, ease: EASE_APPLE }}
            role="tablist"
            aria-label="Live project tracks"
            className="glass-segmented flex gap-1 overflow-x-auto rounded-2xl p-1.5 no-scrollbar lg:col-span-4 lg:flex-col lg:gap-1 lg:overflow-visible"
          >
            {LIVE_PROJECTS.map((track) => {
              const Icon = getIcon(track.icon)
              const isSelected = track.id === activeId
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(track.id)}
                  className={`relative flex shrink-0 cursor-pointer items-center gap-3.5 rounded-xl px-4 py-3 text-left transition-colors lg:w-full ${
                    isSelected
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-glass-thumb"
                      transition={reduceMotion ? { duration: 0 } : SPRING_CONTROL}
                      className="glass-segmented-thumb absolute inset-0 rounded-xl"
                    />
                  )}
                  <div
                    className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isSelected
                        ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
                        : 'border-transparent bg-[var(--glass-well-bg)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="relative z-10 min-w-0">
                    <p className="truncate font-heading text-[14.5px] font-semibold">
                      {track.shortLabel}
                    </p>
                    <p className="hidden text-[12px] text-[var(--text-secondary)] lg:block">
                      {track.tag} · {track.cities.length} hubs
                    </p>
                  </div>
                </button>
              )
            })}
          </motion.div>

          {/* Right: Interactive Glass Detail Panel */}
          <div className="lg:col-span-8">
            <GlassSurface
              snowVariant="driftC"
              snowScale={1.08}
              denseDroplets
              className="glass-card min-h-[420px] rounded-[24px] p-6 sm:p-8"
            >
              <div className="relative z-10 h-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.99, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.99, y: -6 }}
                  transition={{ duration: DURATION.base, ease: EASE_APPLE }}
                  className="flex h-full flex-col"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]">
                        <ActiveIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[12px] font-semibold text-[var(--accent-text)]">
                          {activeProject.tag}
                        </span>
                        <h3 className="mt-0.5 font-heading text-[24px] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
                          {activeProject.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 text-[12.5px] font-medium text-[var(--text-secondary)]">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--glass-well-bg)] px-2.5 py-1">
                        <Clock className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                        {activeProject.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--glass-well-bg)] px-2.5 py-1">
                        <Users className="h-3.5 w-3.5 text-[var(--text-tertiary)]" />
                        {activeProject.cohort}
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 font-heading text-[17px] font-semibold text-[var(--text-primary)]">
                    {activeProject.headline}
                  </p>
                  <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
                    {activeProject.description}
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-12">
                    <div className="glass-well rounded-2xl p-4 sm:col-span-7">
                      <p className="text-[12px] font-semibold text-[var(--text-primary)]">
                        Key Deliverables
                      </p>
                      <ul className="mt-3 space-y-2">
                        {activeProject.deliverables.map((item, idx) => (
                          <motion.li
                            key={item}
                            initial={reduceMotion ? false : { opacity: 0, x: -5 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.22,
                              delay: idx * 0.04,
                              ease: EASE_APPLE,
                            }}
                            className="flex items-start gap-2.5 text-[13.5px] leading-snug text-[var(--text-primary)]"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--sage-text)]" />
                            <span>{item}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <div className="glass-well rounded-2xl p-4 sm:col-span-5">
                      <p className="text-[12px] font-semibold text-[var(--text-primary)]">
                        Skills Involved
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {activeProject.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[12.5px] font-medium text-[var(--text-primary)]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* City Hub Chips + CTA */}
                  <div className="mt-auto pt-7">
                    <div className="flex flex-col gap-5 border-t border-[var(--border)] pt-5 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-[var(--text-primary)]">
                          <MapPin className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                          City Hubs
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {PROJECT_CITIES.map((city) => {
                            const available = activeProject.cities.includes(city)
                            const isPicked = available && selectedCity === city
                            return (
                              <motion.button
                                key={city}
                                type="button"
                                disabled={!available}
                                onClick={() => setSelectedCity(city)}
                                aria-pressed={isPicked}
                                whileTap={
                                  !available || reduceMotion
                                    ? undefined
                                    : { scale: 0.96 }
                                }
                                className={`rounded-lg border px-2.5 py-1 text-[12px] font-medium transition-colors ${
                                  !available
                                    ? 'cursor-not-allowed border-[var(--border)] bg-transparent text-[var(--text-tertiary)] line-through opacity-60'
                                    : isPicked
                                      ? 'cursor-pointer border-[var(--ink-btn-bg)] bg-[var(--ink-btn-bg)] text-[var(--ink-btn-text)]'
                                      : 'cursor-pointer border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)]'
                                }`}
                              >
                                {city}
                              </motion.button>
                            )
                          })}
                        </div>
                      </div>

                      <MagneticButton
                        type="button"
                        onClick={() => onApplyProject(activeProject, selectedCity)}
                        variant="champagne"
                        tilt={4}
                        className="inline-flex h-10 shrink-0 items-center justify-center px-5 text-[13.5px] font-semibold"
                      >
                        Apply for {selectedCity}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </MagneticButton>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
              </div>
            </GlassSurface>
          </div>
        </div>
      </div>
    </section>
  )
}
