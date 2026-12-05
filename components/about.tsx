import Image from 'next/image'

const principles = [
  {
    title: 'Local knowledge',
    body: 'We know Kolkata street by street, from the established addresses of South Kolkata to the fast-growing New Town and Rajarhat belt.',
  },
  {
    title: 'Paperwork you can trust',
    body: 'Title, mutation, tax receipts and approvals are reviewed before we recommend a property, so surprises come early, not at registration.',
  },
  {
    title: 'One team, start to finish',
    body: 'From the first shortlist to site visits, negotiation and registration, you deal with the same Squarify consultant throughout.',
  },
]

const areas = [
  'Salt Lake',
  'New Town',
  'Rajarhat',
  'Ballygunge',
  'Alipore',
  'Park Street',
  'Gariahat',
  'Behala',
  'Joka',
  'EM Bypass',
  'Sonarpur',
]

export function About() {
  return (
    <section id="about" className="scroll-mt-16 border-t border-border py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
        <div className="relative mx-auto aspect-square w-full max-w-sm">
          <Image
            src="/images/squarify-logo.jpg"
            alt="Squarify logo: a gold eight-pointed star of nested squares around the letter S"
            fill
            sizes="(min-width: 1024px) 384px, 90vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">About us</p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-extrabold tracking-tight md:text-4xl">
            A Kolkata consultancy for every square foot
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            Squarify is a real estate consultancy based in Kolkata. We help families, investors and
            businesses buy, sell and lease flats, shops, houses and land, with honest advice on
            price, location and legal standing at every step.
          </p>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Our mark says it plainly: squares layered around a single centre. Every deal is built
            the same way, with a solid foundation, clear boundaries and you at the heart of it.
          </p>

          <ul className="mt-8 flex flex-col divide-y divide-border border-y border-border">
            {principles.map((item) => (
              <li key={item.title} className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-6">
                <h3 className="font-heading font-bold sm:w-48 sm:shrink-0">{item.title}</h3>
                <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <p className="text-sm font-semibold">Where we work</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {areas.map((area) => (
                <li key={area} className="border border-border bg-card px-3 py-1.5 text-sm">
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
