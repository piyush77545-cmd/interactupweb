import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import MagneticButton from './MagneticButton'
import SpeakBooth from './SpeakBooth'
import { DURATION, EASE_APPLE } from '../motion'

const TRUST_INDICATORS = [
  '100% free community',
  'Beginner-safe speaking rooms',
  'Verified certificates',
]

export default function Hero({ onDiscover }) {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="top"
      className="hero-optical-bg relative overflow-x-clip pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.reveal, ease: EASE_APPLE }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1 text-[12.5px] font-medium text-[var(--accent-text)]"
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              Global &amp; pan-India ecosystem
            </motion.p>

            {/* Clip-path Masked Luxury Editorial Headline */}
            <h1 className="font-heading text-[38px] leading-[1.08] font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[52px] lg:text-[56px]">
              <motion.span
                className="block"
                initial={
                  reduceMotion
                    ? false
                    : { clipPath: 'inset(0 0 100% 0)', y: 14, opacity: 0 }
                }
                animate={{ clipPath: 'inset(0 0 0% 0)', y: 0, opacity: 1 }}
                transition={{
                  duration: DURATION.headline,
                  delay: 0.06,
                  ease: EASE_APPLE,
                }}
              >
                You don&apos;t have to be great to start,
              </motion.span>
              <motion.span
                className="mt-1 block"
                initial={
                  reduceMotion
                    ? false
                    : { clipPath: 'inset(0 0 100% 0)', y: 14, opacity: 0 }
                }
                animate={{ clipPath: 'inset(0 0 0% 0)', y: 0, opacity: 1 }}
                transition={{
                  duration: DURATION.headline,
                  delay: 0.16,
                  ease: EASE_APPLE,
                }}
              >
                but you have to{' '}
                <span
                  className="font-normal italic text-[var(--accent-text)]"
                  style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15em' }}
                >
                  start to be great.
                </span>
              </motion.span>
            </h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.reveal, delay: 0.26, ease: EASE_APPLE }}
              className="mt-6 max-w-xl text-[17px] leading-[1.68] text-[var(--text-secondary)]"
            >
              A free global public speaking, debate, and leadership community for
              ambitious students, working professionals, and founders—built around real
              practice and hands-on execution.
            </motion.p>

            {/* Primary Ink & Secondary Translucent Glass 3D CTAs */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.reveal, delay: 0.34, ease: EASE_APPLE }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                as="a"
                href="#arenas"
                variant="primary"
                tilt={4.2}
                className="inline-flex h-12 items-center px-6 text-[14.5px] font-semibold"
              >
                Explore Arenas
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={onDiscover}
                variant="secondary"
                tilt={3.8}
                className="inline-flex h-12 items-center px-6 text-[14.5px] font-semibold"
              >
                Discover InteractUp
              </MagneticButton>
            </motion.div>

            {/* Quiet Trust Indicators */}
            <motion.ul
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.44, ease: EASE_APPLE }}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13.5px] text-[var(--text-secondary)]"
            >
              {TRUST_INDICATORS.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full border border-[var(--sage-border)] bg-[var(--sage-soft)] text-[var(--sage-text)]">
                    <Check className="h-3 w-3" strokeWidth={2.4} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Right Column: Layered Liquid Glass Speak Booth */}
          <div className="lg:col-span-5">
            <SpeakBooth />
          </div>
        </div>
      </div>
    </section>
  )
}
