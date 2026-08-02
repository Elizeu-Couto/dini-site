import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import { WHATSAPP_LINK } from '../constants'

export default function FinalCTA() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isSmallScreen = window.innerWidth < 768
    if (prefersReduced || isSmallScreen) return

    let ticking = false

    const update = () => {
      ticking = false
      const section = sectionRef.current
      const bg = bgRef.current
      if (!section || !bg) return
      const rect = section.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > window.innerHeight) return
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height)
      const offset = (progress - 0.5) * 60 // desloca até ~30px em cada direção
      bg.style.transform = `translate3d(0, ${offset}px, 0)`
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update)
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="contato" ref={sectionRef} className="relative overflow-hidden bg-navy-950 py-20 sm:py-28">
      <div
        ref={bgRef}
        className="parallax-layer absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(circle at 15% 30%, rgba(27,79,121,0.6), transparent 50%), radial-gradient(circle at 85% 70%, rgba(242,129,29,0.16), transparent 45%), #071A2B',
        }}
        aria-hidden="true"
      />

      <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <Reveal as="h2" className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          Precisa de uma solução em engenharia elétrica?
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed">
            Fale com nossa equipe e agende uma análise técnica para seu condomínio, empresa ou indústria.
          </p>
        </Reveal>
        <Reveal delay={180}>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-signal-500 hover:bg-signal-600 text-white font-semibold px-7 py-3.5 transition-colors shadow-card"
          >
            Solicitar análise técnica
            <ArrowRight className="w-4 h-4" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
