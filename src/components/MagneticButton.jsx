import { useRef } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { usePointerFine } from '../hooks/usePointerFine'
import { SPRING_TACTILE } from '../motion'

const VARIANT_CLASSES = {
  primary: 'btn-3d-ink rounded-xl',
  champagne: 'btn-3d-champagne rounded-xl',
  secondary: 'btn-3d-secondary rounded-xl',
  minimal: 'btn-minimal rounded-lg',
}

/* Controlled Apple-inspired 3D button with perspective hover tilt, warm shifting
   light reflection, physical press compression, and spring release. */
export default function MagneticButton({
  children,
  className = '',
  variant,
  as = 'button',
  tilt = 4.2,
  ...props
}) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const isFinePointer = usePointerFine()
  const enable3D = isFinePointer && !reduceMotion && variant !== 'minimal'

  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rawY = useMotionValue(0)
  const sheenX = useMotionValue(50)
  const sheenY = useMotionValue(50)
  const sheenOpacity = useMotionValue(0)

  const rotateX = useSpring(rawRotateX, SPRING_TACTILE)
  const rotateY = useSpring(rawRotateY, SPRING_TACTILE)
  const y = useSpring(rawY, SPRING_TACTILE)
  const opacitySpring = useSpring(sheenOpacity, { stiffness: 260, damping: 30 })

  const reflectionBg = useMotionTemplate`radial-gradient(140px circle at ${sheenX}% ${sheenY}%, rgba(255,255,255,0.24), transparent 70%)`

  function handleMouseMove(e) {
    if (!enable3D || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    rawRotateY.set((px - 0.5) * tilt * 2)
    rawRotateX.set(-(py - 0.5) * tilt * 1.4)
    rawY.set(-1.5)
    sheenX.set(px * 100)
    sheenY.set(py * 100)
    sheenOpacity.set(1)
  }

  function handleMouseLeave() {
    rawRotateX.set(0)
    rawRotateY.set(0)
    rawY.set(0)
    sheenOpacity.set(0)
  }

  const MotionTag = as === 'a' ? motion.a : motion.button
  const hasFlex1 = /\bflex-1\b/.test(className)
  const hasWFull = /\bw-full\b/.test(className)
  const variantClass = variant ? VARIANT_CLASSES[variant] || '' : ''

  return (
    <span
      className={`inline-flex max-w-full ${hasFlex1 ? 'flex-1' : ''} ${hasWFull ? 'w-full' : ''}`}
      style={enable3D ? { perspective: 900 } : undefined}
    >
      <MotionTag
        ref={ref}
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
        whileTap={
          reduceMotion
            ? undefined
            : { y: 1.5, scale: 0.982, transition: { duration: 0.1 } }
        }
        className={`group relative cursor-pointer overflow-hidden ${variantClass} ${className}`}
        {...props}
      >
        {enable3D && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: reflectionBg, opacity: opacitySpring }}
          />
        )}
        <span className="relative z-10 inline-flex items-center justify-center gap-2 transition-transform duration-150 group-active:translate-y-[0.5px]">
          {children}
        </span>
      </MotionTag>
    </span>
  )
}
