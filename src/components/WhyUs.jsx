import { BadgeCheck, ShieldCheck, SearchCheck, Building2 } from 'lucide-react'
import Reveal from './Reveal'

const ITEMS = [
  {
    icon: BadgeCheck,
    title: 'Responsável técnico qualificado',
    description: 'Projetos e laudos assinados por profissional habilitado, com respaldo técnico e legal.',
  },
  {
    icon: ShieldCheck,
    title: 'Soluções conforme normas técnicas',
    description: 'Execução e adequações alinhadas às normas vigentes de segurança elétrica.',
  },
  {
    icon: SearchCheck,
    title: 'Diagnóstico preciso',
    description: 'Inspeções detalhadas para identificar a causa real de cada falha ou risco.',
  },
  {
    icon: Building2,
    title: 'Atendimento para condomínios, empresas e indústrias',
    description: 'Escala e experiência para diferentes portes e complexidades de instalação.',
  },
]

export default function WhyUs() {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal as="h2" className="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight text-center">
          Por que nos escolher
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ITEMS.map((item, index) => {
            const Icon = item.icon
            return (
              <Reveal key={item.title} delay={index * 90}>
                <div className="h-full rounded-xl border border-ink-200 p-6 shadow-card">
                  <div className="w-12 h-12 rounded-lg bg-navy-900 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-signal-400" strokeWidth={2} />
                  </div>
                  <h3 className="font-bold text-navy-900 leading-snug">{item.title}</h3>
                  <p className="mt-2 text-sm text-ink-400 leading-relaxed">{item.description}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
