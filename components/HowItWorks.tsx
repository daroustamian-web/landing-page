'use client'

import { HOW_IT_WORKS_STEPS } from '@/lib/config'
import { scrollToElement } from '@/lib/utils'

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section bg-white">
      <div className="container-page">
        <div className="text-center mb-12">
          <p className="section-label">How It Works</p>
          <h2 className="heading-2 mb-4">Getting Started Is Simple</h2>
          <p className="body-text max-w-2xl mx-auto">
            We make finding the right care for your loved one straightforward and stress-free.
          </p>
        </div>

        {/* Steps - Horizontal on desktop, stacked on mobile */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <div key={step.step} className="relative">
              {/* Connector line (hidden on mobile and last item) */}
              {index < HOW_IT_WORKS_STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-[calc(50%+24px)] right-0 h-0.5 bg-primary-200" />
              )}

              <div className="flex flex-col items-center text-center">
                <div className="step-number mb-4 relative z-10">{step.step}</div>
                <h3 className="heading-3 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA below steps */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Ready to take the first step?
          </p>
          <button
            onClick={() => scrollToElement('contact')}
            className="btn-primary-lg"
          >
            Get Your Free Consultation
          </button>
        </div>
      </div>
    </section>
  )
}
