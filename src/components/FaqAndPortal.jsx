import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import { FAQS, PORTAL_CARDS } from '../data/siteData'
import { getIcon } from './uiHelpers'
import MagneticButton from './MagneticButton'
import SpotlightCard from './SpotlightCard'
import GlassSurface from './environment/GlassSurface'
import { DURATION, EASE_APPLE } from '../motion'

export default function FaqAndPortal({ onPortalSelect }) {
  const reduceMotion = useReducedMotion()
  const [openFaq, setOpenFaq] = useState(0)

  const featuredPortal = PORTAL_CARDS[0] // WhatsApp Official
  const otherPortals = PORTAL_CARDS.slice(1)
  const FeaturedIcon = getIcon(featuredPortal.icon)

  return (
    <>
      {/* Centralized Portal Section */}
      <section id="portal" className="section-optical-tint py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: DURATION.reveal, ease: EASE_APPLE }}
            className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <div>
              <p className="text-[13px] font-semibold text-[var(--accent-text)]">
                Centralized Portal
              </p>
              <h2 className="mt-2 font-heading text-[32px] leading-[1.12] font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[40px]">
                Every doorway in{' '}
                <span
                  className="font-normal italic text-[var(--accent-text)]"
                  style={{ fontFamily: 'var(--font-serif)', fontSize: '1.14em' }}
                >
                  one place.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
              Start in our official WhatsApp community, then open any coaching room,
              branding cohort, or venture syndicate directly.
            </p>
          </motion.div>

          {/* Featured WhatsApp Official Card */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.99 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: DURATION.reveal, ease: EASE_APPLE }}
            className="mt-10"
          >
            <GlassSurface
              snowVariant="nav"
              snowScale={1.05}
              denseDroplets
              className="glass-featured rounded-[24px] p-7 sm:p-9"
            >
              <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[12px] font-medium"
                  style={{
                    borderColor: 'var(--featured-border)',
                    backgroundColor: 'rgba(255,255,255,0.08)',
                    color: 'var(--featured-text)',
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                  {featuredPortal.tag} · 6,000+ members
                </div>
                <div className="mt-4 flex items-start gap-4 sm:items-center">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: '#1F1C16',
                    }}
                  >
                    <FeaturedIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3
                      className="font-heading text-[24px] font-semibold tracking-[-0.025em] sm:text-[28px]"
                      style={{ color: 'var(--featured-text)' }}
                    >
                      {featuredPortal.name}
                    </h3>
                    <p
                      className="mt-1 text-[15px] leading-relaxed"
                      style={{ color: 'var(--featured-muted)' }}
                    >
                      {featuredPortal.desc} Get instant access to weekly speaking
                      rooms, hackathon drops, and live project openings.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <MagneticButton
                  as="a"
                  href={featuredPortal.href}
                  target="_blank"
                  rel="noreferrer"
                  variant="champagne"
                  tilt={4}
                  className="inline-flex h-12 items-center px-6 text-[14.5px] font-semibold"
                >
                  {featuredPortal.actionLabel}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>
                <button
                  type="button"
                  onClick={() => onPortalSelect(featuredPortal)}
                  className="inline-flex h-12 cursor-pointer items-center rounded-xl border px-5 text-[14px] font-medium transition-colors hover:bg-white/14"
                  style={{
                    borderColor: 'var(--featured-border)',
                    backgroundColor: 'rgba(255,255,255,0.06)',
                    color: 'var(--featured-text)',
                  }}
                >
                  Quick RSVP
                </button>
              </div>
              </div>
            </GlassSurface>
          </motion.div>

          {/* Supporting Portal Access Cards */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherPortals.map((card, idx) => {
              const Icon = getIcon(card.icon)
              return (
                <SpotlightCard
                  key={card.id}
                  glass
                  maxTilt={2}
                  snowVariant={['driftC', 'driftA', 'driftB'][idx % 3]}
                  snowScale={0.8}
                  role="button"
                  tabIndex={0}
                  onClick={() => onPortalSelect(card)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onPortalSelect(card)
                    }
                  }}
                  className={`flex cursor-pointer flex-col p-5 ${
                    idx === otherPortals.length - 1
                      ? 'sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:justify-between'
                      : ''
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--glass-well-bg)] text-[var(--text-primary)] transition-all duration-200 group-hover:scale-105 group-hover:border-[var(--accent-border)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent-text)]">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-heading text-[16px] font-semibold text-[var(--text-primary)]">
                          {card.name}
                        </h3>
                        <span className="rounded-md bg-[var(--glass-well-bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                          {card.tag}
                        </span>
                      </div>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                        {card.desc}
                      </p>
                    </div>
                  </div>

                  <div
                    className={
                      idx === otherPortals.length - 1
                        ? 'mt-4 shrink-0 lg:mt-0 lg:pl-6'
                        : 'mt-auto pt-4'
                    }
                  >
                    <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--accent-text)]">
                      {card.actionLabel}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </SpotlightCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="section-subtle-band border-t border-[var(--border)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: DURATION.reveal, ease: EASE_APPLE }}
              className="lg:col-span-4"
            >
              <p className="text-[13px] font-semibold text-[var(--sage-text)]">
                Frequently Asked
              </p>
              <h2 className="mt-2 font-heading text-[30px] leading-[1.14] font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[34px]">
                Questions before your first session.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                Straight answers on joining, speaking nervousness, live projects, and
                campus chapters.
              </p>
            </motion.div>

            <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-8">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx
                const panelId = `faq-panel-${idx}`
                const buttonId = `faq-trigger-${idx}`
                return (
                  <div key={faq.question}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[var(--accent-text)]"
                      >
                        <span className="font-heading text-[16px] font-semibold leading-snug text-[var(--text-primary)] sm:text-[17px]">
                          {faq.question}
                        </span>
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
                            isOpen
                              ? 'rotate-45 border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
                              : 'border-[var(--border)] bg-[var(--glass-well-bg)] text-[var(--text-secondary)]'
                          }`}
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.26, ease: EASE_APPLE }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-10 text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
