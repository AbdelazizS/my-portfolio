import { lazy, Suspense, useLayoutEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Toaster } from 'sonner'
import { Preloader } from '@/components/preloader/Preloader'
import { Layout } from '@/components/layout/Layout'
import { useThemeStore } from '@/stores/themeStore'

const HomePage = lazy(() => import('@/pages/HomePage'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const WorkPage = lazy(() => import('@/pages/WorkPage'))
const ServicesPage = lazy(() => import('@/pages/ServicesPage'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))
const ProjectDetailPage = lazy(() => import('@/pages/ProjectDetailPage'))

function RouteFallback() {
  return <div className="bg-background min-h-[50svh]" aria-hidden="true" />
}

export default function App() {
  const [ready, setReady] = useState(false)
  const initTheme = useThemeStore((s) => s.initTheme)

  useLayoutEffect(() => {
    initTheme()
  }, [initTheme])

  return (
    <>
      {!ready && <Preloader onComplete={() => setReady(true)} />}
      {ready && (
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/work/:slug" element={<ProjectDetailPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Route>
          </Routes>
        </Suspense>
      )}
      <Toaster richColors position="top-center" closeButton />
    </>
  )
}
