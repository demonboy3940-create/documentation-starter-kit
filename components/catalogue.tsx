'use client'

import { useState } from 'react'
import { categories, properties, type Category } from '@/lib/properties'
import { PropertyCard } from '@/components/property-card'

type Filter = Category | 'all'

export function Catalogue() {
  const [filter, setFilter] = useState<Filter>('all')

  const visible = filter === 'all' ? properties : properties.filter((p) => p.category === filter)
  const active = categories.find((c) => c.id === filter)

  const tabs: { id: Filter; label: string }[] = [
    { id: 'all', label: 'All' },
    ...categories.map((c) => ({ id: c.id, label: c.plural })),
  ]

  return (
    <section id="catalogue" className="scroll-mt-16 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              The catalogue
            </p>
            <h2 className="mt-3 text-balance font-heading text-3xl font-extrabold tracking-tight md:text-4xl">
              Currently available
            </h2>
            <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
              {active
                ? active.intro
                : 'Every listing carries a reference number. Quote it when you enquire and we will pull the full file.'}
            </p>
          </div>

          <div role="group" aria-label="Filter by property type" className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className="border border-border bg-card px-4 py-2 text-sm font-semibold transition-colors hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {visible.length} properties
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((property) => (
            <PropertyCard key={property.ref} property={property} />
          ))}
        </div>
      </div>
    </section>
  )
}
