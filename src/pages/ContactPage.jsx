import PageHero from '../components/PageHero'
import ContactIntro from '../components/contact/ContactIntro'
import EnquiryChecklist from '../components/contact/EnquiryChecklist'
import ContactProcess from '../components/contact/ContactProcess'
import QuickReplaceStandard from '../components/contact/QuickReplaceStandard'
import ServiceLocator from '../components/ServiceLocator'
import { contact } from '../data/siteData'

export default function ContactPage() {
  return (
    <>
      <PageHero
        accent="Contact"
        breadcrumb="Contact Us"
        description="Have a property repair or maintenance job you need help with? Send us the details and we'll take it from there. From small repairs to jobs requiring multiple trades, our team can coordinate the work from start to finish."
        image="/images/contact-hero-meeting.jpg"
        imageAlt="Quick Replace staff in hi-vis vests planning a job around a meeting table"
        secondaryAction={{ label: 'Email Us', href: contact.emailHref }}
        singleLine
        title="Quick Replace"
      />

      <ContactIntro />
      <EnquiryChecklist />
      <ContactProcess />
      <QuickReplaceStandard />
      <ServiceLocator />
    </>
  )
}
