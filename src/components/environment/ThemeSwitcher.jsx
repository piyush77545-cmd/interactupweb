import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  ChevronDown,
  CloudRain,
  Moon,
  Snowflake,
  Sun,
} from 'lucide-react'
import { RAIN_INTENSITIES, THEMES } from '../../data/themes'
import { useTheme } from './ThemeProvider'
import { EASE_APPLE } from '../../motion'

const THEME_ICONS = {
  Sun,
  Moon,
  CloudRain,
  Snowflake,
}

export default function ThemeSwitcher() {
  const { theme, setTheme, rainIntensity, setRainIntensity, reduceMotion } =
    useTheme()
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)

  const active = THEMES.find((t) => t.id === theme) || THEMES[0]
  const ActiveIcon = THEME_ICONS[active.icon] || Sun

  useEffect(() => {
    if (!open) return
    function onOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    function onKey(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onOutside)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onOutside)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Select environment theme (current: ${active.label})`}
        className="btn-3d-secondary inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl px-2.5 text-[12.5px] font-medium sm:px-3"
      >
        <ActiveIcon className="h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]" />
        <span className="hidden text-[var(--text-primary)] sm:inline">
          {active.label}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[var(--text-secondary)] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            aria-label="Environment themes"
            initial={reduceMotion ? false : { opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: EASE_APPLE }}
            className="glass-dropdown absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl p-1.5"
          >
            <div className="space-y-0.5">
              {THEMES.map((item) => {
                const Icon = THEME_ICONS[item.icon] || Sun
                const isSelected = item.id === theme
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      setTheme(item.id)
                      if (item.id !== 'monsoon') setOpen(false)
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-left transition-colors ${
                      isSelected
                        ? 'bg-[var(--accent-soft)] text-[var(--text-primary)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--glass-seg-bg)]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          isSelected
                            ? 'border-[var(--accent-border)] bg-[var(--surface)] text-[var(--accent-text)]'
                            : 'border-[var(--border)] bg-[var(--glass-well-bg)] text-[var(--text-secondary)]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div className="leading-tight">
                        <p className="text-[13px] font-semibold">{item.label}</p>
                        <p className="text-[11px] text-[var(--text-secondary)]">
                          {item.note}
                        </p>
                      </div>
                    </div>
                    {isSelected && (
                      <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]" />
                    )}
                  </button>
                )
              })}
            </div>

            {/* Subtle Monsoon rain intensity control inside dropdown */}
            {theme === 'monsoon' && (
              <div className="mt-1.5 border-t border-[var(--border)] px-2 pt-2 pb-1">
                <p className="mb-1.5 px-1 text-[10.5px] font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
                  Rain Intensity
                </p>
                <div className="glass-segmented grid grid-cols-3 gap-0.5 rounded-lg p-0.5">
                  {RAIN_INTENSITIES.map((opt) => {
                    const activeOpt = rainIntensity === opt.id
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setRainIntensity(opt.id)}
                        className={`cursor-pointer rounded-md py-1 text-[11px] font-medium transition-colors ${
                          activeOpt
                            ? 'glass-segmented-thumb text-[var(--text-primary)]'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
