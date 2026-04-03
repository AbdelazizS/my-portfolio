import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '@/data/projects'
import { Container } from '@/components/ui/Container'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { prefersReducedMotion } from '@/utils/motionPrefs'
import { t } from '@/lib/copy'

const BRAND = '#42c77a'

export function FeaturedWork() {
  const reduce = prefersReducedMotion()
  const featured = projects.filter((p) => p.featured)

  return (
    <section id="work" className="bg-muted/30 border-y border-border/60 py-20 md:py-28">
      <Container>
        <div className="mb-10 md:mb-12">
          <p className="text-muted-foreground text-xs font-semibold uppercase tracking-[0.2em]">{t('featured.eyebrow')}</p>
          <h2 className="font-heading text-foreground mt-2 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            {t('featured.title')}{' '}
            <span style={{ color: BRAND }}>{t('featured.titleAccent')}</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl text-base">{t('featured.subtitle')}</p>
        </div>

        <div className="relative -mx-4 md:-mx-6">
          <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 pt-1 scroll-px-4 px-4 md:scroll-px-6 md:px-6">
            {featured.map((p, i) => {
              const base = `projects.${p.i18nKey}`
              return (
                <motion.article
                  key={p.id}
                  initial={reduce ? false : { opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ delay: reduce ? 0 : i * 0.06 }}
                  className={cn(
                    'border-border bg-card w-[min(92vw,420px)] shrink-0 snap-center overflow-hidden rounded-2xl border shadow-sm',
                    'transition-shadow duration-300 hover:shadow-lg md:w-[min(42vw,480px)] lg:w-[440px]'
                  )}
                >
                  <Link
                    to={`/work/${p.slug}`}
                    className="focus-visible:ring-ring group block rounded-2xl focus-visible:ring-2 focus-visible:outline-none"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={p.image}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        loading="lazy"
                        decoding="async"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                        aria-hidden="true"
                      />
                      <span
                        className="absolute end-4 top-4 inline-flex size-10 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md backdrop-blur-sm transition-transform duration-300 group-hover:scale-105"
                        aria-hidden="true"
                      >
                        <ArrowUpRight className="size-5" />
                      </span>
                      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                        <span className="text-xs font-semibold uppercase tracking-wider text-white/90" style={{ color: BRAND }}>
                          {t(`${base}.category`)}
                        </span>
                        <h3 className="font-heading mt-1 text-xl font-bold tracking-tight">{t(`${base}.title`)}</h3>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-muted-foreground line-clamp-2 text-sm leading-relaxed">{t(`${base}.short`)}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {p.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border px-3 py-1 text-xs font-medium"
                            style={{ borderColor: `${BRAND}44`, color: BRAND }}
                          >
                            {tech}
                          </span>
                        ))}
                        {p.technologies.length > 4 && (
                          <span className="bg-muted text-muted-foreground rounded-full px-3 py-1 text-xs font-medium">
                            +{p.technologies.length - 4}
                          </span>
                        )}
                      </div>
                      <span className="text-muted-foreground group-hover:text-foreground mt-4 inline-flex items-center gap-1 text-sm font-medium transition-colors">
                        {t('featured.viewCase')} <ArrowUpRight className="size-3.5" />
                      </span>
                    </div>
                  </Link>
                </motion.article>
              )
            })}
          </div>
        </div>

        <div className="mt-10 flex justify-center md:mt-12">
          <Link
            to="/work"
            className={cn(
              buttonVariants({ size: 'lg' }),
              'rounded-full px-8 font-semibold text-black hover:opacity-90'
            )}
            style={{ backgroundColor: BRAND, borderColor: 'transparent' }}
          >
            {t('featured.viewAll')}
          </Link>
        </div>
      </Container>
    </section>
  )
}
