import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { categories, getCategory } from '@/lib/catalogue'
import { PropertyCard } from '@/components/catalogue/property-card'
import { ChapterNav } from '@/components/catalogue/chapter-nav'
import { ContactSection } from '@/components/contact-section'

type PageProps = { params: Promise<{ category: string }> }

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: slug } = await params
  const category = getCategory(slug)
  if (!category) return {}
  return {
    title: `${category.name} Catalogue`,
    description: `${category.tagline} ${category.description}`,
  }
}

export default async function CategoryPage({ params }: PageProps) {
  const { category: slug } = await params
  const category = getCategory(slug)
  if (!category) notFound()

  const index = categories.findIndex((item) => item.slug === category.slug)

  return (
    <>
      <section className="border-b">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 md:px-6 md:py-20">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#catalogue" className="hover:text-foreground">
                  Catalogue
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">
                {category.name}
              </li>
            </ol>
          </nav>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-4">
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-primary">
                <span aria-hidden="true" className="size-2.5 bg-accent" />
                {`Chapter ${index + 1} of ${categories.length} · ${category.segment}`}
              </p>
              <h1 className="font-heading text-5xl font-extrabold tracking-tight md:text-7xl">
                {category.name}
              </h1>
              <p className="font-heading text-xl font-semibold text-balance md:text-2xl">
                {category.tagline}
              </p>
            </div>
            <p className="max-w-md leading-relaxed text-muted-foreground text-pretty">{category.description}</p>
          </div>
        </div>
      </section>

      <section aria-label={`${category.name} listings`} className="border-b">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 md:px-6 md:py-16">
          {category.properties.map((property, propertyIndex) => (
            <PropertyCard key={property.id} property={property} reverse={propertyIndex % 2 === 1} />
          ))}
        </div>
      </section>

      <ContactSection subject={`${category.name} catalogue`} />
      <ChapterNav index={index} />
    </>
  )
}
