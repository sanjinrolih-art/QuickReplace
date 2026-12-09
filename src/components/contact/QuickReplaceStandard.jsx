import { Check } from 'lucide-react'
import { contactStandards } from '../../data/siteData'
import { Container, SectionBadge } from '../ui'

// "Why Clients Choose Quick Replace" - three cards in a row
export default function QuickReplaceStandard() {
  return (
    <section aria-labelledby="why-choose-heading" className="bg-white pb-16 pt-10 lg:pb-20 lg:pt-12">
      <Container>
        <SectionBadge>Why Clients Choose Quick Replace</SectionBadge>
        <h2 className="mt-6 text-2xl font-bold tracking-tight text-brand-ink sm:text-[28px]" id="why-choose-heading">
          Built for homeowners and businesses who want one reliable partner.
        </h2>

        <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {contactStandards.map((item) => (
            <li className="rounded-xl border border-brand-line bg-brand-mist p-7" key={item.title}>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-skySoft text-brand-sky">
                <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              <h3 className="mt-5 text-lg font-semibold leading-snug text-brand-ink">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
