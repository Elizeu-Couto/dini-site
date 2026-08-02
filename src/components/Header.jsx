import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import logoDini from '../assets/logo-dini.png'
import { WHATSAPP_LINK } from '../constants'
import { useLenis } from '../lib/LenisProvider'
import { scrollToAnchor } from '../lib/scrollToAnchor'

const NAV_LINKS = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#depoimentos', label: 'Depoimentos' },
  { href: '#contato', label: 'Contato' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const lenis = useLenis()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function handleNavClick(e, href) {
    e.preventDefault()
    setMenuOpen(false)
    scrollToAnchor(lenis, href)
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-shadow duration-300 bg-white/95 backdrop-blur
        ${scrolled ? 'shadow-[0_2px_16px_rgba(12,42,69,0.12)]' : 'shadow-none'}`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 sm:h-24 flex items-center justify-between">
        <a
          href="#topo"
          onClick={(e) => handleNavClick(e, '#topo')}
          className="flex items-center gap-2 shrink-0"
          aria-label="Dini Engenharia & Automação — início"
        >
          <img
            src={logoDini}
            alt="Dini Energia & Automação"
            className="h-14 sm:h-16 lg:h-[4.5rem] w-auto"
          />
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm font-medium text-navy-900 hover:text-signal-500 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg bg-signal-500 hover:bg-signal-600 text-white text-sm font-semibold px-5 py-2.5 transition-colors shadow-card"
          >
            Fale no WhatsApp
          </a>
        </div>

        <button
          type="button"
          className="md:hidden p-2 -mr-2 text-navy-900"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menu mobile */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out bg-white border-t border-ink-200
          ${menuOpen ? 'max-h-96' : 'max-h-0'}`}
      >
        <nav className="flex flex-col px-5 py-4 gap-1" aria-label="Navegação mobile">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="py-3 text-base font-medium text-navy-900 border-b border-ink-100 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center justify-center rounded-lg bg-signal-500 text-white text-sm font-semibold px-5 py-3"
          >
            Fale no WhatsApp
          </a>
        </nav>
      </div>
    </header>
  )
}
