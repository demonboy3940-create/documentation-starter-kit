import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { categories } from '@/lib/catalogue'

export function CatalogueGrid() {
  return (
    <section id="catalogue" className="scroll-mt-24 border-b">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:px-6 md:py-24">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">The Catalogue</p>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-balance md:text-4xl">
              Four chapters. Every kind of property.
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-muted-foreground text-pretty">
            Open a chapter to see curated listings, sizes and highlights — then enquire directly with a Squarify
            consultant.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {categories.map((category, index) => (
            <li key={category.slug}>
              <Link
                href={`/catalogue/${category.slug}`}
                className="group relative flex aspect-square flex-col justify-between overflow-hidden bg-foreground p-6 text-background"
              >
                <Image
                  src={category.cover || '/placeholder.svg'}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover opacity-70 transition-transform duration-500 group-hover:scale-105"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-foreground/90 via-foreground/20 to-transparent" />
                <div className="relative flex items-start justify-between">
                  <span className="bg-background px-2 py-1 text-xs font-semibold uppercase tracking-widest text-foreground">
                    {`Chapter ${index + 1} / ${categories.length}`}
                  </span>
                  <span className="flex size-10 items-center justify-center bg-accent text-accent-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </span>
                </div>
                <div className="relative flex flex-col gap-2">
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">{category.segment}</p>
                  <h3 className="font-heading text-4xl font-extrabold tracking-tight md:text-5xl">
                    {category.name}
                  </h3>
                  <p className="max-w-xs leading-relaxed text-background/85">{category.tagline}</p>
                  <p className="text-sm text-background/70">{`${category.properties.length} featured listings`}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
