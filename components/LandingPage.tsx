'use client'

import { type LandingPageConfig } from '@/lib/config'
import Header from './Header'
import Hero from './Hero'
import Services from './Services'
import HowItWorks from './HowItWorks'
import Testimonials from './Testimonials'
import FAQ from './FAQ'
import Contact from './Contact'
import Footer from './Footer'
import MobileBottomBar from './MobileBottomBar'

interface LandingPageProps {
  config: LandingPageConfig
}

export default function LandingPage({ config }: LandingPageProps) {
  return (
    <>
      <Header />
      <main>
        <Hero config={config} />
        <Services highlightedServices={config.highlightedServices} />
        <HowItWorks />
        <Testimonials />
        <FAQ customFaqs={config.customFaqs} />
        <Contact config={config} />
      </main>
      <Footer />
      <MobileBottomBar />
    </>
  )
}
