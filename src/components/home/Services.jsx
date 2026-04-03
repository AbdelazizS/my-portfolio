import { Link } from 'react-router-dom'
import { t } from '@/lib/copy'
import { motion } from 'framer-motion'
import { Code, Database, Globe, Palette, Smartphone, Zap } from 'lucide-react'
import { showcaseHomeServices } from '@/data/services'
import { Container } from '@/components/ui/Container'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { prefersReducedMotion } from '@/utils/motionPrefs'

const ICONS = {
  code: Code,
  database: Database,
  palette: Palette,
  zap: Zap,
  globe: Globe,
  smartphone: Smartphone,
}

const BRAND = '#42c77a'

export function Services() {
  const reduce = prefersReducedMotion()

  return (
    <section id="services" className="bg-background py-20 md:py-28">
      <Container>
        <div className="mb-12 text-center">
          <p className="text-muted-foreground text-xs font-semibold uppercase tracking-[0.2em]">{t('servicesShowcase.eyebrow')}</p>
          <h2 className="font-heading text-foreground mt-2 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            {t('servicesShowcase.title')}{' '}
            <span style={{ color: BRAND }}>{t('servicesShowcase.titleAccent')}</span>
          </h2>
          <p className="text-muted-foreground mx-auto mt-4 max-w-2xl text-base">{t('servicesShowcase.description')}</p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {showcaseHomeServices.map((s, i) => {
            const Icon = ICONS[s.icon] || Code
            const base = `serviceCards.${s.id}`
            return (
              <motion.article
                key={s.id}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: reduce ? 0 : i * 0.08 }}
                className="border-border bg-card group rounded-2xl border p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/20"
              >
                <div
                  className="mb-6 flex size-12 items-center justify-center rounded-xl bg-muted transition-colors group-hover:bg-muted/80"
                  style={{ color: BRAND }}
                >
                  <Icon className="size-6" aria-hidden="true" />
                </div>
                <h3 className="text-foreground text-lg font-bold">{t(`${base}.title`)}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{t(`${base}.desc`)}</p>
              </motion.article>
            )
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            to="/services"
            className={cn(
              buttonVariants({ variant: 'outline', size: 'lg' }),
              'rounded-full border-2 px-8 font-semibold transition-colors hover:bg-muted/60'
            )}
            style={{ borderColor: BRAND, color: BRAND }}
          >
            {t('servicesShowcase.viewAll')}
          </Link>
        </div>
      </Container>
    </section>
  )
}
