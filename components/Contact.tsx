'use client'

import { Phone, Clock, Shield } from 'lucide-react'
import { AGENCY_CONFIG, type LandingPageConfig } from '@/lib/config'
import { getTelLink } from '@/lib/utils'
import ContactForm from './ContactForm'

interface ContactProps {
  config: LandingPageConfig
}

export default function Contact({ config }: ContactProps) {
  return (
    <section id="contact-form" className="section content-section bg-linen-dark">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left column - Info */}
          <div>
            <p className="heading-elegant text-lg text-sage mb-4">get in touch</p>
            <h2 className="heading-display mb-6">
              Let&apos;s talk about<br className="hidden md:block" /> your loved one
            </h2>
            <p className="body-text-lg mb-10 max-w-md">
              No pressure, no obligation. Just a friendly conversation about how we can help your family.
            </p>

            {/* Contact details */}
            <div className="space-y-6 mb-10">
              <a
                href={getTelLink(AGENCY_CONFIG.phone)}
                className="flex items-center gap-4 text-ink hover:text-sage transition-colors hoverable"
              >
                <div className="w-12 h-12 rounded-xl bg-sage/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-sage" />
                </div>
                <div>
                  <p className="text-sm text-ink/60">Call us anytime</p>
                  <p className="font-medium text-lg">{AGENCY_CONFIG.phone}</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-sage/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-sage" />
                </div>
                <div>
                  <p className="text-sm text-ink/60">Hours</p>
                  <p className="font-medium">{AGENCY_CONFIG.hours}</p>
                </div>
              </div>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-4">
              <div className="frosted-badge">
                <Shield className="w-4 h-4 text-sage" />
                <span className="text-ink/70">Licensed & Bonded</span>
              </div>
              <div className="frosted-badge">
                <span className="text-ink/70">Free Consultation</span>
              </div>
            </div>
          </div>

          {/* Right column - Form */}
          <div className="glass-card p-8 md:p-10">
            <h3 className="heading-3 mb-2">Request a callback</h3>
            <p className="body-text mb-8">
              Fill out this quick form and we&apos;ll call you back within the hour.
            </p>
            <ContactForm landingPageId={config.id} />
          </div>
        </div>
      </div>
    </section>
  )
}
