import { Hero } from '@/components/home/Hero'
import { IdeasReality } from '@/components/home/IdeasReality'
import { FeaturedWork } from '@/components/home/FeaturedWork'
import { Services } from '@/components/home/Services'
import { Process } from '@/components/home/Process'
import { HomeCta } from '@/components/home/HomeCta'
import { ContactSection } from '@/components/home/ContactSection'

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      <IdeasReality />
      <FeaturedWork />
      <Services />
      <Process />
      <HomeCta />
      <ContactSection />
    </div>
  )
}
