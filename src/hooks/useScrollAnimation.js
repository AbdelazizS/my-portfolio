import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Attach a GSAP + ScrollTrigger setup to a DOM subtree; revert on unmount.
 * @param {(g: typeof gsap) => void} setup
 * @param {unknown[]} [deps]
 * @returns {React.RefObject<HTMLElement | null>}
 */
export function useScrollAnimation(setup, deps = []) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    const ctx = gsap.context(() => {
      setup(gsap)
    }, el)

    return () => {
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ref
}
