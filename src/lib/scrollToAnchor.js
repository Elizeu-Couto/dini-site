// Altura aproximada do header fixo (h-20 / h-24), usada como offset
// para que o título da seção não fique escondido atrás da navbar.
const HEADER_OFFSET = 92

export function scrollToAnchor(lenis, href) {
  const id = href.replace('#', '')

  if (id === 'topo') {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.1 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    return
  }

  const target = document.getElementById(id)
  if (!target) return

  if (lenis) {
    lenis.scrollTo(target, { offset: -HEADER_OFFSET, duration: 1.1 })
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
