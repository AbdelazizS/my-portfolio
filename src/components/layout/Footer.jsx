import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { Mail } from 'lucide-react'
import { IconGithub, IconLinkedin } from '@/components/icons/BrandSocial'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/Container'
import { getFormspreeNewsletterUrl, site } from '@/config/site'
import { submitToFormspree } from '@/utils/formspree'
import { t } from '@/lib/copy'

const QUICK = [
  { to: '/', key: 'home' },
  { to: '/about', key: 'about' },
  { to: '/work', key: 'work' },
  { to: '/contact', key: 'contact' },
]

const SERVICE_LINKS = [{ to: '/services', key: 'services' }]

export function Footer() {
  const [email, setEmail] = useState('')
  const [nlStatus, setNlStatus] = useState('idle')

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const onNewsletter = async (e) => {
    e.preventDefault()
    const endpoint = getFormspreeNewsletterUrl()
    const trimmed = email.trim()
    if (!trimmed) return

    setNlStatus('sending')
    if (endpoint) {
      const res = await submitToFormspree(endpoint, {
        email: trimmed,
        _subject: 'Newsletter signup (portfolio)',
      })
      setNlStatus(res.ok ? 'ok' : 'err')
      if (res.ok) {
        setEmail('')
        toast.success(t('footer.subscribeSuccess'))
      } else toast.error(t('footer.subscribeError'))
      return
    }

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Newsletter signup')}&body=${encodeURIComponent(`Please add: ${trimmed}`)}`
    setNlStatus('ok')
    setEmail('')
    toast.success(t('footer.subscribeSuccess'))
  }

  return (
    <footer className="border-t border-border bg-muted/30">
      <Container className="py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link to="/" className="font-heading text-lg font-semibold tracking-tight">
              {site.shortName}
            </Link>
            <p className="text-muted-foreground mt-3 max-w-xs text-sm leading-relaxed">{t('footer.tagline')}</p>
          </div>

          <div>
            <h3 className="text-foreground text-sm font-semibold uppercase tracking-wider">{t('footer.quickLinks')}</h3>
            <ul className="mt-4 space-y-2">
              {QUICK.map(({ to, key }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    {t(`nav.${key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-foreground text-sm font-semibold uppercase tracking-wider">{t('footer.servicesTitle')}</h3>
            <ul className="mt-4 space-y-2">
              {SERVICE_LINKS.map(({ to, key }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    {t(`nav.${key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-foreground text-sm font-semibold uppercase tracking-wider">{t('footer.newsletterTitle')}</h3>
            <p className="text-muted-foreground mt-3 text-sm">{t('footer.newsletterHint')}</p>
            <form onSubmit={onNewsletter} className="mt-4 flex flex-col gap-2 sm:flex-row sm:gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('footer.emailPlaceholder')}
                className="border-input bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-ring flex-1 rounded-lg border px-3 py-2 text-sm outline-none focus-visible:ring-2"
                required
                aria-label={t('footer.emailPlaceholder')}
                disabled={nlStatus === 'sending'}
              />
              <Button type="submit" className="shrink-0" disabled={nlStatus === 'sending'}>
                {nlStatus === 'sending' ? t('footer.subscribing') : t('footer.subscribe')}
              </Button>
            </form>
            {nlStatus === 'err' && <p className="text-destructive mt-2 text-xs">{t('footer.subscribeError')}</p>}
            <div className="mt-6 flex gap-3">
              <a
                href={site.social.github}
                target="_blank"
                rel="noreferrer noopener"
                className="text-muted-foreground hover:text-foreground focus-visible:ring-ring rounded-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
                aria-label={t('hero.github')}
              >
                <IconGithub className="size-[22px]" />
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="text-muted-foreground hover:text-foreground focus-visible:ring-ring rounded-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
                aria-label={t('hero.linkedin')}
              >
                <IconLinkedin className="size-[22px]" />
              </a>
              <a
                href={`mailto:${site.email}`}
                className="text-muted-foreground hover:text-foreground focus-visible:ring-ring rounded-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
                aria-label={t('hero.email')}
              >
                <Mail className="size-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-muted-foreground text-sm">{t('footer.rights', { year: new Date().getFullYear() })}</p>
          <Button type="button" variant="outline" size="sm" onClick={scrollTop} className="rounded-full">
            {t('footer.backToTop')}
          </Button>
        </div>
      </Container>
    </footer>
  )
}
