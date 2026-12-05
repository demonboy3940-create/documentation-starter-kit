import { Building2, Compass, Handshake, Store } from 'lucide-react'

const services = [
  {
    icon: Building2,
    title: 'Residential',
    body: 'Flats and houses, bought, sold or let, with a consultant who knows each neighbourhood.',
  },
  {
    icon: Store,
    title: 'Commercial',
    body: 'Shops and retail units matched to footfall, frontage and the way your business trades.',
  },
  {
    icon: Compass,
    title: 'Land',
    body: 'Surveyed plots with verified titles, so you build on solid ground from day one.',
  },
  {
    icon: Handshake,
    title: 'Advisory',
    body: 'Valuations, viewings, negotiation and paperwork handled by one team from start to finish.',
  },
]

export function Services() {
  return (
    <section id="services" className="scroll-mt-16 bg-primary py-16 text-primary-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Consultancy
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-extrabold tracking-tight md:text-4xl">
            One consultant for all your residential and commercial needs
          </h2>
        </div>

        <ul className="mt-12 grid gap-px bg-primary-foreground/20 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex flex-col gap-3 bg-primary p-6">
              <Icon className="size-6 text-accent" aria-hidden="true" />
              <h3 className="font-heading text-lg font-bold">{title}</h3>
              <p className="text-pretty text-sm leading-relaxed text-primary-foreground/80">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
