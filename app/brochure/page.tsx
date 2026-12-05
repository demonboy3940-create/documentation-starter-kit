import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PrintButton } from '@/components/print-button'
import { categories, formatArea, formatPrice, properties } from '@/lib/properties'

export const metadata: Metadata = {
  title: 'Brochure | Squarify',
  description: 'The complete Squarify property brochure: flats, shops, houses and land.',
}

export default function BrochurePage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 md:py-16">
        <header className="flex flex-col gap-6 border-b-2 border-primary pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Squarify property brochure
            </p>
            <h1 className="mt-3 text-balance font-heading text-4xl font-extrabold tracking-tight md:text-5xl">
              Flats, shops, houses and land
            </h1>
            <p className="mt-3 max-w-xl text-pretty leading-relaxed text-muted-foreground">
              Your Kolkata consultant for all residential and commercial needs. All prices are in
              Indian rupees. Quote the reference number when you get in touch.
            </p>
          </div>
          <PrintButton />
        </header>

        {categories.map((category) => {
          const items = properties.filter((p) => p.category === category.id)
          return (
            <section key={category.id} className="mt-12 break-inside-avoid-page">
              <h2 className="font-heading text-2xl font-extrabold">{category.plural}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{category.intro}</p>

              <ul className="mt-6 flex flex-col divide-y divide-border border-y border-border">
                {items.map((property) => (
                  <li
                    key={property.ref}
                    className="flex break-inside-avoid flex-col gap-4 py-5 sm:flex-row"
                  >
                    <div className="relative aspect-[11/6] w-full shrink-0 overflow-hidden bg-muted sm:w-56">
                      <Image
                        src={property.image}
                        alt={`${property.title} in ${property.location}`}
                        fill
                        sizes="(min-width: 640px) 224px, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-1">
                      <p className="font-mono text-xs text-muted-foreground">{property.ref}</p>
                      <h3 className="font-heading text-lg font-bold">{property.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {property.location}
                        {' / '}
                        {formatArea(property)}
                        {property.beds ? ` / ${property.beds} BHK` : ''}
                        {property.baths ? ` / ${property.baths} bath` : ''}
                      </p>
                      <p className="mt-1 text-pretty text-sm leading-relaxed">{property.blurb}</p>
                    </div>
                    <p className="font-heading text-xl font-extrabold text-primary sm:text-right">
                      {formatPrice(property.price)}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}

        <p className="mt-12 text-sm text-muted-foreground">
          To enquire, visit{' '}
          <Link href="/#contact" className="font-semibold text-primary underline">
            the contact form
          </Link>{' '}
          or call +91 98300 00000.
        </p>
      </main>
      <SiteFooter />
    </>
  )
}
