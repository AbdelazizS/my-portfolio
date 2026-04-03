import { Link } from 'react-router-dom'
import { t } from '@/lib/copy'
import { motion } from 'framer-motion'
import { Code, Database, Globe, Palette, Smartphone, Zap, ArrowRight } from 'lucide-react'
import { showcaseAllServices } from '@/data/services'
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

export default function ServicesPage() {
  const reduce = prefersReducedMotion()

  return (
    <div className="flex-1 py-16 md:py-24">
      <Container>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <p className="text-muted-foreground text-xs font-semibold uppercase tracking-[0.2em]">{t('servicesShowcase.eyebrow')}</p>
          <h1 className="font-heading text-foreground mt-2 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            {t('servicesPage.title')}{' '}
            <span style={{ color: BRAND }}>{t('servicesPage.titleAccent')}</span>
          </h1>
          <p className="text-muted-foreground mx-auto mt-4 max-w-3xl text-xl">{t('servicesPage.subtitle')}</p>
        </motion.div>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {showcaseAllServices.map((s, i) => {
            const Icon = ICONS[s.icon] || Code
            const base = `serviceCards.${s.id}`
            return (
              <motion.article
                key={s.id}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: reduce ? 0 : i * 0.06 }}
                className="border-border bg-card group rounded-2xl border p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className="mb-6 flex size-12 items-center justify-center rounded-xl bg-muted transition-colors"
                  style={{ color: BRAND }}
                >
                  <Icon className="size-6" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-bold text-foreground">{t(`${base}.title`)}</h2>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{t(`${base}.desc`)}</p>
              </motion.article>
            )
          })}
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-muted mx-auto mt-20 max-w-3xl rounded-2xl border border-border p-10 text-center"
        >
          <h3 className="text-2xl font-bold text-foreground">{t('servicesPage.ctaBoxTitle')}</h3>
          <p className="text-muted-foreground mt-3">{t('servicesPage.ctaBoxSubtitle')}</p>
          <Link
            to="/contact"
            className={cn(
              buttonVariants({ size: 'lg' }),
              'mt-6 inline-flex items-center gap-2 rounded-full font-semibold text-black hover:opacity-90'
            )}
            style={{ backgroundColor: BRAND, borderColor: 'transparent' }}
          >
            {t('servicesPage.cta')} <ArrowRight className="size-4" />
          </Link>
        </motion.div>
      </Container>
    </div>
  )
}
