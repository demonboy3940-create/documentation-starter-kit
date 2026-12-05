import Image from 'next/image'
import Link from 'next/link'

const links = [
  { href: '/#catalogue', label: 'Catalogue' },
  { href: '/#about', label: 'About' },
  { href: '/#services', label: 'Services' },
  { href: '/brochure', label: 'Brochure' },
]

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Squarify home">
      <Image
        src="/images/squarify-logo.jpg"
        alt=""
        width={80}
        height={80}
        className="size-10 object-cover"
      />
      <span className="font-heading text-xl font-extrabold tracking-tight">Squarify</span>
    </Link>
  )
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur print:hidden">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm font-medium md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/#contact"
          className="bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Enquire
        </Link>
      </div>
    </header>
  )
}
