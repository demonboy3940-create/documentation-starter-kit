import { Mail, MapPin, Phone } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Catalogue } from '@/components/catalogue'
import { About } from '@/components/about'
import { Services } from '@/components/services'
import { ContactForm } from '@/components/contact-form'
import { SiteFooter } from '@/components/site-footer'
import { isPropertyRef } from '@/lib/properties'

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ property?: string | string[] }>
}) {
  const { property } = await searchParams
  const requested = Array.isArray(property) ? property[0] : property
  const defaultProperty = requested && isPropertyRef(requested) ? requested : undefined

  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Catalogue />
        <About />
        <Services />

        <section id="contact" className="scroll-mt-16 py-16 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                Get in touch
              </p>
              <h2 className="mt-3 text-balance font-heading text-3xl font-extrabold tracking-tight md:text-4xl">
                Tell us what you are looking for
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                Ask about a listing, request a viewing or talk through a commercial brief. A
                consultant will reply within one business day.
              </p>

              <ul className="mt-8 flex flex-col gap-4 text-sm">
                <li className="flex items-center gap-3">
                  <Phone className="size-4 text-primary" aria-hidden="true" />
                  <span>+91 98300 00000</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="size-4 text-primary" aria-hidden="true" />
                  <span>hello@squarify.example</span>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="size-4 text-primary" aria-hidden="true" />
                  <span>Park Street, Kolkata, West Bengal 700016</span>
                </li>
              </ul>
            </div>

            <ContactForm key={defaultProperty ?? 'general'} defaultProperty={defaultProperty} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
