'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { DEFAULT_FAQS, type FAQ as FAQType } from '@/lib/config'
import { cn } from '@/lib/utils'

interface FAQProps {
  customFaqs?: FAQType[]
}

export default function FAQ({ customFaqs = [] }: FAQProps) {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set())

  // Merge custom FAQs with defaults, putting custom ones first
  const allFaqs = [...customFaqs, ...DEFAULT_FAQS]

  const toggleItem = (index: number) => {
    const newOpenItems = new Set(openItems)
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index)
    } else {
      newOpenItems.add(index)
    }
    setOpenItems(newOpenItems)
  }

  const scrollToForm = () => {
    const form = document.getElementById('contact-form')
    if (form) form.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="faq" className="section content-section">
      <div className="container-luxury">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="heading-elegant text-lg text-sage mb-4">faq</p>
            <h2 className="heading-display mb-6">Common Questions</h2>
            <p className="body-text">
              We understand you have questions. Here are answers to the most common ones.
            </p>
          </div>

          <div className="faq-container">
            {allFaqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <button
                  onClick={() => toggleItem(index)}
                  className="faq-button"
                  aria-expanded={openItems.has(index)}
                >
                  <span className="pr-4 text-left">{faq.question}</span>
                  <ChevronDown
                    className={cn(
                      'w-5 h-5 text-sage transition-transform duration-300 flex-shrink-0',
                      openItems.has(index) && 'rotate-180'
                    )}
                  />
                </button>
                <div
                  className={cn(
                    'overflow-hidden transition-all duration-300',
                    openItems.has(index) ? 'max-h-96' : 'max-h-0'
                  )}
                >
                  <div className="faq-content">{faq.answer}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Still have questions CTA */}
          <div className="mt-12 text-center">
            <p className="body-text mb-6">
              Still have questions? We&apos;re here to help.
            </p>
            <button onClick={scrollToForm} className="btn-primary">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
