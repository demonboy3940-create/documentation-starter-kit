import { MessageCircle } from 'lucide-react'

// Replace with the real business number: country code + number, digits only.
const WHATSAPP_NUMBER = '919830000000'
const WHATSAPP_MESSAGE = 'Hello Squarify, I would like to know more about your properties.'

export function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Squarify on WhatsApp"
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2 bg-[#25D366] px-4 py-3 text-sm font-semibold text-[#0b2e17] shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground print:hidden sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  )
}
