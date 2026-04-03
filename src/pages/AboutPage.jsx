import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Award, Briefcase, Building2, Code2, Coffee, Download, GraduationCap, Heart } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { buttonVariants } from '@/components/ui/button'
import { site } from '@/config/site'
import { cn } from '@/lib/utils'
import { prefersReducedMotion } from '@/utils/motionPrefs'
import { t, raw } from '@/lib/copy'

const BRAND = '#42c77a'

const TIMELINE = [
  { icon: GraduationCap, j: 'j1' },
  { icon: Code2, j: 'j2' },
  { icon: Building2, j: 'j3' },
]

const ACH = [
  { icon: Award, v: '3+', l: 'achYears' },
  { icon: Briefcase, v: '15+', l: 'achProjects' },
  { icon: Heart, v: '100%', l: 'achSatisfaction' },
  { icon: Coffee, v: '∞', l: 'achCoffee' },
]

export default function AboutPage() {
  const reduce = prefersReducedMotion()

  const skillCols = useMemo(() => {
    const fe = raw('about.skillsFE')
    const be = raw('about.skillsBE')
    const db = raw('about.skillsDB')
    const tools = raw('about.skillsTools')
    return [
      { title: t('about.catFrontend'), items: Array.isArray(fe) ? fe : [] },
      { title: t('about.catBackend'), items: Array.isArray(be) ? be : [] },
      { title: t('about.catDatabase'), items: Array.isArray(db) ? db : [] },
      { title: t('about.catTools'), items: Array.isArray(tools) ? tools : [] },
    ]
  }, [])

  return (
    <div className="flex-1 pb-24 pt-16 md:pt-20">
      <Container>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center md:mb-24"
        >
          <p className="text-muted-foreground text-xs font-semibold uppercase tracking-[0.2em]">{t('about.eyebrow')}</p>
          <h1
            className="font-heading text-foreground mt-2 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl"
            style={{ letterSpacing: '-0.02em' }}
          >
            {(() => {
              const parts = t('about.title').split(' ')
              const rest = parts.slice(1).join(' ')
              if (!rest) return <span style={{ color: BRAND }}>{t('about.title')}</span>
              return (
                <>
                  {parts[0]}{' '}
                  <span style={{ color: BRAND }}>{rest}</span>
                </>
              )
            })()}
          </h1>
          <p className="text-muted-foreground mx-auto mt-4 max-w-3xl text-xl">{t('about.subtitle')}</p>
        </motion.div>

        <div className="mb-24 grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="order-2 lg:order-1"
          >
            <div className="border-border bg-card h-full rounded-2xl border p-8 shadow-lg md:p-10">
              <h2 className="text-foreground mb-2 flex items-center gap-3 text-2xl font-bold">
                <span className="h-8 w-2 rounded-full" style={{ backgroundColor: BRAND }} />
                {t('about.whoTitle')}
              </h2>
              <p className="mb-6 text-lg font-medium" style={{ color: BRAND }}>
                {t('about.whoRole')}
              </p>
              <div className="text-muted-foreground space-y-5 text-base leading-relaxed">
                <p>
                  {t('about.p1open')}
                  <strong className="text-foreground font-semibold">{site.name}</strong>
                  {t('about.p1rest')}
                </p>
                <p>{t('about.p2')}</p>
                <p>{t('about.p3')}</p>
              </div>
              <a
                href={site.cvPath}
                download
                className={cn(
                  buttonVariants({ size: 'default' }),
                  'mt-6 inline-flex items-center gap-2 rounded-full font-semibold text-black hover:opacity-90'
                )}
                style={{ backgroundColor: BRAND, borderColor: 'transparent' }}
              >
                <Download className="size-4" />
                {t('about.downloadCv')}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 }}
            className="order-1 lg:order-2"
          >
            <div className="border-border group relative mx-auto aspect-square max-w-md overflow-hidden rounded-2xl border shadow-2xl lg:max-w-none">
              <div
                className="absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: `linear-gradient(to top, ${BRAND}33, transparent)` }}
              />
              <img
                src={site.portraitUrl}
                alt=""
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                width={640}
                height={640}
                loading="eager"
                decoding="async"
              />
            </div>
          </motion.div>
        </div>

        <motion.section
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="mb-12 text-center">
            <h2 className="text-foreground text-3xl font-bold">
              {(() => {
                const parts = t('about.journeyTitle').split(' ')
                const rest = parts.slice(1).join(' ')
                if (!rest) return <span style={{ color: BRAND }}>{t('about.journeyTitle')}</span>
                return (
                  <>
                    {parts[0]}{' '}
                    <span style={{ color: BRAND }}>{rest}</span>
                  </>
                )
              })()}
            </h2>
            <p className="text-muted-foreground mx-auto mt-2 max-w-2xl">{t('about.journeySubtitle')}</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {TIMELINE.map(({ icon: Icon, j }, i) => (
              <motion.div
                key={j}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: reduce ? 0 : i * 0.12 }}
                className="border-border bg-card rounded-xl border p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="bg-muted mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl">
                  <Icon className="size-8" style={{ color: BRAND }} />
                </div>
                <h3 className="mb-3 text-xl font-bold text-foreground">{t(`about.${j}t`)}</h3>
                <p className="text-muted-foreground leading-relaxed">{t(`about.${j}d`)}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="mb-12 text-center">
            <h2 className="text-foreground text-3xl font-bold">
              {(() => {
                const parts = t('about.skillsTitle').split(' ')
                const rest = parts.slice(1).join(' ')
                if (!rest) return <span style={{ color: BRAND }}>{t('about.skillsTitle')}</span>
                return (
                  <>
                    {parts[0]}{' '}
                    <span style={{ color: BRAND }}>{rest}</span>
                  </>
                )
              })()}
            </h2>
            <p className="text-muted-foreground mx-auto mt-2 max-w-2xl">{t('about.skillsSubtitle')}</p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skillCols.map((col, i) => (
              <motion.div
                key={col.title}
                initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: reduce ? 0 : i * 0.08 }}
                className="border-border bg-card rounded-xl border p-6"
              >
                <h3
                  className="text-foreground mb-4 border-b pb-2 text-lg font-bold"
                  style={{ borderColor: `${BRAND}33` }}
                >
                  {col.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {col.items.map((skill) => (
                    <span
                      key={skill}
                      className="bg-muted rounded-full px-3 py-1 text-sm font-medium"
                      style={{ color: BRAND }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-border p-8"
          style={{
            background: `linear-gradient(90deg, color-mix(in srgb, ${BRAND} 8%, transparent), transparent, color-mix(in srgb, ${BRAND} 6%, transparent))`,
          }}
        >
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {ACH.map(({ icon: Icon, v, l }, i) => (
              <motion.div
                key={l}
                initial={reduce ? false : { opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: reduce ? 0 : i * 0.08 }}
                className="text-center"
              >
                <Icon className="mx-auto mb-3 size-10" style={{ color: BRAND }} />
                <div className="text-foreground text-3xl font-bold">{v}</div>
                <div className="text-muted-foreground text-sm">{t(`about.${l}`)}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <div className="mt-12 text-center">
          <Link to="/contact" className={cn(buttonVariants({ variant: 'outline' }), 'rounded-full')}>
            {t('hero.contactMe')}
          </Link>
        </div>
      </Container>
    </div>
  )
}
