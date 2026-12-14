import ContactForm from '@/components/ContactForm'
import { Offices } from '@/components/Offices'

export const metadata = {
  title: 'Start a project',
  description:
    'Discuss a CAD automation, SolidCraft, or AI integration project with Aboni Tech.',
  alternates: { canonical: '/contact' },
  openGraph: { title: 'Start a project', url: '/contact' },
}
export default function Contact() {
  return (
    <div className="paper">
      <div className="wrap split contact">
        <div>
          <p className="eyebrow">Start a project</p>
          <h1>What would you like to automate?</h1>
          <p className="lead">
            Tell us how you handle a typical order and where it slows down.
            We’ll follow up to discuss what we can automate and where to start.
          </p>
          <Offices className="mt-10 hidden md:block" />
          <div className="mt-5 hidden gap-5 text-sm md:flex">
            <a href="mailto:careers@abonitech.com">Careers ↗</a>
            <a href="mailto:press@abonitech.com">Press ↗</a>
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  )
}
