import { AnimatePresence } from 'framer-motion'
import { useTheme } from './ThemeProvider'
import CloudEffect from './CloudEffect'
import RainEffect from './RainEffect'
import LightningEffect from './LightningEffect'
import SnowfallEffect from './SnowfallEffect'

/* Orchestrates smooth crossfading atmospheric layers behind the UI.
   Light and Dark stay completely free of weather particles. */
export default function WeatherEnvironment() {
  const { theme, rainIntensity, isTabVisible, reduceMotion } = useTheme()

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${
        isTabVisible ? '' : 'env-paused'
      }`}
    >
      <AnimatePresence>
        {theme === 'monsoon' && (
          <CloudEffect key="monsoon-clouds" variant="monsoon" />
        )}
        {theme === 'monsoon' && (
          <RainEffect
            key="monsoon-rain"
            intensity={rainIntensity}
            isTabVisible={isTabVisible}
            reduceMotion={reduceMotion}
          />
        )}
        {theme === 'monsoon' && (
          <LightningEffect
            key="monsoon-lightning"
            isTabVisible={isTabVisible}
            reduceMotion={reduceMotion}
          />
        )}

        {theme === 'winter' && (
          <CloudEffect key="winter-clouds" variant="winter" />
        )}
        {theme === 'winter' && (
          <SnowfallEffect
            key="winter-snow"
            isTabVisible={isTabVisible}
            reduceMotion={reduceMotion}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
