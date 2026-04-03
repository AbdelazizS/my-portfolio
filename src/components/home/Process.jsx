import { t } from '@/lib/copy'
import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { prefersReducedMotion } from '@/utils/motionPrefs'

const STEP_KEYS = [
  { n: '01', t: 's1t', d: 's1d', dur: 's1dur' },
  { n: '02', t: 's2t', d: 's2d', dur: 's2dur' },
  { n: '03', t: 's3t', d: 's3d', dur: 's3dur' },
  { n: '04', t: 's4t', d: 's4d', dur: 's4dur' },
]

const BRAND = '#42c77a'

export function Process() {
  const reduce = prefersReducedMotion()

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-muted/50 via-background to-muted/40"
        aria-hidden="true"
      />
      <Container className="relative z-10">
        <p className="text-muted-foreground text-xs font-semibold uppercase tracking-[0.2em]">{t('process.eyebrow')}</p>
        <h2 className="font-heading text-foreground mt-2 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
          {t('process.title')}
        </h2>
        <p className="text-muted-foreground mt-3 max-w-xl text-base">{t('process.subtitle')}</p>

        <div className="relative mt-16">
          <div
            className="absolute start-[1.15rem] top-3 bottom-3 w-px bg-gradient-to-b from-transparent via-border to-transparent lg:hidden"
            style={{ background: `linear-gradient(to bottom, transparent, ${BRAND}55, transparent)` }}
            aria-hidden="true"
          />
          <div
            className="absolute start-0 end-0 top-[2.25rem] hidden h-px lg:block"
            style={{ background: `linear-gradient(90deg, transparent, ${BRAND}44, transparent)` }}
            aria-hidden="true"
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {STEP_KEYS.map((step, i) => (
              <motion.article
                key={step.n}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: reduce ? 0 : i * 0.09 }}
                className="border-border/80 bg-card/80 relative rounded-2xl border p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-border hover:shadow-lg lg:p-6 lg:text-center"
              >
                <div className="flex gap-5 lg:flex-col lg:items-center lg:gap-4">
                  <div
                    className="font-mono flex size-11 shrink-0 items-center justify-center rounded-2xl border-2 text-sm font-bold tabular-nums shadow-sm lg:mx-auto"
                    style={{ borderColor: `${BRAND}66`, color: BRAND, backgroundColor: `${BRAND}12` }}
                  >
                    {step.n}
                  </div>
                  <div className="min-w-0 flex-1 text-start lg:text-center">
                    <h3 className="font-heading text-lg font-bold text-foreground">{t(`process.${step.t}`)}</h3>
                    <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{t(`process.${step.d}`)}</p>
                    <p
                      className="mt-3 inline-block rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider"
                      style={{ backgroundColor: `${BRAND}14`, color: BRAND }}
                    >
                      {t(`process.${step.dur}`)}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
