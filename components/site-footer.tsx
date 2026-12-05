import Link from 'next/link'
import { Logo } from '@/components/site-header'

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-10 print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <Logo />
        <nav aria-label="Footer" className="flex flex-wrap gap-6 text-sm text-muted-foreground">
          <Link href="/#catalogue" className="hover:text-foreground">
            Catalogue
          </Link>
          <Link href="/#about" className="hover:text-foreground">
            About
          </Link>
          <Link href="/brochure" className="hover:text-foreground">
            Brochure
          </Link>
          <Link href="/#contact" className="hover:text-foreground">
            Contact
          </Link>
        </nav>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Squarify, Kolkata. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
