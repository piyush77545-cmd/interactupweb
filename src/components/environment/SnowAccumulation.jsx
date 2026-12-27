import { AnimatePresence, motion } from 'framer-motion'
import { useTheme } from './ThemeProvider'

/* Organic SVG snow-drift silhouettes — distinct profiles so cards never look identical */
const DRIFT_PATHS = {
  driftA:
    'M0,18 L0,10 C18,10 34,2 58,4 C84,6 102,11 128,9 C158,7 180,1 214,3 C248,5 270,11 304,9 C334,7 360,3 386,6 C394,7 398,9 400,10 L400,18 Z',
  driftB:
    'M0,18 L0,11 C24,9 46,3 76,5 C106,7 124,2 154,3 C186,4 214,10 248,8 C280,6 306,1 338,4 C364,6 384,9 400,10 L400,18 Z',
  driftC:
    'M0,18 L0,9 C22,6 44,1 72,3 C98,5 126,11 160,9 C194,7 224,2 258,4 C290,6 320,10 352,8 C374,7 388,9 400,10 L400,18 Z',
  nav:
    'M0,14 L0,9 C40,9 66,3 112,4 C162,5 190,10 242,8 C294,6 330,1 384,3 C434,5 470,9 522,8 C578,7 618,2 672,4 C724,6 762,10 818,8 C876,6 920,2 972,4 C1022,6 1060,9 1120,8 C1156,7 1180,8 1200,9 L1200,14 Z',
}

/* Progressive sculpted snow accumulation along top edges.
   Subtly shifts and sheds 3 tiny specks on card hover — never covers content. */
export default function SnowAccumulation({
  variant = 'driftA',
  hovered = false,
  className = '',
  scale = 1,
}) {
  const { theme, snowProgress, reduceMotion } = useTheme()

  if (theme !== 'winter' || snowProgress <= 0.02) return null

  const pathD = DRIFT_PATHS[variant] || DRIFT_PATHS.driftA
  const isNav = variant === 'nav'
  const heightPx = (isNav ? 12 : 16) * scale
  const viewBox = isNav ? '0 0 1200 14' : '0 0 400 18'
  const gradId = `snow-grad-${variant}`

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute right-2 left-2 z-20 select-none ${
        isNav ? '-top-[5px]' : '-top-[6px]'
      } ${className}`}
    >
      <motion.div
        style={{
          transformOrigin: '50% 100%',
        }}
        animate={{
          scaleY: 0.25 + snowProgress * 0.75,
          opacity: Math.min(1, snowProgress * 1.18),
          y: hovered && !reduceMotion ? 1 : 0,
        }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg
          viewBox={viewBox}
          preserveAspectRatio="none"
          className="block w-full drop-shadow-[0_2px_3px_rgba(32,46,60,0.12)]"
          style={{ height: `${heightPx}px` }}
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
              <stop offset="68%" stopColor="#F2F6FA" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#DCE6F0" stopOpacity="0.88" />
            </linearGradient>
          </defs>
          <path d={pathD} fill={`url(#${gradId})`} />
        </svg>
      </motion.div>

      {/* Tiny snow motes gently sliding off edge on hover */}
      <AnimatePresence>
        {hovered && !reduceMotion && snowProgress > 0.2 && !isNav && (
          <>
            {[
              { left: '18%', x: -6, delay: 0 },
              { left: '64%', x: 5, delay: 0.08 },
              { left: '84%', x: -4, delay: 0.14 },
            ].map((mote, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0.85, y: 2, x: 0, scale: 1 }}
                animate={{ opacity: 0, y: 28, x: mote.x, scale: 0.4 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.72, delay: mote.delay, ease: 'easeIn' }}
                className="absolute top-1 h-1.5 w-1.5 rounded-full bg-white shadow-[0_1px_2px_rgba(30,45,60,0.18)]"
                style={{ left: mote.left }}
              />
            ))}
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
