import { useRef, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { usePointerFine } from '../hooks/usePointerFine'
import { useTheme } from './environment/ThemeProvider'
import GlassSurface from './environment/GlassSurface'

/* Theme-aware Liquid Glass 3D tilt card participating in Monsoon & Winter weather.
   Padding/flex classes pass straight onto the inner content container so snow drifts
   sit cleanly on the card's outer top edge without clipping or double padding. */
export default function SpotlightCard({
  children,
  className = '',
  glass = true,
  maxTilt = 2,
  snowVariant = 'driftA',
  snowScale = 0.9,
  showSnow = true,
  denseDroplets = false,
  as = 'div',
  ...props
}) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const isFinePointer = usePointerFine()
  const { theme } = useTheme()
  const [hovered, setHovered] = useState(false)
  const enable3D = isFinePointer && !reduceMotion

  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rawY = useMotionValue(0)
  const spotX = useMotionValue(50)
  const spotY = useMotionValue(50)
  const spotOpacity = useMotionValue(0)

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 28, mass: 0.5 })
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 28, mass: 0.5 })
  const y = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.45 })
  const opacitySpring = useSpring(spotOpacity, { stiffness: 240, damping: 30 })

  const spotBackground = useMotionTemplate`radial-gradient(360px circle at ${spotX}% ${spotY}%, var(--spotlight-color), transparent 64%)`

  function handleMouseEnter() {
    if (theme === 'winter') setHovered(true)
  }

  function handleMouseMove(e) {
    if (!enable3D || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    spotX.set(px * 100)
    spotY.set(py * 100)
    spotOpacity.set(1)
    rawRotateY.set((px - 0.5) * maxTilt * 2)
    rawRotateX.set(-(py - 0.5) * maxTilt * 2)
    rawY.set(-2)
  }

  function handleMouseLeave() {
    setHovered(false)
    spotOpacity.set(0)
    rawRotateX.set(0)
    rawRotateY.set(0)
    rawY.set(0)
  }

  const MotionTag =
    as === 'a' ? motion.a : as === 'article' ? motion.article : motion.div

  return (
    <div
      className="relative h-full"
      style={enable3D ? { perspective: 1200 } : undefined}
    >
      <MotionTag
        ref={ref}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          enable3D
            ? {
                rotateX,
                rotateY,
                y,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        className="group relative h-full rounded-2xl"
        {...props}
      >
        <GlassSurface
          snowVariant={snowVariant}
          snowScale={snowScale}
          showSnow={showSnow}
          denseDroplets={denseDroplets}
          hovered={hovered}
          className={`${
            glass ? 'glass-card' : 'card-surface'
          } h-full rounded-2xl`}
        >
          {enable3D && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[inherit]"
              style={{ background: spotBackground, opacity: opacitySpring }}
            />
          )}
          <div className={`relative z-10 h-full ${className}`}>{children}</div>
        </GlassSurface>
      </MotionTag>
    </div>
  )
}
