import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { THEMES, VALID_THEME_IDS } from '../../data/themes'

const ThemeContext = createContext(null)
const STORAGE_KEY = 'iu-editorial-theme'
const RAIN_KEY = 'iu-rain-intensity'

export function ThemeProvider({ children }) {
  const reduceMotion = useReducedMotion()

  const [theme, setThemeState] = useState(() => {
    if (typeof window === 'undefined') return 'light'
    const saved = window.localStorage.getItem(STORAGE_KEY)
    // Safely fall back to 'light' for any unrecognized stored value
    return VALID_THEME_IDS.has(saved) ? saved : 'light'
  })

  const [rainIntensity, setRainIntensityState] = useState(() => {
    if (typeof window === 'undefined') return 'steady'
    const saved = window.localStorage.getItem(RAIN_KEY)
    return saved === 'gentle' || saved === 'steady' || saved === 'heavy'
      ? saved
      : 'steady'
  })

  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden,
  )

  // Progressive snow accumulation (0 -> 1 over ~26s while in winter)
  const [snowProgress, setSnowProgress] = useState(0)

  // Sync theme to document root, localStorage & theme-color meta
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem(STORAGE_KEY, theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    const active = THEMES.find((t) => t.id === theme)
    if (meta && active) meta.setAttribute('content', active.metaColor)
  }, [theme])

  useEffect(() => {
    window.localStorage.setItem(RAIN_KEY, rainIntensity)
  }, [rainIntensity])

  // Pause expensive weather work when browser tab is hidden
  useEffect(() => {
    function handleVisibility() {
      setIsTabVisible(!document.hidden)
    }
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  // Progressive snow accumulation timeline
  useEffect(() => {
    if (theme !== 'winter') {
      setSnowProgress(0)
      return
    }
    if (reduceMotion) {
      setSnowProgress(0.75)
      return
    }
    if (!isTabVisible) return

    const stepMs = 450
    const increment = 0.018 // ~25 seconds to full lush natural drift
    setSnowProgress((prev) => (prev < 0.08 ? 0.08 : prev))

    const id = window.setInterval(() => {
      setSnowProgress((prev) => {
        if (prev >= 1) {
          window.clearInterval(id)
          return 1
        }
        return Math.min(1, +(prev + increment).toFixed(3))
      })
    }, stepMs)

    return () => window.clearInterval(id)
  }, [theme, isTabVisible, reduceMotion])

  const value = useMemo(
    () => ({
      theme,
      setTheme: (next) => {
        if (VALID_THEME_IDS.has(next)) setThemeState(next)
      },
      rainIntensity,
      setRainIntensity: setRainIntensityState,
      isTabVisible,
      snowProgress,
      reduceMotion: Boolean(reduceMotion),
    }),
    [theme, rainIntensity, isTabVisible, snowProgress, reduceMotion],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider')
  return ctx
}
