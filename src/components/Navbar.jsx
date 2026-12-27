import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import MagneticButton from './MagneticButton'
import ThemeSwitcher from './environment/ThemeSwitcher'
import SnowAccumulation from './environment/SnowAccumulation'
import { EASE_APPLE, SPRING_CONTROL } from '../motion'

const NAV_ITEMS = [
  { label: 'Arenas', href: '#arenas' },
  { label: 'Live Projects', href: '#projects' },
  { label: 'Ecosystems', href: '#ecosystems' },
  { label: 'Partnerships', href: '#partnerships' },
  { label: 'Portal', href: '#portal' },
]

function LogoMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="32" height="32" rx="8" fill="var(--ink-btn-bg)" />
      <path
        d="M8.5 21V12.5C8.5 11.12 9.62 10 11 10H21C22.38 10 23.5 11.12 23.5 12.5V17.5C23.5 18.88 22.38 20 21 20H14.5L9.8 23.2C9.24 23.58 8.5 23.18 8.5 22.5V21Z"
        stroke="var(--ink-btn-text)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="15" r="2" fill="var(--accent)" />
    </svg>
  )
}

export default function Navbar() {
  const reduceMotion = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [activeHref, setActiveHref] = useState('')
  const [hoveredHref, setHoveredHref] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20)
      let current = ''
      for (const item of NAV_ITEMS) {
        const el = document.querySelector(item.href)
        if (el && el.getBoundingClientRect().top <= 160) {
          current = item.href
        }
      }
      setActiveHref(current)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const pillTarget = hoveredHref || activeHref

  return (
    <header className="fixed top-0 right-0 left-0 z-50 px-3 pt-3 sm:px-6 lg:px-8">
      <div
        className={`relative mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl px-3.5 transition-all duration-300 sm:px-4 ${
          scrolled ? 'glass-nav-scrolled' : 'glass-nav'
        }`}
      >
        <SnowAccumulation variant="nav" />
        {/* Brand Identity */}
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-lg px-1 py-1 focus-visible:outline-offset-4"
          aria-label="InteractUp home"
        >
          <LogoMark />
          <div className="flex flex-col leading-none">
            <span className="font-heading text-[15px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
              InteractUp
            </span>
            <span className="mt-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
              Global Community
            </span>
          </div>
        </a>

        {/* Desktop Glass Navigation */}
        <nav
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden items-center gap-0.5 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isHighlighted = pillTarget === item.href
            const isActive = activeHref === item.href
            return (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                className={`relative rounded-xl px-3.5 py-1.5 text-[13.5px] font-medium transition-colors ${
                  isActive || isHighlighted
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="nav-glass-indicator"
                    transition={reduceMotion ? { duration: 0 } : SPRING_CONTROL}
                    className="glass-segmented-thumb absolute inset-0 rounded-xl"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            )
          })}
        </nav>

        {/* Right Controls: Frosted Theme Switcher + CTA */}
        <div className="flex items-center gap-2">
          <ThemeSwitcher />

          <MagneticButton
            as="a"
            href="#arenas"
            variant="primary"
            tilt={4}
            className="hidden h-9 items-center px-3.5 text-[13px] font-semibold sm:inline-flex"
          >
            Explore Opportunities
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="btn-3d-secondary flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-[var(--text-primary)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Liquid Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.22, ease: EASE_APPLE }}
            className="glass-dropdown mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl p-3 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-0.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-[14.5px] font-medium transition-colors ${
                    activeHref === item.href
                      ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--glass-seg-bg)]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#arenas"
                onClick={() => setMobileOpen(false)}
                className="btn-3d-ink mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl text-[14px] font-semibold"
              >
                Explore Opportunities
                <ArrowRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
