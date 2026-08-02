import { useEffect, useRef, useState } from 'react'

/**
 * Revela um elemento com fade-in + slide na primeira vez que entra na tela.
 * Usa Intersection Observer (sem recalcular a cada evento de scroll) e
 * desconecta a observação assim que o elemento já foi revelado uma vez.
 */
export function useReveal(options = {}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    // Respeita prefers-reduced-motion: mostra tudo de imediato, sem observar.
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px', ...options }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return [ref, isVisible]
}
