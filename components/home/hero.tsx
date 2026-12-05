import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { categories, company } from '@/lib/catalogue'

export function Hero() {
  return (
    <section className="border-b">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2 md:items-center md:px-6 md:py-20">
        <div className="flex flex-col gap-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Property Catalogue & Brochure
          </p>
          <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-6xl">
            {company.promise}.
          </h1>
          <p className="max-w-md leading-relaxed text-muted-foreground text-pretty">
            Flats, shops, houses and land — all available. Squarify helps you find, compare and secure the right
            property, with honest advice at every step.
          </p>
          <ul className="flex flex-wrap gap-2" aria-label="Available property types">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/catalogue/${category.slug}`}
                  className="flex items-center gap-2 border bg-card px-3 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
                >
                  <span aria-hidden="true" className="size-2 bg-accent" />
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <Link
              href="#catalogue"
              className="flex items-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Browse the catalogue
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="#contact"
              className="flex items-center border border-foreground px-5 py-3 text-sm font-semibold transition-colors hover:bg-foreground hover:text-background"
            >
              Talk to a consultant
            </Link>
          </div>
        </div>
        <div className="relative aspect-square w-full">
          <Image
            src="/images/hero.png"
            alt="Modern Squarify residential tower at dusk with lit balconies"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute bottom-0 left-0 flex size-28 flex-col justify-end bg-accent p-3 text-accent-foreground md:size-36 md:p-4">
            <span className="font-heading text-sm font-bold leading-tight md:text-base">
              Residential
              <br />+ Commercial
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
