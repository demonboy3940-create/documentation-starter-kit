import Image from 'next/image'
import Link from 'next/link'
import { Bath, BedDouble, MapPin, Ruler } from 'lucide-react'
import { formatArea, formatPrice, getCategory, type Property } from '@/lib/properties'

export function PropertyCard({ property }: { property: Property }) {
  const category = getCategory(property.category)

  return (
    <article className="flex flex-col border border-border bg-card">
      <div className="relative aspect-[11/6] overflow-hidden bg-muted">
        <Image
          src={property.image}
          alt={`${property.title}, ${category.label.toLowerCase()} in ${property.location}`}
          fill
          sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <span className="absolute left-3 top-3 bg-foreground px-2 py-1 text-xs font-semibold uppercase tracking-wider text-background">
          {category.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <p className="font-mono text-xs text-muted-foreground">{property.ref}</p>
          <h3 className="mt-1 text-balance font-heading text-lg font-bold leading-snug">
            {property.title}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-3.5" aria-hidden="true" />
            {property.location}
          </p>
        </div>

        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          {property.blurb}
        </p>

        <dl className="flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-4 text-sm">
          {property.beds ? (
            <div className="flex items-center gap-1.5">
              <BedDouble className="size-4 text-primary" aria-hidden="true" />
              <dt className="sr-only">Bedrooms</dt>
              <dd>{property.beds} BHK</dd>
            </div>
          ) : null}
          {property.baths ? (
            <div className="flex items-center gap-1.5">
              <Bath className="size-4 text-primary" aria-hidden="true" />
              <dt className="sr-only">Bathrooms</dt>
              <dd>{property.baths} bath</dd>
            </div>
          ) : null}
          <div className="flex items-center gap-1.5">
            <Ruler className="size-4 text-primary" aria-hidden="true" />
            <dt className="sr-only">Area</dt>
            <dd>{formatArea(property)}</dd>
          </div>
        </dl>

        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <p className="font-heading text-xl font-extrabold text-primary">
            {formatPrice(property.price)}
          </p>
          <Link
            href={`/?property=${property.ref}#contact`}
            scroll
            className="border border-primary px-3 py-1.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Enquire
            <span className="sr-only"> about {property.title}</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
