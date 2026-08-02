import { WHATSAPP_LINK } from '../constants'

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Dini Engenharia & Automação pelo WhatsApp"
      className="fixed z-50 flex items-center justify-center rounded-full shadow-lg
                 bottom-5 right-5 w-14 h-14 sm:bottom-6 sm:right-6 sm:w-16 sm:h-16
                 bg-[#25D366] hover:bg-[#1ebe5a] active:scale-95 transition-transform duration-200"
    >
      <svg viewBox="0 0 32 32" className="w-7 h-7 sm:w-8 sm:h-8" fill="white" aria-hidden="true">
        <path d="M16.01 3C9.38 3 4 8.38 4 15.01c0 2.2.59 4.28 1.7 6.13L3 29l8.06-2.65a11.9 11.9 0 0 0 4.95 1.06h.01C22.63 27.41 28 22.03 28 15.4 28 8.77 22.63 3 16.01 3Zm0 21.8h-.01a9.8 9.8 0 0 1-4.99-1.37l-.36-.21-4.78 1.57 1.57-4.66-.23-.38a9.77 9.77 0 0 1-1.5-5.23c0-5.42 4.41-9.83 9.85-9.83 2.63 0 5.1 1.03 6.96 2.89a9.75 9.75 0 0 1 2.88 6.94c0 5.42-4.41 9.88-9.39 9.88Zm5.4-7.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.66.15-.2.3-.76.96-.93 1.16-.17.2-.34.22-.63.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.66-1.58-.9-2.17-.24-.57-.48-.49-.66-.5h-.56c-.2 0-.52.07-.79.37-.27.3-1.03 1-1.03 2.45s1.06 2.85 1.2 3.05c.15.2 2.09 3.19 5.07 4.47.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.75-.71 2-1.4.24-.68.24-1.27.17-1.4-.07-.12-.27-.2-.56-.35Z" />
      </svg>
      <span className="sr-only">Fale conosco no WhatsApp</span>
    </a>
  )
}
