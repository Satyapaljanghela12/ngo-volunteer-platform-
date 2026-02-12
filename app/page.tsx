import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import SafetyTrust from './components/SafetyTrust'
import ImpactCounter from './components/ImpactCounter'
import WhoCanJoin from './components/WhoCanJoin'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <SafetyTrust />
      <ImpactCounter />
      <WhoCanJoin />
      <Testimonials />
      <Footer />
    </main>
  )
}