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

  return (
    <section id="faq" className="section bg-section-alt">
      <div className="container-page">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label">FAQ</p>
            <h2 className="heading-2 mb-4">Common Questions</h2>
            <p className="body-text">
              We understand you have questions. Here are answers to the most common ones.
            </p>
          </div>

          <div className="bg-white rounded-card shadow-soft overflow-hidden">
            {allFaqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <button
                  onClick={() => toggleItem(index)}
                  className="faq-button px-6"
                  aria-expanded={openItems.has(index)}
                >
                  <span className="pr-4">{faq.question}</span>
                  <ChevronDown
                    className={cn(
                      'w-5 h-5 text-gray-400 transition-transform duration-200 flex-shrink-0',
                      openItems.has(index) && 'rotate-180'
                    )}
                  />
                </button>
                <div
                  className={cn(
                    'overflow-hidden transition-all duration-200',
                    openItems.has(index) ? 'max-h-96' : 'max-h-0'
                  )}
                >
                  <div className="faq-content px-6">{faq.answer}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Still have questions CTA */}
          <div className="mt-10 text-center">
            <p className="text-gray-600 mb-4">
              Still have questions? We&apos;re here to help.
            </p>
            <button
              onClick={() => {
                const element = document.getElementById('contact')
                if (element) element.scrollIntoView({ behavior: 'smooth' })
              }}
              className="btn-primary"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
