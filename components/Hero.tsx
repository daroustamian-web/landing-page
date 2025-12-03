'use client'

import { AGENCY_CONFIG, type LandingPageConfig } from '@/lib/config'
import { getTelLink } from '@/lib/utils'
import Portal from './Portal'
import OrbitBadges from './OrbitBadges'

interface HeroProps {
  config: LandingPageConfig
}

export default function Hero({ config }: HeroProps) {
  const scrollToForm = () => {
    const form = document.getElementById('contact-form')
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Layer 1: Massive Background Text */}
      <div className="absolute inset-0 flex flex-col justify-center pointer-events-none select-none overflow-hidden">
        <div className="container-luxury">
          <h1 className="hero-text-massive uppercase">Care</h1>
          <div className="hero-text-translucent uppercase">{AGENCY_CONFIG.name.split(' ')[0]}</div>
        </div>
      </div>

      {/* Layer 2: Portal with Orbit Badges - hidden on mobile, visible on lg+ */}
      <div className="hidden lg:block absolute right-[5%] top-1/2 -translate-y-1/2 z-10">
        <div className="relative">
          <Portal imageSrc={config.hero.image} imageAlt={config.hero.imageAlt} />
          <OrbitBadges />
        </div>
      </div>

      {/* Mobile Portal - centered, behind text */}
      <div className="lg:hidden absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 opacity-30">
        <div className="portal" style={{ width: '70vw', height: '70vw', maxWidth: '400px', maxHeight: '400px' }}>
          <div className="portal-inner">
            <img
              src={config.hero.image}
              alt={config.hero.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Layer 3: UI Content */}
      <div className="relative z-20 container-luxury pt-32 pb-20">
        <div className="max-w-xl">
          {/* Elegant subheading */}
          <p className="heading-elegant text-lg md:text-xl text-sage mb-6">
            here&apos;s how we help...
          </p>

          {/* Main headline */}
          <h2 className="heading-display text-balance mb-6">
            {config.hero.headline}
          </h2>

          {/* Description */}
          <p className="body-text-lg mb-10 max-w-md">
            {config.hero.subheadline}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-start gap-4 mb-8">
            <button onClick={scrollToForm} className="btn-primary">
              Request a Call
            </button>
            <a
              href={getTelLink(AGENCY_CONFIG.phone)}
              className="phone-link"
            >
              {AGENCY_CONFIG.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Mobile: Static trust badges strip */}
      <div className="absolute bottom-8 left-0 right-0 lg:hidden z-20">
        <div className="container-luxury">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide -mx-6 px-6">
            <div className="frosted-badge whitespace-nowrap">
              <span className="text-sage font-bold">15+</span>
              <span className="text-ink/70">Years</span>
            </div>
            <div className="frosted-badge whitespace-nowrap">
              <span className="text-sage font-bold">4.9</span>
              <span className="text-ink/70">★ Rating</span>
            </div>
            <div className="frosted-badge whitespace-nowrap">
              <span className="text-sage font-bold">500+</span>
              <span className="text-ink/70">Families</span>
            </div>
            <div className="frosted-badge whitespace-nowrap">
              <span className="text-ink/70">Licensed & Bonded</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
