import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import gsap from 'gsap'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button, buttonVariants } from '@/components/ui/button'
import { useThemeStore } from '@/stores/themeStore'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { prefersReducedMotion } from '@/utils/motionPrefs'
import { site } from '@/config/site'
import { t } from '@/lib/copy'

const BRAND = '#42c77a'

const NAV_PATHS = [
  { to: '/', key: 'home', end: true },
  { to: '/about', key: 'about' },
  { to: '/work', key: 'work' },
  { to: '/services', key: 'services' },
  { to: '/contact', key: 'contact' },
]

export function Header() {
  const innerRef = useRef(null)
  const mobilePanelRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const theme = useThemeStore((s) => s.theme)
  const toggleTheme = useThemeStore((s) => s.toggleTheme)

  useFocusTrap(open, mobilePanelRef, () => setOpen(false))

  useLayoutEffect(() => {
    if (!innerRef.current || prefersReducedMotion()) return
    gsap.fromTo(
      innerRef.current,
      { opacity: 0, y: -14 },
      { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out', delay: 0.08 }
    )
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed top-0 right-0 left-0 z-50 w-full transition-[background-color,box-shadow,backdrop-filter] duration-300',
        scrolled || open
          ? 'border-b border-border/60 bg-background/90 shadow-sm backdrop-blur-md'
          : 'border-b border-transparent bg-background/70 backdrop-blur-sm'
      )}
    >
      <div
        ref={innerRef}
        className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <Link
          to="/"
          className="font-heading text-lg font-semibold tracking-tight text-foreground"
          onClick={() => setOpen(false)}
        >
          {site.shortName}
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_PATHS.map(({ to, key, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'relative px-3 py-2 text-sm font-medium transition-colors',
                  isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {t(`nav.${key}`)}
                  <span
                    className={cn(
                      'absolute bottom-1 left-3 right-3 h-px origin-center scale-x-0 rounded-full transition-transform duration-300',
                      isActive && 'scale-x-100'
                    )}
                    style={{ backgroundColor: BRAND }}
                    aria-hidden="true"
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => toggleTheme()}
            aria-label={theme === 'dark' ? t('a11y.lightMode') : t('a11y.darkMode')}
          >
            {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>
          <Link
            to="/contact"
            className={cn(
              buttonVariants({ size: 'default' }),
              'rounded-full font-medium text-black hover:opacity-90'
            )}
            style={{ backgroundColor: BRAND, borderColor: 'transparent' }}
          >
            {t('nav.hireMe')}
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => toggleTheme()}
            aria-label={theme === 'dark' ? t('a11y.lightMode') : t('a11y.darkMode')}
          >
            {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      <div
        ref={mobilePanelRef}
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={cn(
          'fixed top-16 right-0 left-0 z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-background/95 backdrop-blur-md md:hidden',
          open ? 'block' : 'hidden'
        )}
      >
        <nav className="mx-auto flex max-w-[1280px] flex-col gap-1 px-4 py-4" aria-label="Mobile navigation">
          {NAV_PATHS.map(({ to, key, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3 py-3 text-base font-medium',
                  isActive ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted/60'
                )
              }
            >
              {t(`nav.${key}`)}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full px-4 py-3 text-center text-sm font-semibold text-black"
            style={{ backgroundColor: BRAND }}
          >
            {t('nav.hireMe')}
          </Link>
        </nav>
      </div>
    </header>
  )
}
