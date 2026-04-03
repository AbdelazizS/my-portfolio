import { useEffect, useRef } from 'react'

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

/**
 * Trap focus inside `containerRef` while `active`. Escape calls `onClose`.
 */
export function useFocusTrap(active, containerRef, onClose) {
  const prevFocusRef = useRef(null)

  useEffect(() => {
    if (!active) return undefined

    prevFocusRef.current = document.activeElement

    const root = containerRef.current
    if (!root) return undefined

    const getFocusable = () =>
      Array.from(root.querySelectorAll(FOCUSABLE)).filter((el) => {
        const style = window.getComputedStyle(el)
        if (style.display === 'none' || style.visibility === 'hidden') return false
        const rect = el.getBoundingClientRect()
        return rect.width > 0 && rect.height > 0
      })

    const firstFocus = () => {
      const els = getFocusable()
      const first = els[0]
      first?.focus()
    }

    requestAnimationFrame(firstFocus)

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose?.()
        return
      }
      if (e.key !== 'Tab') return

      const els = getFocusable()
      if (els.length === 0) return

      const first = els[0]
      const last = els[els.length - 1]
      const activeEl = document.activeElement

      if (e.shiftKey) {
        if (activeEl === first || !root.contains(activeEl)) {
          e.preventDefault()
          last.focus()
        }
      } else if (activeEl === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      prevFocusRef.current?.focus?.()
    }
  }, [active, containerRef, onClose])
}
