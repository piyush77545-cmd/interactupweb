import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
  X,
} from 'lucide-react'
import { CIRCLE_MATCH_OPTIONS } from '../data/siteData'
import { ECOSYSTEMS } from '../data/ecosystems'
import { getIcon } from './uiHelpers'
import MagneticButton from './MagneticButton'
import GlassSurface from './environment/GlassSurface'
import { SPRING_MODAL } from '../motion'

export default function ActionModal({ modal, onClose }) {
  const reduceMotion = useReducedMotion()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [org, setOrg] = useState('')
  const [city, setCity] = useState('Delhi NCR')
  const [submitted, setSubmitted] = useState(false)

  const [goal, setGoal] = useState(null)
  const [stage, setStage] = useState(null)

  useEffect(() => {
    setSubmitted(false)
    setName('')
    setEmail('')
    setOrg('')
    setCity(modal?.initialCity || 'Delhi NCR')
    setGoal(null)
    setStage(null)
  }, [modal])

  useEffect(() => {
    if (!modal) return
    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [modal, onClose])

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    setSubmitted(true)
  }

  const matchedEcosystems =
    goal && CIRCLE_MATCH_OPTIONS.recommendations[goal]
      ? CIRCLE_MATCH_OPTIONS.recommendations[goal]
          .map((id) => ECOSYSTEMS.find((e) => e.id === id))
          .filter(Boolean)
      : []

  return (
    <AnimatePresence>
      {modal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-md"
          style={{ backgroundColor: 'var(--modal-scrim)' }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
            transition={reduceMotion ? { duration: 0 } : SPRING_MODAL}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-lg"
          >
            <GlassSurface
              snowVariant="driftA"
              snowScale={0.95}
              denseDroplets
              className="glass-modal max-h-[90vh] overflow-y-auto rounded-[24px] p-6 sm:p-7"
            >
              <div className="relative z-10">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-0 right-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--glass-well-bg)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* DISCOVER INTERACTUP / CIRCLE MATCHER */}
            {modal.type === 'circle' && (
              <div>
                <p className="text-[12.5px] font-semibold text-[var(--accent-text)]">
                  Discover InteractUp
                </p>
                <h3 className="mt-1.5 pr-8 font-heading text-[24px] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
                  Find your starting circle
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                  Pick your focus and current stage to see which InteractUp ecosystems
                  fit you best.
                </p>

                <div className="mt-6">
                  <p className="text-[12.5px] font-semibold text-[var(--text-primary)]">
                    1. What brings you here?
                  </p>
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {CIRCLE_MATCH_OPTIONS.goals.map((g) => {
                      const Icon = getIcon(g.icon)
                      const active = goal === g.id
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => setGoal(g.id)}
                          className={`flex cursor-pointer items-center gap-2.5 rounded-xl border p-3 text-left text-[13px] font-medium transition-colors ${
                            active
                              ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                              : 'border-[var(--border)] bg-[var(--glass-well-bg)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                          }`}
                        >
                          <Icon className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                          <span>{g.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-[12.5px] font-semibold text-[var(--text-primary)]">
                    2. Your current stage
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {CIRCLE_MATCH_OPTIONS.stages.map((s) => {
                      const active = stage === s.id
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setStage(s.id)}
                          className={`cursor-pointer rounded-lg border px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                            active
                              ? 'border-[var(--ink-btn-bg)] bg-[var(--ink-btn-bg)] text-[var(--ink-btn-text)]'
                              : 'border-[var(--border)] bg-[var(--glass-well-bg)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {s.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {goal && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4"
                  >
                    <p className="text-[12px] font-semibold text-[var(--accent-text)]">
                      Recommended starting trio
                    </p>
                    <div className="mt-2.5 space-y-2">
                      {matchedEcosystems.map((eco) => {
                        const EcoIcon = getIcon(eco.icon)
                        return (
                          <div
                            key={eco.id}
                            className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5"
                          >
                            <div className="flex items-center gap-3">
                              <EcoIcon className="h-4 w-4 text-[var(--accent-text)]" />
                              <div>
                                <p className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                                  {eco.name}
                                </p>
                                <p className="text-[11.5px] text-[var(--text-secondary)]">
                                  {eco.cadence}
                                </p>
                              </div>
                            </div>
                            <span className="text-[11.5px] font-semibold text-[var(--sage-text)]">
                              Match
                            </span>
                          </div>
                        )
                      })}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <MagneticButton
                        as="a"
                        href="https://interactup.in"
                        target="_blank"
                        rel="noreferrer"
                        variant="champagne"
                        tilt={3.5}
                        className="inline-flex h-10 flex-1 items-center justify-center px-4 text-[13.5px] font-semibold"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Join WhatsApp Official
                      </MagneticButton>
                      <MagneticButton
                        as="a"
                        href="#ecosystems"
                        onClick={onClose}
                        variant="secondary"
                        tilt={3}
                        className="inline-flex h-10 items-center justify-center px-4 text-[13px] font-semibold"
                      >
                        View all 13
                        <ArrowRight className="h-3.5 w-3.5" />
                      </MagneticButton>
                    </div>
                  </motion.div>
                )}
              </div>
            )}

            {/* APPLICATION / PARTNERSHIP FORM */}
            {modal.type !== 'circle' && (
              <div>
                {!submitted ? (
                  <>
                    <div className="flex flex-wrap items-center gap-2 pr-8">
                      <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11.5px] font-semibold text-[var(--accent-text)]">
                        {modal.badge || 'Open'}
                      </span>
                      {modal.meta && (
                        <span className="rounded-full border border-[var(--border)] bg-[var(--glass-well-bg)] px-2.5 py-0.5 text-[11.5px] font-medium text-[var(--text-secondary)]">
                          {modal.meta}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 pr-8 font-heading text-[22px] font-semibold leading-snug text-[var(--text-primary)]">
                      {modal.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                      {modal.description}
                    </p>

                    {modal.perks && modal.perks.length > 0 && (
                      <ul className="glass-well mt-4 space-y-2 rounded-2xl p-4">
                        {modal.perks.map((perk) => (
                          <li
                            key={perk}
                            className="flex items-start gap-2.5 text-[13px] text-[var(--text-primary)]"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--sage-text)]" />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[12px] font-medium text-[var(--text-primary)]">
                            Full name *
                          </label>
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Aarav Sharma"
                            className="h-10 w-full rounded-xl border border-[var(--border-strong)] px-3 text-[14px] text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:border-[var(--accent)] focus:outline-none"
                            style={{ backgroundColor: 'var(--input-bg)' }}
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[12px] font-medium text-[var(--text-primary)]">
                            Email address *
                          </label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="aarav@campus.edu"
                            className="h-10 w-full rounded-xl border border-[var(--border-strong)] px-3 text-[14px] text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:border-[var(--accent)] focus:outline-none"
                            style={{ backgroundColor: 'var(--input-bg)' }}
                          />
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[12px] font-medium text-[var(--text-primary)]">
                            {modal.type === 'partner'
                              ? 'College / University'
                              : 'College / Company'}
                          </label>
                          <input
                            type="text"
                            value={org}
                            onChange={(e) => setOrg(e.target.value)}
                            placeholder="University or company"
                            className="h-10 w-full rounded-xl border border-[var(--border-strong)] px-3 text-[14px] text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:border-[var(--accent)] focus:outline-none"
                            style={{ backgroundColor: 'var(--input-bg)' }}
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[12px] font-medium text-[var(--text-primary)]">
                            City hub
                          </label>
                          <select
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="h-10 w-full rounded-xl border border-[var(--border-strong)] px-3 text-[14px] text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                            style={{ backgroundColor: 'var(--surface)' }}
                          >
                            {[
                              'Delhi NCR',
                              'Mumbai',
                              'Bengaluru',
                              'Pune',
                              'Kolkata',
                              'Tier-2/3 Hubs',
                              'Global / Remote',
                            ].map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <MagneticButton
                        type="submit"
                        variant="champagne"
                        tilt={3}
                        className="flex h-11 w-full items-center justify-center text-[14px] font-semibold"
                      >
                        {modal.submitLabel || 'Submit Interest'}
                        <ArrowRight className="h-4 w-4" />
                      </MagneticButton>

                      <p className="text-center text-[12px] text-[var(--text-secondary)]">
                        No backend connected yet · Official onboarding via{' '}
                        <a
                          href="https://interactup.in"
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium text-[var(--accent-text)] underline underline-offset-2"
                        >
                          interactup.in
                        </a>
                      </p>
                    </form>
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-5 text-center"
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--sage-border)] bg-[var(--sage-soft)] text-[var(--sage-text)]">
                      <Check className="h-6 w-6" strokeWidth={2.5} />
                    </div>
                    <h3 className="mt-4 font-heading text-[22px] font-semibold text-[var(--text-primary)]">
                      Saved your interest, {name.split(' ')[0]}.
                    </h3>
                    <p className="mx-auto mt-2 max-w-sm text-[14px] leading-relaxed text-[var(--text-secondary)]">
                      Your preview RSVP for{' '}
                      <strong className="text-[var(--text-primary)]">
                        {modal.title}
                      </strong>{' '}
                      ({city}) is ready. Complete onboarding on the official InteractUp
                      portal.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <MagneticButton
                        as="a"
                        href="https://interactup.in"
                        target="_blank"
                        rel="noreferrer"
                        variant="primary"
                        tilt={3.5}
                        className="inline-flex h-10 items-center px-5 text-[13.5px] font-semibold"
                      >
                        Open Official Portal
                        <ArrowUpRight className="h-4 w-4" />
                      </MagneticButton>
                      <MagneticButton
                        type="button"
                        onClick={onClose}
                        variant="secondary"
                        tilt={3}
                        className="inline-flex h-10 items-center px-5 text-[13.5px] font-semibold"
                      >
                        Done
                      </MagneticButton>
                    </div>
                  </motion.div>
                )}
              </div>
            )}
              </div>
            </GlassSurface>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
