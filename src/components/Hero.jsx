import { useEffect, useRef } from 'react'
import { Zap, ArrowRight } from 'lucide-react'
import projeto01 from '../assets/projeto-01.jpg'
import { WHATSAPP_LINK } from '../constants'
import { useLenis } from '../lib/LenisProvider'
import { scrollToAnchor } from '../lib/scrollToAnchor'

const TAGS = [
  'Laudos técnicos',
  'SPDA',
  'Termografia',
  'Montagem e retrofit de painéis elétricos',
  'Manutenção preventiva e corretiva',
]

export default function Hero() {
  const sectionRef = useRef(null)
  const backRef = useRef(null)
  const midRef = useRef(null)
  const frontRef = useRef(null)
  const badgeRef = useRef(null)
  const lenis = useLenis()

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    const isSmallScreen = window.innerWidth < 768

    if (prefersReduced) return

    let ticking = false
    let mouseX = 0
    let mouseY = 0
    let scrollOffset = 0

    const applyTransforms = () => {
      ticking = false
      const back = backRef.current
      const mid = midRef.current
      const front = frontRef.current
      const badge = badgeRef.current
      if (!back || !mid || !front) return

      // Parallax de scroll — desativado em telas pequenas para performance
      const scrollBack = isSmallScreen ? 0 : scrollOffset * 0.15
      const scrollMid = isSmallScreen ? 0 : scrollOffset * 0.3
      const scrollFront = isSmallScreen ? 0 : scrollOffset * 0.55

      back.style.transform = `translate3d(${mouseX * 0.15}px, ${scrollBack + mouseY * 0.15}px, 0)`
      mid.style.transform = `translate3d(${mouseX * 0.35}px, ${scrollMid + mouseY * 0.35}px, 0)`
      front.style.transform = `translate3d(${mouseX * 0.6}px, ${scrollFront + mouseY * 0.6}px, 0)`
      if (badge) {
        badge.style.transform = `translate3d(${-mouseX * 0.5}px, ${-scrollBack * 0.6 - mouseY * 0.5}px, 0)`
      }
    }

    const requestTick = () => {
      if (!ticking) {
        window.requestAnimationFrame(applyTransforms)
        ticking = true
      }
    }

    const onScroll = () => {
      const section = sectionRef.current
      if (!section) return
      const rect = section.getBoundingClientRect()
      // só calcula enquanto o hero está próximo da viewport
      if (rect.bottom < 0 || rect.top > window.innerHeight) return
      scrollOffset = -rect.top
      requestTick()
    }

    const onMouseMove = (e) => {
      if (isTouch) return
      const section = sectionRef.current
      if (!section) return
      const rect = section.getBoundingClientRect()
      const relX = (e.clientX - rect.left) / rect.width - 0.5
      const relY = (e.clientY - rect.top) / rect.height - 0.5
      // desloca no máximo ~35px
      mouseX = relX * 35
      mouseY = relY * 35
      requestTick()
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    if (!isTouch) window.addEventListener('mousemove', onMouseMove, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return (
    <section
      id="topo"
      ref={sectionRef}
      className="relative overflow-hidden bg-navy-950 pt-32 pb-20 sm:pt-40 sm:pb-28 lg:pt-44 lg:pb-32"
    >
      {/* Camada de fundo — gradiente escuro (mais lenta) */}
      <div
        ref={backRef}
        className="parallax-layer absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(27,79,121,0.55), transparent 55%), radial-gradient(circle at 85% 75%, rgba(242,129,29,0.12), transparent 45%), #071A2B',
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Conteúdo textual */}
          <div className="relative z-10 max-w-xl">
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.15] text-white tracking-tight">
              Engenharia elétrica para condomínios, empresas e indústrias
            </h1>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Principais serviços">
              {TAGS.map((tag) => (
                <li
                  key={tag}
                  className="text-xs sm:text-sm font-medium text-signal-400 bg-white/5 border border-white/10 rounded-full px-3.5 py-1.5"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col sm:flex-row gap-3.5">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-signal-500 hover:bg-signal-600 text-white font-semibold px-6 py-3.5 transition-colors shadow-card"
              >
                Solicitar análise técnica
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#servicos"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToAnchor(lenis, '#servicos')
                }}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 text-white font-semibold px-6 py-3.5 hover:bg-white/10 transition-colors"
              >
                Ver serviços
              </a>
            </div>
          </div>

          {/* Camadas visuais de apoio / parallax */}
          <div className="relative h-72 sm:h-96 lg:h-[26rem]" aria-hidden="true">
            {/* Camada do meio — foto real do quadro elétrico */}
            <div
              ref={midRef}
              className="parallax-layer absolute inset-0 rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src={projeto01}
                alt=""
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-navy-950/80 via-navy-900/25 to-transparent" />
            </div>

            {/* Camada da frente — elemento gráfico de circuito */}
            <div
              ref={frontRef}
              className="parallax-layer absolute -bottom-6 -left-6 sm:-bottom-8 sm:-left-8 w-40 sm:w-52"
            >
              <svg viewBox="0 0 200 140" className="w-full h-auto drop-shadow-xl">
                <rect x="4" y="4" width="192" height="132" rx="14" fill="#0C2A45" stroke="#F2811D" strokeWidth="2" />
                <path
                  className="circuit-trace"
                  d="M20 100 H70 V60 H120 V40 H180"
                  fill="none"
                  stroke="#F2811D"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="20" cy="100" r="4" fill="#F2811D" />
                <circle cx="180" cy="40" r="4" fill="#F2811D" />
                <text x="20" y="30" fill="#EDF1F5" fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">
                  Painel executado
                </text>
                <text x="20" y="122" fill="#F2811D" fontSize="11" fontFamily="Inter, sans-serif">
                  Dini Engenharia
                </text>
              </svg>
            </div>

            {/* Elemento central de destaque — se move na direção oposta */}
            <div
              ref={badgeRef}
              className="parallax-layer absolute -top-5 -right-3 sm:-right-6 flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-signal-500 shadow-xl"
            >
              <Zap className="w-8 h-8 sm:w-9 sm:h-9 text-white" strokeWidth={2.4} fill="white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
