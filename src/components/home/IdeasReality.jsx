import { Link } from 'react-router-dom'
import { t } from '@/lib/copy'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { prefersReducedMotion } from '@/utils/motionPrefs'

const BRAND = '#42c77a'

const stats = [
  { k: 's1', l: 's1l' },
  { k: 's2', l: 's2l' },
  { k: 's3', l: 's3l' },
  { k: 's4', l: 's4l' },
]

export function IdeasReality() {
  const reduce = prefersReducedMotion()

  return (
    <section id="ideas" className="bg-muted/30 border-y border-border/60 py-20 md:py-24">
      <Container>
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-muted-foreground text-xs font-semibold uppercase tracking-[0.2em]">{t('ideas.eyebrow')}</p>
            <h2 className="font-heading text-foreground mt-2 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              {t('ideas.title')}
            </h2>
            <p className="text-muted-foreground mt-4 text-base leading-relaxed sm:text-lg">{t('ideas.body')}</p>

            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              {stats.map(({ k, l }) => (
                <div
                  key={k}
                  className="border-border bg-card rounded-2xl border p-4 text-center shadow-sm transition-shadow hover:shadow-md"
                >
                  <p className="text-2xl font-bold sm:text-3xl" style={{ color: BRAND }}>
                    {t(`ideas.${k}`)}
                  </p>
                  <p className="text-muted-foreground mt-1 text-xs sm:text-sm">{t(`ideas.${l}`)}</p>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-80"
              style={{ color: BRAND }}
            >
              {t('ideas.learnMore')} <ArrowRight className="size-4" />
            </Link>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
