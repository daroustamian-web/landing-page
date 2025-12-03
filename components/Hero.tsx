'use client'

import Image from 'next/image'
import { Phone } from 'lucide-react'
import ContactForm from './ContactForm'
import { AGENCY_CONFIG, type LandingPageConfig, type CareType } from '@/lib/config'
import { getTelLink } from '@/lib/utils'

interface HeroProps {
  config: LandingPageConfig
}

export default function Hero({ config }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-[90vh] lg:min-h-screen pt-20 lg:pt-24">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={config.hero.image}
          alt={config.hero.imageAlt}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        {/* Overlay gradient for text readability */}
        <div className="hero-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-page py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left: Hero Text */}
          <div className="max-w-xl">
            <p className="section-label">Trusted In-Home Senior Care</p>
            <h1 className="heading-1 mb-6">{config.hero.headline}</h1>
            <p className="body-text-large text-gray-700 mb-8">
              {config.hero.subheadline}
            </p>

            {/* CTA and Phone - Desktop visible, Mobile shows below form */}
            <div className="hidden lg:flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
              <a
                href={getTelLink(AGENCY_CONFIG.phone)}
                className="btn-secondary flex items-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Call {AGENCY_CONFIG.phone}
              </a>
            </div>

            {/* Trust indicators */}
            <div className="hidden lg:flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                Licensed & Insured
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                Background-Checked Caregivers
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                Local & Family-Owned
              </span>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div id="contact" className="lg:max-w-md">
            <div className="form-card">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  Get Your Free Care Consultation
                </h2>
                <p className="text-gray-600">
                  Tell us about your needs and we&apos;ll call you within {AGENCY_CONFIG.responseTime}.
                </p>
              </div>
              <ContactForm
                defaultCareType={config.defaultCareType as CareType}
                landingPageId={config.id}
              />
            </div>
          </div>
        </div>

        {/* Mobile: CTA below form */}
        <div className="lg:hidden mt-8 flex flex-col items-center gap-4">
          <a
            href={getTelLink(AGENCY_CONFIG.phone)}
            className="btn-secondary flex items-center gap-2"
          >
            <Phone className="w-5 h-5" />
            Call {AGENCY_CONFIG.phone}
          </a>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-gray-600">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Licensed & Insured
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Background-Checked
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
