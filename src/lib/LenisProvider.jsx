import { createContext, useContext, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'

const LenisContext = createContext(null)

/**
 * Inicializa o Lenis (scroll suave) para toda a aplicação e o disponibiliza
 * via contexto, para que os links âncora (Header, Footer, Hero) possam
 * chamar lenis.scrollTo() com o offset correto do header fixo.
 *
 * Respeita prefers-reduced-motion: quando ativado, o Lenis nem é
 * instanciado e a página usa o scroll nativo (com scroll-behavior: smooth
 * do CSS como fallback).
 */
export function LenisProvider({ children }) {
  const rafId = useRef(null)
  const [lenis, setLenis] = useState(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return undefined

    const instance = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.15,
    })

    setLenis(instance)

    function raf(time) {
      instance.raf(time)
      rafId.current = requestAnimationFrame(raf)
    }
    rafId.current = requestAnimationFrame(raf)

    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current)
      instance.destroy()
      setLenis(null)
    }
  }, [])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}

export function useLenis() {
  return useContext(LenisContext)
}
