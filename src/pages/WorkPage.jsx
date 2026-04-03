import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { t } from '@/lib/copy'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { projects, getProjectFilterCategories } from '@/data/projects'
import { Container } from '@/components/ui/Container'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { prefersReducedMotion } from '@/utils/motionPrefs'

const BRAND = '#42c77a'

export default function WorkPage() {
  const [filter, setFilter] = useState('all')
  const reduce = prefersReducedMotion()

  const categories = useMemo(() => ['all', ...getProjectFilterCategories()], [])
  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.filterCategory === filter)),
    [filter]
  )

  return (
    <div className="flex-1 py-16 md:py-24">
      <Container>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center md:mb-16"
        >
          <p className="text-muted-foreground text-xs font-semibold uppercase tracking-[0.2em]">{t('featured.eyebrow')}</p>
          <h1 className="font-heading text-foreground mt-2 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            {t('workPage.title')}{' '}
            <span style={{ color: BRAND }}>{t('workPage.titleAccent')}</span>
          </h1>
          <p className="text-muted-foreground mx-auto mt-4 max-w-3xl text-lg">{t('workPage.subtitle')}</p>
        </motion.div>

        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none',
                filter === cat
                  ? 'text-black shadow-md'
                  : 'border-border bg-card text-muted-foreground hover:bg-muted/80 border'
              )}
              style={
                filter === cat
                  ? { backgroundColor: BRAND, borderColor: 'transparent' }
                  : undefined
              }
            >
              {cat === 'all' ? t('workPage.all') : t(`workFilters.${cat}`)}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => {
              const base = `projects.${p.i18nKey}`
              return (
                <motion.article
                  key={p.id}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ delay: reduce ? 0 : i * 0.06 }}
                  className="border-border bg-card group overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 hover:shadow-lg"
                >
                  <Link
                    to={`/work/${p.slug}`}
                    className="focus-visible:ring-ring block rounded-2xl focus-visible:ring-2 focus-visible:outline-none"
                  >
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={p.image}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:opacity-0" />
                    </div>
                    <div className="p-6">
                      <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: BRAND }}>
                        {t(`${base}.category`)}
                      </span>
                      <h2 className="font-heading mt-1 text-lg font-bold text-foreground">{t(`${base}.title`)}</h2>
                      <p className="text-muted-foreground mt-2 line-clamp-2 text-sm leading-relaxed">{t(`${base}.short`)}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {p.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border px-3 py-1 text-xs font-medium"
                            style={{ borderColor: `${BRAND}44`, color: BRAND }}
                          >
                            {tech}
                          </span>
                        ))}
                        {p.technologies.length > 3 && (
                          <span className="bg-muted text-muted-foreground rounded-full px-3 py-1 text-xs font-medium">
                            +{p.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.article>
              )
            })}
          </div>
        ) : (
          <div className="py-20 text-center">
            <Sparkles className="text-muted-foreground mx-auto mb-4 size-12" />
            <p className="text-muted-foreground text-lg">{t('workPage.emptyFilter')}</p>
          </div>
        )}

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-muted mt-20 max-w-3xl mx-auto rounded-2xl border border-border p-10 text-center"
        >
          <h3 className="text-foreground text-2xl font-bold">{t('workPage.ctaTitle')}</h3>
          <p className="text-muted-foreground mt-3">{t('workPage.ctaSubtitle')}</p>
          <Link
            to="/contact"
            className={cn(
              buttonVariants({ size: 'lg' }),
              'mt-6 inline-flex items-center gap-2 rounded-full font-semibold text-black hover:opacity-90'
            )}
            style={{ backgroundColor: BRAND, borderColor: 'transparent' }}
          >
            {t('workPage.ctaButton')} <ArrowRight className="size-4" />
          </Link>
        </motion.div>
      </Container>
    </div>
  )
}
