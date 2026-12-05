import Image from 'next/image'
import { MapPin } from 'lucide-react'
import type { Property } from '@/lib/catalogue'
import { company } from '@/lib/catalogue'

export function PropertyCard({ property, reverse = false }: { property: Property; reverse?: boolean }) {
  const subject = encodeURIComponent(`Enquiry: ${property.title}`)

  return (
    <article className={`flex flex-col border bg-card md:flex-row ${reverse ? 'md:flex-row-reverse' : ''}`}>
      <div className="relative aspect-square w-full md:w-1/2">
        <Image
          src={property.image || '/placeholder.svg'}
          alt={`${property.title} — ${property.configuration}`}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
        <span className="absolute left-0 top-0 bg-accent px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent-foreground">
          {property.status}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-8 p-6 md:p-10">
        <div className="flex flex-col gap-3">
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-4" aria-hidden="true" />
            {property.location}
          </p>
          <h3 className="font-heading text-2xl font-extrabold tracking-tight md:text-3xl">
            {property.title}
          </h3>
        </div>

        <dl className="grid grid-cols-2 border-y">
          <div className="flex flex-col gap-1 border-r py-4 pr-4">
            <dt className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Area</dt>
            <dd className="font-heading text-lg font-bold">{property.area}</dd>
          </div>
          <div className="flex flex-col gap-1 py-4 pl-4">
            <dt className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Type</dt>
            <dd className="font-heading text-lg font-bold">{property.configuration}</dd>
          </div>
        </dl>

        <ul className="flex flex-col gap-2" aria-label="Highlights">
          {property.highlights.map((highlight) => (
            <li key={highlight} className="flex items-center gap-3 text-sm">
              <span aria-hidden="true" className="size-2 shrink-0 bg-primary" />
              {highlight}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">Price on request</p>
          <a
            href={`mailto:${company.email}?subject=${subject}`}
            className="bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Enquire about this property
          </a>
        </div>
      </div>
    </article>
  )
}
