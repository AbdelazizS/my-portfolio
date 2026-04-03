import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Seo } from '@/components/seo/Seo'

const pageTitle = {
  '/': 'Abdelaziz Elrasheed · Full-Stack Developer',
  '/about': 'About · Abdelaziz Elrasheed',
  '/work': 'Featured Projects · Abdelaziz Elrasheed',
  '/services': 'Services · Abdelaziz Elrasheed',
  '/contact': 'Contact · Abdelaziz Elrasheed',
}

function titleForPath(pathname) {
  if (pathname.startsWith('/work/') && pathname !== '/work') return 'Project · Abdelaziz Elrasheed'
  return pageTitle[pathname] || pageTitle['/']
}

export function Layout() {
  const location = useLocation()

  return (
    <div className="bg-background text-foreground flex min-h-svh flex-col">
      <Seo title={titleForPath(location.pathname)} path={location.pathname} />
      <Header />
      <main className="flex flex-1 flex-col pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-1 flex-col"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
