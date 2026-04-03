import { Link } from 'react-router-dom'
import { t } from '@/lib/copy'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { site } from '@/config/site'
import { prefersReducedMotion } from '@/utils/motionPrefs'

const BRAND = '#42c77a'

export function HomeCta() {
  const reduce = prefersReducedMotion()

  return (
    <section className="relative overflow-hidden border-t border-border/60 py-20 md:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background: `linear-gradient(90deg, color-mix(in srgb, ${BRAND} 8%, transparent), transparent, color-mix(in srgb, ${BRAND} 6%, transparent))`,
        }}
        aria-hidden="true"
      />
      <Container className="relative z-10">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-heading text-foreground text-3xl font-bold tracking-tight md:text-4xl">{t('homeCta.title')}</h2>
          <p className="text-muted-foreground mt-4 text-base md:text-lg">{t('homeCta.subtitle')}</p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
            style={{ backgroundColor: BRAND }}
          >
            {t('homeCta.cta')} <ArrowRight className="size-[18px]" />
          </Link>
          <p className="text-muted-foreground mt-6 text-sm">
            {t('homeCta.orEmail')}{' '}
            <a href={`mailto:${site.email}`} className="font-medium hover:underline" style={{ color: BRAND }}>
              {site.email}
            </a>
          </p>
        </motion.div>
      </Container>
    </section>
  )
}
