'use client'

import { type LandingPageConfig } from '@/lib/config'
import Header from './Header'
import Hero from './Hero'
import TrustBadges from './TrustBadges'
import Testimonials from './Testimonials'
import Services from './Services'
import HowItWorks from './HowItWorks'
import FAQ from './FAQ'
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
        <TrustBadges />
        <Services highlightedServices={config.highlightedServices} />
        <HowItWorks />
        <Testimonials />
        <FAQ customFaqs={config.customFaqs} />
      </main>
      <Footer />
      <MobileBottomBar />
    </>
  )
}
