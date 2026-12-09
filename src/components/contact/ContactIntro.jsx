import { Mail, Phone } from 'lucide-react'
import { contact } from '../../data/siteData'
import { Container, SectionBadge } from '../ui'

// "Get in touch with our team" - intro text and buttons on the left,
// navy card with phone and email details on the right.
export default function ContactIntro() {
  const rows = [
    { icon: Phone, label: 'Phone', value: contact.phone, href: contact.phoneHref },
    { icon: Mail, label: 'Enquiries', value: contact.email, href: contact.emailHref },
    { icon: Mail, label: 'Accounts & Billing', value: contact.accountsEmail, href: contact.accountsEmailHref },
  ]

  const buttonClass =
    'inline-flex items-center gap-2.5 rounded-full bg-brand-navy px-6 py-3 text-base font-medium text-white shadow-card transition-colors hover:bg-brand-navyLight'

  return (
    <section aria-labelledby="contact-intro-heading" className="bg-white pb-10 pt-12 lg:pb-12 lg:pt-14">
      <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <SectionBadge>Contact Us</SectionBadge>
          <h2
            className="mt-6 text-3xl font-bold tracking-tight text-brand-ink sm:text-[38px]"
            id="contact-intro-heading"
          >
            Get in touch with our team
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-brand-muted">
            We&apos;re here to help. Whether you have a question about our services or need immediate assistance,
            we&apos;re just a call or email away.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className={buttonClass} href={contact.phoneHref}>
              <Phone aria-hidden="true" className="h-4 w-4" fill="currentColor" strokeWidth={0} />
              Call Now
            </a>
            <a className={buttonClass} href={contact.emailHref}>
              <Mail aria-hidden="true" className="h-4 w-4" />
              Email
            </a>
          </div>
        </div>

        <div className="rounded-2xl bg-brand-navy p-5 text-white shadow-card sm:p-9 lg:col-span-5">
          {/* Each row is one link, so the icon, label and value are all clickable */}
          <ul className="space-y-7">
            {rows.map(({ icon: Icon, label, value, href }) => (
              <li key={label}>
                <a className="group flex items-center gap-3 sm:gap-4" href={href}>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-skySoft text-brand-sky transition-colors group-hover:bg-brand-sky group-hover:text-white sm:h-12 sm:w-12">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-medium uppercase tracking-wide text-white/60">{label}</span>
                    <span className="mt-1 block text-base font-semibold text-white transition-colors [overflow-wrap:anywhere] group-hover:text-brand-sky sm:text-lg">
                      {value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
