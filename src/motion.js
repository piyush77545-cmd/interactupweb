/* Centralized Apple-inspired motion language:
   Calibrated durations, smooth deceleration, controlled springs. */

export const EASE_APPLE = [0.22, 1, 0.36, 1]

export const SPRING_CONTROL = {
  type: 'spring',
  stiffness: 460,
  damping: 36,
  mass: 0.7,
}

export const SPRING_TACTILE = {
  type: 'spring',
  stiffness: 380,
  damping: 26,
  mass: 0.45,
}

export const SPRING_MODAL = {
  type: 'spring',
  stiffness: 360,
  damping: 32,
  mass: 0.65,
}

export const DURATION = {
  fast: 0.18,
  base: 0.28,
  reveal: 0.56,
  headline: 0.68,
}
