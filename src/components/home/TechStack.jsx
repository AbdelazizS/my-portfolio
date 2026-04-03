import { useEffect, useRef } from 'react'
import { t } from '@/lib/copy'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Container } from '@/components/ui/Container'
import { prefersReducedMotion } from '@/utils/motionPrefs'

gsap.registerPlugin(ScrollTrigger)

const SKILLS = [
  { name: 'React', level: 'Expert', pct: 95, cat: 'Frontend' },
  { name: 'Next.js', level: 'Advanced', pct: 88, cat: 'Frontend' },
  { name: 'TypeScript', level: 'Expert', pct: 92, cat: 'Language' },
  { name: 'Tailwind', level: 'Expert', pct: 94, cat: 'Styling' },
  { name: 'Node.js', level: 'Advanced', pct: 86, cat: 'Backend' },
  { name: 'Laravel', level: 'Advanced', pct: 82, cat: 'Backend' },
  { name: 'MongoDB', level: 'Advanced', pct: 80, cat: 'Data' },
  { name: 'PostgreSQL', level: 'Advanced', pct: 84, cat: 'Data' },
  { name: 'React Native', level: 'Advanced', pct: 87, cat: 'Mobile' },
  { name: 'Flutter', level: 'Intermediate', pct: 72, cat: 'Mobile' },
]

const BRAND = '#42c77a'

function levelLabel(level) {
  if (level === 'Expert') return t('stackHome.expert')
  if (level === 'Advanced') return t('stackHome.advanced')
  return t('stackHome.intermediate')
}

export function TechStack() {
  const sectionRef = useRef(null)
  const reduce = prefersReducedMotion()

  useEffect(() => {
    if (reduce) return
    const section = sectionRef.current
    if (!section) return
    const cards = section.querySelectorAll('.stack-card')
    const ctx = gsap.context(() => {
      cards.forEach((card) => {
        const onEnter = () => {
          gsap.to(card, { rotateX: -4, rotateY: 4, scale: 1.02, duration: 0.35, ease: 'power2.out' })
        }
        const onLeave = () => {
          gsap.to(card, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.45, ease: 'power2.out' })
        }
        card.addEventListener('mouseenter', onEnter)
        card.addEventListener('mouseleave', onLeave)
        card._cleanup = () => {
          card.removeEventListener('mouseenter', onEnter)
          card.removeEventListener('mouseleave', onLeave)
        }
      })
      gsap.from(cards, {
        y: 28,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        scrollTrigger: { trigger: section, start: 'top 85%' },
      })
    }, section)
    return () => {
      cards.forEach((c) => {
        if (c._cleanup) c._cleanup()
      })
      ctx.revert()
    }
  }, [reduce])

  return (
    <section ref={sectionRef} id="stack" className="bg-muted/25 py-20 md:py-28">
      <Container>
        <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">{t('stackHome.title')}</h2>
        <p className="text-muted-foreground mt-2 max-w-xl text-sm sm:text-base">{t('stackHome.subtitle')}</p>

        <div
          className="mt-12 grid gap-4 perspective-[800px] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {SKILLS.map((s) => (
            <article
              key={s.name}
              className="stack-card border-border bg-card flex flex-col rounded-xl border p-4 shadow-sm motion-reduce:transform-none"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-heading font-semibold">{s.name}</h3>
                  <p className="text-muted-foreground text-xs">{s.cat}</p>
                </div>
                <span className="text-xs font-medium" style={{ color: BRAND }}>
                  {levelLabel(s.level)}
                </span>
              </div>
              <div className="bg-muted mt-3 h-1.5 overflow-hidden rounded-full">
                <div
                  className="h-full rounded-full transition-all duration-500 motion-reduce:transition-none"
                  style={{ width: `${s.pct}%`, backgroundColor: BRAND }}
                />
              </div>
              <p className="text-muted-foreground mt-1 text-right text-xs tabular-nums">{s.pct}%</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
