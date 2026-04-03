import { Container } from '@/components/ui/Container'
import { ContactPageContent } from '@/components/contact/ContactPageContent'

export default function ContactPage() {
  return (
    <div className="flex-1 py-16 md:py-24">
      <Container>
        <ContactPageContent />
      </Container>
    </div>
  )
}
