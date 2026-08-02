import { Star } from 'lucide-react'
import Reveal from './Reveal'

const TESTIMONIALS = [
  { name: 'Lucas Scurtio', comment: null },
  { name: 'JULIA MONTEIRO', comment: 'Serviço de alta qualidade, rápido e preço justo.' },
  { name: 'Leonardo Barea de Araujo', comment: null },
  { name: 'Felix Gonçalves Santana', comment: null },
  { name: 'Gustavo Callegari', comment: 'Ótimo serviço!' },
  { name: 'David Gomes', comment: 'Excelente atendimento e serviço excepcional' },
  { name: 'Rosam Jundiai Fucarino', comment: null },
  { name: 'Isabella Lopes', comment: 'Ótimo Serviço, pontual com horário e deixou tudo funcionando.' },
]

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 de 5 estrelas">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="w-4 h-4 text-signal-500" fill="currentColor" strokeWidth={0} />
      ))}
    </div>
  )
}

function TestimonialCard({ name, comment, delay }) {
  return (
    <Reveal delay={delay} className="h-full">
      <div className="tech-card h-full min-w-[260px] sm:min-w-0 rounded-xl border border-ink-200 bg-white p-6 shadow-card hover:shadow-card-hover transition-shadow duration-300 flex flex-col">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 shrink-0 rounded-full bg-navy-900 text-white flex items-center justify-center font-bold text-sm">
            {initials(name)}
          </div>
          <div>
            <p className="tech-card-title font-bold text-navy-900 text-sm leading-tight">{name}</p>
            <Stars />
          </div>
        </div>

        {comment && (
          <p className="mt-4 text-sm text-ink-400 leading-relaxed flex-1">&ldquo;{comment}&rdquo;</p>
        )}

        <span className="tech-card-extra mt-4 inline-flex text-xs font-medium text-ink-400">
          Avaliação verificada no Google
        </span>
      </div>
    </Reveal>
  )
}

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 sm:py-28 bg-ink-50">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal as="h2" className="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight text-center">
          Depoimentos
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-3 text-center text-ink-400">
            Avaliações reais de clientes atendidos pela Dini Engenharia & Automação.
          </p>
        </Reveal>

        {/* Mobile: carrossel horizontal com scroll-snap. Desktop: grid. */}
        <div
          className="mt-12 flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-4 sm:pb-0 -mx-5 px-5 sm:mx-0 sm:px-0"
        >
          {TESTIMONIALS.map((t, index) => (
            <div key={t.name} className="snap-start shrink-0 w-[75%] sm:w-auto">
              <TestimonialCard name={t.name} comment={t.comment} delay={(index % 4) * 80} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
