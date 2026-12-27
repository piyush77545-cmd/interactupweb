import { useEffect, useState } from 'react'

/* Detects devices with a precise hover pointer (desktop/laptop), disabling mouse-tilt on touch screens */
export function usePointerFine() {
  const [isFine, setIsFine] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setIsFine(mq.matches)
    update()
    if (mq.addEventListener) {
      mq.addEventListener('change', update)
      return () => mq.removeEventListener('change', update)
    }
    mq.addListener(update)
    return () => mq.removeListener(update)
  }, [])

  return isFine
}
