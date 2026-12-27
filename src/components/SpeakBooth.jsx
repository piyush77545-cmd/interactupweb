import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Mic, Pause, Play, RotateCcw, Shuffle } from 'lucide-react'
import { SPEAK_PROMPTS, SPEAK_STAGES } from '../data/speakPrompts'
import MagneticButton from './MagneticButton'
import GlassSurface from './environment/GlassSurface'
import { EASE_APPLE, SPRING_CONTROL } from '../motion'

const DURATION = 30
const RADIUS = 62
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function SpeakBooth() {
  const reduceMotion = useReducedMotion()
  const [promptIndex, setPromptIndex] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(DURATION)
  const [status, setStatus] = useState('idle') // 'idle' | 'running' | 'paused' | 'done'
  const [completedReps, setCompletedReps] = useState(0)
  const [hovered, setHovered] = useState(false)

  const getNextRandomIndex = useCallback((exclude) => {
    if (SPEAK_PROMPTS.length <= 1) return 0
    let idx = exclude
    while (idx === exclude) {
      idx = Math.floor(Math.random() * SPEAK_PROMPTS.length)
    }
    return idx
  }, [])

  useEffect(() => {
    if (status !== 'running') return
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer)
          setStatus('done')
          setCompletedReps((c) => c + 1)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [status])

  function handleStart() {
    if (status === 'done') {
      setPromptIndex((prev) => getNextRandomIndex(prev))
      setSecondsLeft(DURATION)
    }
    setStatus('running')
  }

  function handlePause() {
    setStatus('paused')
  }

  function handleReset() {
    setSecondsLeft(DURATION)
    setStatus('idle')
  }

  function handleShufflePrompt() {
    setPromptIndex((prev) => getNextRandomIndex(prev))
    if (status === 'done') {
      setSecondsLeft(DURATION)
      setStatus('idle')
    }
  }

  const prompt = SPEAK_PROMPTS[promptIndex]
  const progress = secondsLeft / DURATION
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress)

  const currentStage = useMemo(() => {
    if (status === 'done') {
      return {
        label: 'Complete',
        hint: 'Strong round. Shuffle a fresh topic whenever you want another rep.',
      }
    }
    return (
      SPEAK_STAGES.find(
        (s) => secondsLeft <= s.maxRemaining && secondsLeft >= s.minRemaining,
      ) || SPEAK_STAGES[0]
    )
  }, [secondsLeft, status])

  const activePhaseIndex =
    status === 'idle' || status === 'done'
      ? -1
      : secondsLeft > 22
        ? 0
        : secondsLeft > 8
          ? 1
          : 2

  const statusStyle =
    status === 'running'
      ? { label: 'Active', dot: 'var(--accent)', cls: 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]' }
      : status === 'paused'
        ? { label: 'Paused', dot: 'var(--accent)', cls: 'border-[var(--status-warn-border)] bg-[var(--status-warn-bg)] text-[var(--status-warn-text)]' }
        : status === 'done'
          ? { label: 'Done', dot: 'var(--sage)', cls: 'border-[var(--sage-border)] bg-[var(--sage-soft)] text-[var(--sage-text)]' }
          : { label: 'Ready', dot: 'var(--text-tertiary)', cls: 'border-[var(--border)] bg-[var(--glass-well-bg)] text-[var(--text-secondary)]' }

  const activeBorderStyle =
    status === 'running'
      ? { borderColor: 'var(--accent-border)' }
      : status === 'done'
        ? { borderColor: 'var(--sage-border)' }
        : undefined

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.14, ease: EASE_APPLE }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <GlassSurface
        snowVariant="driftB"
        snowScale={1.08}
        denseDroplets
        hovered={hovered}
        style={activeBorderStyle}
        className="glass-card rounded-[24px] p-6 transition-[border-color,box-shadow] duration-300 sm:p-7"
      >
        <div className="relative z-10">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${
              status === 'running'
                ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
                : status === 'done'
                  ? 'border-[var(--sage-border)] bg-[var(--sage-soft)] text-[var(--sage-text)]'
                  : 'border-[var(--border)] bg-[var(--glass-well-bg)] text-[var(--text-primary)]'
            }`}
          >
            <AnimatePresence mode="wait">
              {status === 'done' ? (
                <motion.span
                  key="check"
                  initial={reduceMotion ? false : { scale: 0.65, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.65, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Check className="h-4.5 w-4.5" strokeWidth={2.5} />
                </motion.span>
              ) : (
                <motion.span
                  key="mic"
                  initial={reduceMotion ? false : { scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.85, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Mic className="h-4.5 w-4.5" />
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <div>
            <h2 className="font-heading text-[16.5px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              30-Second Speak Booth
            </h2>
            <p className="text-[12px] text-[var(--text-secondary)]">
              Practice timer · Mic not recorded
            </p>
          </div>
        </div>

        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] font-medium transition-colors duration-200 ${statusStyle.cls}`}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: statusStyle.dot }}
          />
          {statusStyle.label}
        </span>
      </div>

      {/* Circular Progress Ring */}
      <div className="my-6 flex flex-col items-center">
        <div className="relative flex h-[160px] w-[160px] items-center justify-center">
          <svg
            className="h-full w-full -rotate-90"
            viewBox="0 0 156 156"
            aria-hidden="true"
          >
            <circle
              cx="78"
              cy="78"
              r={RADIUS}
              fill="transparent"
              stroke="var(--ring-track)"
              strokeWidth="6.5"
            />
            <motion.circle
              cx="78"
              cy="78"
              r={RADIUS}
              fill="none"
              stroke={status === 'done' ? 'var(--sage)' : 'var(--accent)'}
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              animate={{ strokeDashoffset }}
              transition={
                reduceMotion ? { duration: 0 } : { duration: 0.42, ease: 'easeOut' }
              }
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              {status === 'done' ? (
                <motion.div
                  key="done-readout"
                  initial={reduceMotion ? false : { scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.85, opacity: 0 }}
                  transition={{ duration: 0.22, ease: EASE_APPLE }}
                  className="flex flex-col items-center"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--sage-border)] bg-[var(--sage-soft)] text-[var(--sage-text)]">
                    <Check className="h-5 w-5" strokeWidth={2.4} />
                  </span>
                  <span className="mt-2 font-heading text-[14px] font-semibold text-[var(--text-primary)]">
                    Rep #{completedReps} done
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="clock-readout"
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="flex flex-col items-center"
                >
                  <span
                    className="font-heading text-[39px] font-semibold leading-none tracking-[-0.04em] text-[var(--text-primary)] tabular-nums"
                    aria-live="polite"
                  >
                    00:{String(secondsLeft).padStart(2, '0')}
                  </span>
                  <span className="mt-1.5 text-[11.5px] font-medium text-[var(--text-secondary)]">
                    {status === 'idle' ? '30 seconds' : currentStage.label}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Apple Segmented Phase Guide */}
        <div className="glass-segmented mt-4 inline-flex items-center rounded-xl p-1">
          {['Hook', 'Core Point', 'Close'].map((phase, idx) => {
            const isActive = activePhaseIndex === idx
            return (
              <span
                key={phase}
                className={`relative rounded-lg px-3 py-1 text-[11.5px] font-medium transition-colors ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="booth-phase-thumb"
                    transition={reduceMotion ? { duration: 0 } : SPRING_CONTROL}
                    className="glass-segmented-thumb absolute inset-0 rounded-lg"
                  />
                )}
                <span className="relative z-10">{phase}</span>
              </span>
            )
          })}
        </div>
      </div>

      {/* Layered Translucent Prompt Well */}
      <div className="glass-well rounded-2xl p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-[11.5px] font-semibold text-[var(--accent-text)]">
            {prompt.category}
          </span>
          <button
            type="button"
            onClick={handleShufflePrompt}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-[11.5px] font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--glass-thumb-bg)] hover:text-[var(--text-primary)]"
            aria-label="Generate another speaking prompt"
          >
            <Shuffle className="h-3 w-3" />
            New prompt
          </button>
        </div>

        <div className="min-h-[76px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={promptIndex}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_APPLE }}
            >
              <p className="font-heading text-[15.5px] leading-snug font-semibold text-[var(--text-primary)]">
                “{prompt.topic}”
              </p>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                {currentStage.hint}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Tactile Controls */}
      <div className="mt-5 flex items-center gap-2.5">
        {status === 'running' ? (
          <MagneticButton
            type="button"
            onClick={handlePause}
            variant="primary"
            tilt={3.8}
            className="inline-flex h-11 flex-1 items-center justify-center px-5 text-[14px] font-semibold"
          >
            <Pause className="h-4 w-4" />
            Pause
          </MagneticButton>
        ) : (
          <MagneticButton
            type="button"
            onClick={handleStart}
            variant="champagne"
            tilt={3.8}
            className="inline-flex h-11 flex-1 items-center justify-center px-5 text-[14px] font-semibold"
          >
            <Play className="h-4 w-4" />
            {status === 'paused'
              ? 'Resume'
              : status === 'done'
                ? 'Start Next Prompt'
                : 'Start Timer'}
          </MagneticButton>
        )}

        <MagneticButton
          type="button"
          onClick={handleReset}
          disabled={status === 'idle' && secondsLeft === DURATION}
          variant="secondary"
          tilt={3.2}
          aria-label="Reset timer"
          className="inline-flex h-11 items-center justify-center px-4 text-[13.5px] font-medium disabled:cursor-not-allowed disabled:opacity-45"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </MagneticButton>
      </div>
        </div>
      </GlassSurface>
    </motion.div>
  )
}
