import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { t } from '@/lib/copy'
import gsap from 'gsap'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/button'
import { prefersReducedMotion } from '@/utils/motionPrefs'

const BRAND = '#42c77a'
const QUOTE_IDS = ['t1', 't2', 't3', 't4']

export function Testimonials() {
  const items = useMemo(
    () =>
      QUOTE_IDS.map((id) => ({
        id,
        quote: t(`testimonialQuotes.${id}.quote`),
        name: t(`testimonialQuotes.${id}.name`),
        project: t(`testimonialQuotes.${id}.project`),
      })),
    []
  )

  const [index, setIndex] = useState(0)
  const slideRef = useRef(null)
  const pausedRef = useRef(false)

  const len = items.length
  const go = useCallback(
    (dir) => {
      setIndex((i) => (i + dir + len) % len)
    },
    [len]
  )

  useEffect(() => {
    if (prefersReducedMotion()) return
    const id = window.setInterval(() => {
      if (!pausedRef.current) setIndex((i) => (i + 1) % len)
    }, 5200)
    return () => clearInterval(id)
  }, [len])

  useEffect(() => {
    if (prefersReducedMotion()) return
    const el = slideRef.current
    if (!el) return
    gsap.fromTo(
      el,
      { opacity: 0, x: 24 },
      { opacity: 1, x: 0, duration: 0.45, ease: 'power3.out' }
    )
  }, [index])

  const current = items[index]
  const rating = 5

  return (
    <section className="py-20 md:py-28">
      <Container>
        <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">{t('testimonials.title')}</h2>
        <p className="text-muted-foreground mt-2 text-sm sm:text-base">{t('testimonials.subtitle')}</p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_minmax(0,1.2fr)] lg:items-center">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="border-border rounded-2xl border bg-muted/30 p-4">
              <p className="font-heading text-2xl font-bold sm:text-3xl">24+</p>
              <p className="text-muted-foreground mt-1 text-xs uppercase tracking-wider">{t('testimonials.statsProjects')}</p>
            </div>
            <div className="border-border rounded-2xl border bg-muted/30 p-4">
              <p className="font-heading text-2xl font-bold sm:text-3xl">5+</p>
              <p className="text-muted-foreground mt-1 text-xs uppercase tracking-wider">{t('testimonials.statsYears')}</p>
            </div>
            <div className="border-border rounded-2xl border bg-muted/30 p-4">
              <p className="font-heading text-2xl font-bold sm:text-3xl">18</p>
              <p className="text-muted-foreground mt-1 text-xs uppercase tracking-wider">{t('testimonials.statsClients')}</p>
            </div>
          </div>

          <div
            className="border-border bg-card relative overflow-hidden rounded-2xl border p-6 shadow-sm sm:p-8"
            onMouseEnter={() => {
              pausedRef.current = true
            }}
            onMouseLeave={() => {
              pausedRef.current = false
            }}
          >
            <div ref={slideRef} key={current.id}>
              <div className="mb-4 flex gap-0.5" aria-label={`${rating} / 5`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`size-4 shrink-0 ${i < rating ? 'fill-[#42c77a] text-[#42c77a]' : 'text-muted-foreground/35'}`}
                  />
                ))}
              </div>
              <blockquote className="text-foreground text-lg leading-relaxed sm:text-xl">&ldquo;{current.quote}&rdquo;</blockquote>
              <footer className="text-muted-foreground mt-6 text-sm">
                <cite className="not-italic font-semibold text-foreground">{current.name}</cite>
                <span className="mx-2">·</span>
                <span>{current.project}</span>
              </footer>
            </div>

            <div className="mt-8 flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="rounded-full"
                onClick={() => go(-1)}
                aria-label={t('testimonials.prev')}
              >
                <ChevronLeft className="size-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="rounded-full"
                onClick={() => go(1)}
                aria-label={t('testimonials.next')}
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
