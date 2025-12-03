'use client'

import { HOW_IT_WORKS_STEPS } from '@/lib/config'

export default function HowItWorks() {
  const scrollToForm = () => {
    const form = document.getElementById('contact-form')
    if (form) form.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="how-it-works" className="section content-section">
      <div className="container-luxury">
        <div className="text-center mb-16">
          <p className="heading-elegant text-lg text-sage mb-4">how it works</p>
          <h2 className="heading-display mb-6">
            Getting started is simple
          </h2>
          <p className="body-text max-w-2xl mx-auto">
            We make finding the right care for your loved one straightforward and stress-free.
          </p>
        </div>

        {/* Timeline */}
        <div className="timeline max-w-3xl mx-auto">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div key={step.step} className="timeline-step">
              {/* Number badge */}
              <div className="timeline-number">{step.step}</div>

              {/* Content */}
              <div>
                <h3 className="heading-3 mb-3">{step.title}</h3>
                <p className="body-text">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="body-text mb-6">
            Ready to take the first step?
          </p>
          <button onClick={scrollToForm} className="btn-primary">
            Request a Call
          </button>
        </div>
      </div>
    </section>
  )
}
