import { Mail, Phone } from 'lucide-react'
import { company } from '@/lib/catalogue'

export function ContactSection({ subject }: { subject?: string }) {
  const mailSubject = encodeURIComponent(subject ? `Enquiry: ${subject}` : 'Property enquiry')

  return (
    <section id="contact" className="scroll-mt-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 md:flex-row md:items-center md:justify-between md:px-6 md:py-24">
        <div className="flex max-w-xl flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Enquire</p>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-balance md:text-4xl">
            Tell us what you need. We&apos;ll find the right space.
          </h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Flats, shops, houses or land — share your budget, location and timeline and a Squarify consultant will
            get back to you with a tailored shortlist.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <a
            href={`mailto:${company.email}?subject=${mailSubject}`}
            className="flex items-center gap-3 bg-primary px-5 py-4 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Mail className="size-5" aria-hidden="true" />
            {company.email}
          </a>
          <a
            href={`tel:${company.phone.replace(/\s/g, '')}`}
            className="flex items-center gap-3 border border-foreground px-5 py-4 font-semibold transition-colors hover:bg-foreground hover:text-background"
          >
            <Phone className="size-5" aria-hidden="true" />
            {company.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
