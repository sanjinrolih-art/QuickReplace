import { contactProcess } from '../../data/siteData'
import { Container, SectionBadge } from '../ui'

// "From Your First Enquiry to a Completed Job" - intro on the left,
// four numbered steps on the right, inside a light grey panel.
export default function ContactProcess() {
  return (
    <section aria-labelledby="process-heading" className="bg-white py-10 lg:py-12">
      <Container>
        <div className="grid grid-cols-1 gap-10 rounded-2xl border border-brand-line bg-brand-mist p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
          <div className="lg:col-span-5">
            <SectionBadge>Our Process</SectionBadge>
            <h2
              className="mt-6 text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-[38px]"
              id="process-heading"
            >
              From Your First Enquiry to a Completed Job
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-muted">
              Whether it&apos;s a small repair or a job requiring several trades, we take care of the process, keep
              you informed and make sure the work is followed through.
            </p>
          </div>

          <ol className="space-y-4 lg:col-span-7">
            {contactProcess.map((step, index) => (
              <li
                className="flex items-start gap-5 rounded-xl border border-brand-line bg-white p-5 shadow-[0_4px_16px_-10px_rgba(0,27,51,0.2)]"
                key={step.title}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-skySoft text-xl font-bold text-brand-sky">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-brand-ink">{step.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-brand-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
