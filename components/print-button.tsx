'use client'

import { Printer } from 'lucide-react'

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90 print:hidden"
    >
      <Printer className="size-4" aria-hidden="true" />
      Print or save as PDF
    </button>
  )
}
