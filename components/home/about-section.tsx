const services = [
  {
    title: 'Buy & sell',
    body: 'Shortlisting, site visits, price negotiation and paperwork for flats, houses, shops and land.',
  },
  {
    title: 'Rent & lease',
    body: 'Matching tenants and owners for homes and commercial spaces, with clear agreements.',
  },
  {
    title: 'Investment advice',
    body: 'Location, rental yield and long-term value analysis before you commit.',
  },
  {
    title: 'Legal & title checks',
    body: 'Verification of ownership, approvals and documents so every deal stays clean.',
  },
]

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 border-b bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-5 md:px-6 md:py-24">
        <div className="flex flex-col gap-4 md:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">About Squarify</p>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-balance md:text-4xl">
            One consultant for every square foot.
          </h2>
          <p className="leading-relaxed text-primary-foreground/80 text-pretty">
            Whether you are buying your first flat, opening a shop, building a family home or investing in land,
            Squarify brings residential and commercial expertise under one roof — so you deal with one trusted
            team from first enquiry to final handover.
          </p>
        </div>
        <ul className="grid gap-px bg-primary-foreground/20 sm:grid-cols-2 md:col-span-3">
          {services.map((service) => (
            <li key={service.title} className="flex flex-col gap-2 bg-primary p-6">
              <span aria-hidden="true" className="size-3 bg-accent" />
              <h3 className="font-heading text-lg font-bold">{service.title}</h3>
              <p className="text-sm leading-relaxed text-primary-foreground/80">{service.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
