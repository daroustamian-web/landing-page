import { CheckCircle, Phone, Clock, ShieldCheck } from 'lucide-react'
import { AGENCY_CONFIG, DEFAULT_FAQS } from '@/lib/config'
import { getTelLink } from '@/lib/utils'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata = {
  title: `Thank You | ${AGENCY_CONFIG.name}`,
  description: 'Thank you for contacting us. We will get back to you shortly.',
}

export default function ThankYouPage() {
  // Show a subset of FAQs
  const topFaqs = DEFAULT_FAQS.slice(0, 3)

  return (
    <>
      <Header />
      <main className="pt-24 min-h-screen bg-background-alt">
        {/* Confirmation Section */}
        <section className="section">
          <div className="container-page">
            <div className="max-w-2xl mx-auto text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>

              <h1 className="heading-1 mb-4">Thank You!</h1>
              <p className="body-text-large mb-8">
                We&apos;ve received your request and will get back to you shortly.
              </p>

              <div className="card max-w-md mx-auto mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-5 h-5 text-primary-600" />
                  <span className="font-semibold text-gray-900">
                    What happens next?
                  </span>
                </div>
                <p className="text-gray-600 text-left">
                  Most families hear back from us within{' '}
                  <strong>{AGENCY_CONFIG.responseTime}</strong>. One of our care
                  coordinators will call you to discuss your needs and answer any
                  questions.
                </p>
              </div>

              {/* Urgent Contact */}
              <div className="bg-primary-50 border border-primary-200 rounded-card p-6 mb-8">
                <p className="text-gray-700 mb-4">
                  <strong>Need to speak with someone right away?</strong>
                </p>
                <a
                  href={getTelLink(AGENCY_CONFIG.phone)}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Call {AGENCY_CONFIG.phone}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Reinforcement */}
        <section className="section-tight bg-white">
          <div className="container-page">
            <div className="max-w-3xl mx-auto">
              <h2 className="heading-2 text-center mb-8">
                While You Wait, Here&apos;s What Makes Us Different
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-6">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ShieldCheck className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Background-Checked
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Every caregiver passes thorough screening
                  </p>
                </div>
                <div className="text-center p-6">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Fast Response
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Care can often start within 24-48 hours
                  </p>
                </div>
                <div className="text-center p-6">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    No Obligation
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Free consultation with no pressure
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick FAQs */}
        <section className="section-tight bg-background-alt">
          <div className="container-page">
            <div className="max-w-2xl mx-auto">
              <h2 className="heading-3 text-center mb-8">
                Common Questions While You Wait
              </h2>

              <div className="space-y-4">
                {topFaqs.map((faq, index) => (
                  <div key={index} className="card">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
