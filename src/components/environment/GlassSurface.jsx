import { useTheme } from './ThemeProvider'
import SnowAccumulation from './SnowAccumulation'

/* Sparse, edge-hugging realistic water droplets for Monsoon glass.
   Placed strictly along outer margins so text & buttons remain untouched. */
function MonsoonDroplets({ dense = false }) {
  const droplets = dense
    ? [
        { top: 10, right: 16, r: 2.8, streak: 18 },
        { top: 14, right: 34, r: 1.7, streak: 0 },
        { top: 38, right: 10, r: 2.2, streak: 14 },
        { top: 68, left: 10, r: 1.9, streak: 0 },
        { bottom: 14, right: 20, r: 2.4, streak: 0 },
        { top: 12, left: 18, r: 1.5, streak: 0 },
      ]
    : [
        { top: 9, right: 14, r: 2.2, streak: 11 },
        { top: 26, right: 8, r: 1.5, streak: 0 },
        { bottom: 10, left: 14, r: 1.6, streak: 0 },
      ]

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
      {/* Subtle wet condensation sheen along edges */}
      <div className="monsoon-glass-condensation absolute inset-0 opacity-75" />

      {/* Outer edge water droplets */}
      {droplets.map((d, i) => (
        <span
          key={i}
          className="absolute"
          style={{
            top: d.top !== undefined ? `${d.top}px` : undefined,
            bottom: d.bottom !== undefined ? `${d.bottom}px` : undefined,
            left: d.left !== undefined ? `${d.left}px` : undefined,
            right: d.right !== undefined ? `${d.right}px` : undefined,
          }}
        >
          {d.streak > 0 && (
            <span
              className="block rounded-full"
              style={{
                position: 'absolute',
                left: '50%',
                bottom: '50%',
                width: '1px',
                height: `${d.streak}px`,
                transform: 'translateX(-50%)',
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.48) 100%)',
              }}
            />
          )}
          <span
            className="block rounded-full"
            style={{
              width: `${d.r * 2}px`,
              height: `${d.r * 2.25}px`,
              background:
                'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.92), rgba(205,220,220,0.48) 55%, rgba(60,78,78,0.22) 100%)',
              boxShadow: '0 1px 1.5px rgba(24,36,36,0.18)',
            }}
          />
        </span>
      ))}
    </div>
  )
}

/* Fine etched ice crystal corner filigree for Winter glass (clears gently on hover) */
function WinterFrostCorners() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
      <div className="winter-frost-rim absolute inset-0 opacity-90" />
      <svg
        className="winter-frost-rim absolute top-0 right-0 h-14 w-14 opacity-55"
        viewBox="0 0 60 60"
        fill="none"
      >
        <path
          d="M60 8 L46 22 M52 4 L40 16 M46 22 L42 15 M46 22 L53 24 M60 22 L50 32"
          stroke="rgba(255,255,255,0.92)"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>
      <svg
        className="winter-frost-rim absolute bottom-0 left-0 h-12 w-12 opacity-40"
        viewBox="0 0 50 50"
        fill="none"
      >
        <path
          d="M0 40 L12 28 M8 46 L18 36 M12 28 L10 35 M12 28 L19 26"
          stroke="rgba(255,255,255,0.88)"
          strokeWidth="0.85"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

/* Unified Liquid Glass wrapper participating naturally in Monsoon & Winter */
export default function GlassSurface({
  children,
  className = '',
  snowVariant = 'driftA',
  snowScale = 1,
  showSnow = true,
  denseDroplets = false,
  hovered = false,
  ...props
}) {
  const { theme } = useTheme()

  return (
    <div
      className={`glass-surface-host relative ${className}`}
      {...props}
    >
      {theme === 'monsoon' && <MonsoonDroplets dense={denseDroplets} />}
      {theme === 'winter' && <WinterFrostCorners />}
      {showSnow && (
        <SnowAccumulation
          variant={snowVariant}
          scale={snowScale}
          hovered={hovered}
        />
      )}
      {children}
    </div>
  )
}
