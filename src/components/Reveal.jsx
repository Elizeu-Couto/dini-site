import { useReveal } from '../hooks/useReveal'

/**
 * Envolve qualquer conteúdo e aplica a animação de revelação ao rolar.
 * `delay` (ms) permite escalonar (stagger) itens de uma mesma grade.
 */
export default function Reveal({ children, delay = 0, as: Tag = 'div', className = '' }) {
  const [ref, isVisible] = useReveal()

  return (
    <Tag
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: isVisible ? `${delay}ms` : '0ms' }}
    >
      {children}
    </Tag>
  )
}
