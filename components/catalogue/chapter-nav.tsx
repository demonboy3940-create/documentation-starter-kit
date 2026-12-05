import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { categories } from '@/lib/catalogue'

export function ChapterNav({ index }: { index: number }) {
  const previous = categories[(index - 1 + categories.length) % categories.length]
  const next = categories[(index + 1) % categories.length]

  return (
    <nav aria-label="Catalogue chapters" className="border-t">
      <div className="mx-auto grid max-w-6xl grid-cols-2 px-4 md:px-6">
        <Link href={`/catalogue/${previous.slug}`} className="group flex flex-col gap-1 border-r py-8 pr-4">
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Previous chapter
          </span>
          <span className="font-heading text-2xl font-extrabold tracking-tight group-hover:text-primary">
            {previous.name}
          </span>
        </Link>
        <Link href={`/catalogue/${next.slug}`} className="group flex flex-col items-end gap-1 py-8 pl-4 text-right">
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Next chapter
            <ArrowRight className="size-4" aria-hidden="true" />
          </span>
          <span className="font-heading text-2xl font-extrabold tracking-tight group-hover:text-primary">
            {next.name}
          </span>
        </Link>
      </div>
    </nav>
  )
}
