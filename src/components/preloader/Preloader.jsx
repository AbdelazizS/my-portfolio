import { useEffect, useRef, useState } from 'react'
import { t } from '@/lib/copy'
import gsap from 'gsap'
import { PreloaderMark } from '@/components/preloader/PreloaderMark'
import '@/components/preloader/preloaderWord.css'

const EXIT_AT = 4
const ACCENT = '#42c77a'

/**
 * Premium preloader: ambient layer, grain, progress dock, staggered wordmark, blur exit.
 * @param {{ onComplete?: () => void }} props
 */
export function Preloader({ onComplete }) {
  const rootRef = useRef(null)
  const logoRef = useRef(null)
  const progressFillRef = useRef(null)
  const pctRef = useRef(null)
  const [removed, setRemoved] = useState(false)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    const root = rootRef.current
    const logo = logoRef.current
    if (!root || !logo) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'

    let ctx
    let cancelled = false

    const run = () => {
      if (cancelled || !rootRef.current || !logoRef.current) return

      const logoEl = logoRef.current
      const chars = logoEl.querySelectorAll('.preloader-mark__char')
      const line = logoEl.querySelector('.preloader-mark__line')
      const inner = logoEl.querySelector('.preloader-mark__inner')
      const eyebrow = logoEl.querySelector('.preloader-mark__eyebrow')
      const caption = logoEl.querySelector('.preloader-mark__caption')
      const orbs = root.querySelectorAll('.preloader__orb')
      const progressFill = progressFillRef.current
      const pctEl = pctRef.current

      ctx = gsap.context(() => {
        if (reduceMotion) {
          if (eyebrow) gsap.set(eyebrow, { opacity: 1, y: 0 })
          if (caption) gsap.set(caption, { opacity: 1, y: 0 })
          if (inner) gsap.set(inner, { opacity: 1, y: 0 })
          gsap.set(chars, { yPercent: 0, opacity: 1 })
          if (line) gsap.set(line, { scaleX: 1 })
          if (progressFill) gsap.set(progressFill, { scaleX: 1 })
          if (pctEl) pctEl.textContent = '100'

          const fast = gsap.timeline({
            onComplete: () => {
              onCompleteRef.current?.()
              setRemoved(true)
            },
          })
          fast.to(root, { autoAlpha: 0, duration: 0.28 }, 0.4)
          return
        }

        gsap.set(chars, { yPercent: 108, opacity: 0, force3D: true })
        gsap.set(line, { scaleX: 0, transformOrigin: '50% 50%' })
        if (inner) gsap.set(inner, { opacity: 0, y: 20, force3D: true })
        if (eyebrow) gsap.set(eyebrow, { opacity: 0, y: -8 })
        if (caption) gsap.set(caption, { opacity: 0, y: 14 })
        if (progressFill) gsap.set(progressFill, { scaleX: 0, transformOrigin: 'left center' })
        if (orbs.length) gsap.set(orbs, { scale: 1, x: 0, y: 0 })

        if (orbs.length) {
          gsap.to(orbs[0], {
            x: 28,
            y: 18,
            scale: 1.08,
            duration: 5.5,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          })
          gsap.to(orbs[1], {
            x: -22,
            y: -24,
            scale: 1.05,
            duration: 6.2,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          })
        }

        const intro = gsap.timeline({ defaults: { ease: 'power2.out' } })

        if (inner) {
          intro.to(inner, { opacity: 1, y: 0, duration: 0.65 }, 0)
        }

        if (eyebrow) {
          intro.to(eyebrow, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }, 0.05)
        }

        intro.to(
          chars,
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.18,
            stagger: {
              each: 0.048,
              from: 'center',
              ease: 'power1.inOut',
            },
            ease: 'expo.out',
          },
          0.12
        )

        intro.to(
          line,
          {
            scaleX: 1,
            duration: 1,
            ease: 'power3.inOut',
          },
          0.38
        )

        intro.to(
          chars,
          {
            color: ACCENT,
            duration: 0.55,
            stagger: { each: 0.032, from: 'start' },
            ease: 'power2.inOut',
          },
          1.28
        )

        if (caption) {
          intro.to(
            caption,
            { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
            1.05
          )
        }

        if (progressFill && pctEl) {
          intro.to(
            progressFill,
            {
              scaleX: 1,
              duration: 2.85,
              ease: 'power1.inOut',
              onUpdate: function () {
                pctEl.textContent = `${Math.round(this.progress() * 100)}`
              },
              onComplete: () => {
                pctEl.textContent = '100'
              },
            },
            0.15
          )
        } else if (progressFill) {
          intro.to(
            progressFill,
            { scaleX: 1, duration: 2.85, ease: 'power1.inOut' },
            0.15
          )
        }

        const master = gsap.timeline({
          onComplete: () => {
            onCompleteRef.current?.()
            setRemoved(true)
          },
        })

        master.add(intro, 0)

        master.to(
          logoEl,
          {
            y: -32,
            opacity: 0,
            filter: 'blur(12px)',
            duration: 0.72,
            ease: 'power3.in',
          },
          EXIT_AT
        )

        const dock = root.querySelector('.preloader__dock')
        if (dock) {
          master.to(dock, { opacity: 0, y: 10, duration: 0.45, ease: 'power2.in' }, EXIT_AT + 0.06)
        }

        master.to(
          root,
          { scaleY: 0, transformOrigin: 'top', duration: 0.72, ease: 'power4.inOut' },
          EXIT_AT + 0.08
        )
      }, root)
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(run).catch(run)
    } else {
      requestAnimationFrame(run)
    }

    return () => {
      cancelled = true
      ctx?.revert()
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
    }
  }, [])

  if (removed) return null

  return (
    <div className="preloader" ref={rootRef} aria-busy="true" aria-label={t('preloader.loading')}>
      <div className="preloader__ambient" aria-hidden="true">
        <div className="preloader__orb preloader__orb--a" />
        <div className="preloader__orb preloader__orb--b" />
        <div className="preloader__grain" />
      </div>
      <div className="preloader__vignette" aria-hidden="true" />
      <div className="preloader__corners" aria-hidden="true" />

      <PreloaderMark logoRef={logoRef} />

      <div className="preloader__dock">
        <div className="preloader__dock-top">
          <span className="preloader__mono">{t('preloader.initializing')}</span>
          <span ref={pctRef} className="preloader__pct">
            0
          </span>
        </div>
        <div className="preloader__progress" aria-hidden="true">
          <div ref={progressFillRef} className="preloader__progress-fill" />
        </div>
      </div>
    </div>
  )
}

export default Preloader
