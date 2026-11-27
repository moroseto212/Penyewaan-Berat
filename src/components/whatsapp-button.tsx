import { SITE } from '@/lib/site'

export function WhatsAppButton() {
  if (!SITE.whatsapp) return null

  return (
    <a
      href={SITE.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi kami via WhatsApp"
      className="fixed bottom-6 right-6 hidden h-16 w-16 items-center justify-center rounded-full bg-green-500 shadow-lg transition-colors hover:bg-green-600 lg:flex lg:animate-bounce"
    >
      <i className="fab fa-whatsapp text-white text-3xl" />
    </a>
  )
}
