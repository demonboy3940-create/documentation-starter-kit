import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, FileText } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-primary">
      <Image
        src="/images/hero.png"
        alt="Modern apartment building at golden hour"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-foreground/85 via-foreground/55 to-foreground/10" />

      <div className="mx-auto flex min-h-[34rem] max-w-6xl flex-col justify-end px-4 pb-14 pt-24 sm:px-6 md:min-h-[40rem] md:pb-20">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">
          Property consultants in Kolkata
        </p>
        <h1 className="max-w-2xl text-balance font-heading text-4xl font-extrabold leading-tight tracking-tight text-primary-foreground sm:text-5xl md:text-6xl">
          Flats, shops, houses and land. All in one catalogue.
        </h1>
        <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/85">
          Squarify is your Kolkata consultant for all your residential and commercial needs. Browse
          what is available, or take the full brochure with you.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/#catalogue"
            className="inline-flex items-center gap-2 bg-accent px-5 py-3 font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          >
            Browse the catalogue
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/brochure"
            className="inline-flex items-center gap-2 border border-primary-foreground/60 px-5 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            <FileText className="size-4" aria-hidden="true" />
            View the brochure
          </Link>
        </div>
      </div>
    </section>
  )
}
