import { Camera, House, Phone, UserRound, Wrench } from 'lucide-react'
import { enquiryChecklist } from '../../data/siteData'
import { Container, SectionBadge } from '../ui'

const icons = { user: UserRound, wrench: Wrench, home: House, phone: Phone, camera: Camera }

// "What to include when emailing us" - five light blue cards
export default function EnquiryChecklist() {
  return (
    <section aria-labelledby="enquiry-checklist-heading" className="bg-white py-10 lg:py-12">
      <Container>
        <SectionBadge>Sending Us An Enquiry</SectionBadge>
        <h2
          className="mt-6 text-2xl font-bold tracking-tight text-brand-ink sm:text-[28px]"
          id="enquiry-checklist-heading"
        >
          What to include when emailing us
        </h2>

        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {enquiryChecklist.map((item) => {
            const Icon = icons[item.icon]
            return (
              <li className="rounded-xl border border-brand-sky/20 bg-brand-skySoft p-6" key={item.title}>
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-brand-sky">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <h3 className="mt-5 text-lg font-semibold leading-snug text-brand-ink">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">{item.text}</p>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
