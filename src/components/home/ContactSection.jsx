import { Container } from '@/components/ui/Container'
import { ContactPageContent } from '@/components/contact/ContactPageContent'

export function ContactSection() {
  return (
    <section id="contact" className="bg-background py-20 md:py-24">
      <Container>
        <ContactPageContent titleAsH2 />
      </Container>
    </section>
  )
}
