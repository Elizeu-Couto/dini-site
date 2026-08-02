import {
  Gauge,
  FileCheck2,
  Thermometer,
  CloudLightning,
  Cable,
  Wrench,
  Hammer,
  PanelsTopLeft,
  RefreshCcw,
  Settings2,
} from 'lucide-react'
import Reveal from './Reveal'

const ENGENHARIA = [
  {
    icon: Gauge,
    title: 'Levantamento de Carga',
    description:
      'Avaliação da capacidade instalada para ampliações, novos equipamentos e adequações elétricas.',
  },
  {
    icon: FileCheck2,
    title: 'Laudos Técnicos',
    description: 'Inspeções, diagnósticos e emissão de laudos conforme normas técnicas vigentes.',
  },
  {
    icon: Thermometer,
    title: 'Termografia',
    description:
      'Inspeção com câmera termográfica para identificação precoce de aquecimentos e falhas em instalações elétricas.',
  },
  {
    icon: CloudLightning,
    title: 'SPDA',
    description:
      'Inspeção, laudos e adequações do Sistema de Proteção contra Descargas Atmosféricas conforme NBR 5419.',
  },
  {
    icon: Cable,
    title: 'Instalações Elétricas',
    description: 'Execução de instalações elétricas para empresas, condomínios e indústrias.',
  },
  {
    icon: Wrench,
    title: 'Manutenção Preventiva',
    description: 'Inspeções programadas para reduzir falhas e aumentar a confiabilidade das instalações.',
  },
  {
    icon: Hammer,
    title: 'Manutenção Corretiva',
    description: 'Diagnóstico e correção de falhas elétricas com agilidade e segurança.',
  },
]

const AUTOMACAO = [
  {
    icon: PanelsTopLeft,
    title: 'Montagem de Painéis Elétricos',
    description: 'Montagem de painéis de comando, distribuição e automação conforme projeto.',
  },
  {
    icon: RefreshCcw,
    title: 'Retrofit de Painéis Elétricos',
    description:
      'Modernização de painéis antigos com substituição de componentes, reorganização e melhoria da confiabilidade operacional.',
  },
  {
    icon: Settings2,
    title: 'Adequações Elétricas',
    description: 'Atualização de instalações para atendimento às normas técnicas e novas demandas de carga.',
  },
]

function ServiceCard({ item, delay }) {
  const Icon = item.icon
  return (
    <Reveal delay={delay}>
      <div className="tech-card h-full rounded-xl border border-ink-200 bg-white p-6 shadow-card hover:shadow-card-hover transition-shadow duration-300">
        <div className="w-11 h-11 rounded-lg bg-navy-900/5 flex items-center justify-center mb-4">
          <Icon className="w-5 h-5 text-navy-800" strokeWidth={2} />
        </div>
        <h4 className="tech-card-title font-bold text-navy-900 leading-snug">{item.title}</h4>
        <p className="mt-2 text-sm text-ink-400 leading-relaxed">{item.description}</p>
        <span className="tech-card-extra mt-3 inline-flex text-xs font-semibold text-signal-500">
          Saiba mais →
        </span>
      </div>
    </Reveal>
  )
}

export default function Services() {
  return (
    <section id="servicos" className="py-20 sm:py-28 bg-ink-50">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal as="h2" className="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight text-center">
          Serviços
        </Reveal>

        <div className="mt-14">
          <Reveal as="h3" className="text-lg font-bold text-signal-500 uppercase tracking-wide">
            Engenharia Elétrica
          </Reveal>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ENGENHARIA.map((item, index) => (
              <ServiceCard key={item.title} item={item} delay={(index % 3) * 90} />
            ))}
          </div>
        </div>

        <div className="mt-16">
          <Reveal as="h3" className="text-lg font-bold text-signal-500 uppercase tracking-wide">
            Automação e Painéis
          </Reveal>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {AUTOMACAO.map((item, index) => (
              <ServiceCard key={item.title} item={item} delay={(index % 3) * 90} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
