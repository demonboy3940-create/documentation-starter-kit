import Link from 'next/link'

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Squarify home">
      <span
        aria-hidden="true"
        className={`flex size-7 items-end justify-end p-1 ${inverted ? 'bg-primary-foreground' : 'bg-primary'}`}
      >
        <span className="size-2.5 bg-accent" />
      </span>
      <span
        className={`font-heading text-xl font-extrabold tracking-tight ${
          inverted ? 'text-primary-foreground' : 'text-foreground'
        }`}
      >
        Squarify
      </span>
    </Link>
  )
}
