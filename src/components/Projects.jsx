import Reveal from './Reveal'
import projeto01 from '../assets/projeto-01.jpg'
import projeto02 from '../assets/projeto-02.jpg'
import projeto03 from '../assets/projeto-03.jpg'
import projeto04 from '../assets/projeto-04.jpg'

// Pares "antes/depois": cada dupla mostra o mesmo tipo de intervenção
// (organização de quadro e retrofit) antes e depois do serviço da Dini.
const PROJECTS = [
  {
    src: projeto02,
    tag: 'antes',
    alt: 'Quadro elétrico com fiação desorganizada e disjuntores sem identificação, antes da intervenção da Dini Energia & Automação.',
  },
  {
    src: projeto01,
    tag: 'depois',
    alt: 'Mesmo tipo de quadro elétrico após organização da Dini Energia & Automação, com disjuntores identificados por circuito.',
  },
  {
    src: projeto04,
    tag: 'antes',
    alt: 'Quadro elétrico antigo com fusíveis desatualizados e fiação exposta, antes da intervenção da Dini Energia & Automação.',
  },
  {
    src: projeto03,
    tag: 'depois',
    alt: 'Quadro elétrico modernizado pela Dini Energia & Automação, com barramentos organizados e instalação em conformidade técnica.',
  },
]

function TagBadge({ tag }) {
  const isBefore = tag === 'antes'
  return (
    <span
      className={`absolute top-3 left-3 z-10 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide shadow-md
        ${isBefore ? 'bg-navy-900/90 text-white' : 'bg-signal-500 text-white'}`}
    >
      {isBefore ? 'Antes' : 'Depois'}
    </span>
  )
}

export default function Projects() {
  return (
    <section id="projetos" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal as="h2" className="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight text-center">
          Projetos Realizados
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-3 text-center text-ink-400 max-w-xl mx-auto">
            Compare o antes e o depois: painéis e quadros elétricos organizados, identificados e em conformidade técnica.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.src} delay={index * 100}>
              <div className="group relative overflow-hidden rounded-xl shadow-card aspect-[4/3]">
                <TagBadge tag={project.tag} />
                <img
                  src={project.src}
                  alt={project.alt}
                  loading="lazy"
                  className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105
                    ${project.tag === 'antes' ? 'saturate-[0.55] contrast-[0.95]' : ''}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
