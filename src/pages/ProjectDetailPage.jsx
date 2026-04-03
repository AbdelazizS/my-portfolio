import { Link, Navigate, useParams } from 'react-router-dom'
import { t } from '@/lib/copy'
import { ArrowLeft } from 'lucide-react'
import { getProjectBySlug } from '@/data/projects'
import { Container } from '@/components/ui/Container'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const BRAND = '#42c77a'

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const project = slug ? getProjectBySlug(slug) : null

  if (!project) {
    return <Navigate to="/work" replace />
  }

  const base = `projects.${project.i18nKey}`
  const highlights = [t(`${base}.h1`), t(`${base}.h2`), t(`${base}.h3`)]

  return (
    <div className="flex-1 py-16 md:py-24">
      <Container>
        <Link
          to="/work"
          className="text-muted-foreground hover:text-foreground focus-visible:ring-ring mb-8 inline-flex items-center gap-1.5 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"
        >
          <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
          {t('projectDetail.back')}
        </Link>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div>
            <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider">{t(`${base}.category`)}</p>
            <h1 className="font-heading mt-2 text-4xl font-semibold tracking-tight">{t(`${base}.title`)}</h1>
            <p className="text-muted-foreground mt-4 max-w-2xl text-lg leading-relaxed">{t(`${base}.long`)}</p>

            <div className="mt-10 aspect-video overflow-hidden rounded-2xl border border-border shadow-sm">
              <img
                src={project.image}
                alt=""
                className="h-full w-full object-cover"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>

          <aside className="space-y-8 rounded-2xl border border-border bg-muted/20 p-6 lg:sticky lg:top-24">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider">{t('projectDetail.stack')}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li key={tech} className="bg-background rounded-md border border-border px-2.5 py-1 text-xs font-medium">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider">{t('projectDetail.highlights')}</h2>
              <ul className="text-muted-foreground mt-3 list-inside list-disc space-y-2 text-sm">
                {highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
            <Link
              to="/contact"
              className={cn(buttonVariants({ size: 'lg' }), 'w-full rounded-full font-semibold text-black')}
              style={{ backgroundColor: BRAND, borderColor: 'transparent' }}
            >
              {t('projectDetail.cta')}
            </Link>
          </aside>
        </div>
      </Container>
    </div>
  )
}
