import Header from './components/Header'
import Hero from './components/Hero'
import WhyUs from './components/WhyUs'
import Services from './components/Services'
import Projects from './components/Projects'
import Testimonials from './components/Testimonials'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import { LenisProvider } from './lib/LenisProvider'

export default function App() {
  return (
    <LenisProvider>
      <div className="min-h-screen">
        <Header />
        <main>
          <Hero />
          <WhyUs />
          <Services />
          <Projects />
          <Testimonials />
          <FinalCTA />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </LenisProvider>
  )
}
