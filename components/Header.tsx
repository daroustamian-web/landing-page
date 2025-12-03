'use client'

import { useState, useEffect } from 'react'
import { Phone, Menu, X } from 'lucide-react'
import { AGENCY_CONFIG } from '@/lib/config'
import { getTelLink, scrollToElement } from '@/lib/utils'

const NAV_ITEMS = [
  { label: 'Services', href: 'services' },
  { label: 'How It Works', href: 'how-it-works' },
  { label: 'FAQ', href: 'faq' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    scrollToElement(href)
    setIsMobileMenuOpen(false)
  }

  const handleGetPricing = () => {
    scrollToElement('contact-form')
    setIsMobileMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-linen/90 backdrop-blur-md shadow-soft py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container-luxury">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="flex items-center gap-3 hoverable"
          >
            <div className="w-11 h-11 bg-sage rounded-xl flex items-center justify-center shadow-soft">
              <span className="text-white font-serif font-bold text-xl">C</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-lg font-serif font-bold text-ink">
                {AGENCY_CONFIG.name}
              </span>
              <span className="hidden md:block text-xs text-ink/60">
                {AGENCY_CONFIG.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="text-ink/80 hover:text-sage font-medium transition-colors hoverable"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA Area */}
          <div className="hidden md:flex items-center gap-6">
            <a
              href={getTelLink(AGENCY_CONFIG.phone)}
              className="phone-link hoverable"
            >
              <Phone className="w-4 h-4" />
              <span>{AGENCY_CONFIG.phone}</span>
            </a>
            <button onClick={handleGetPricing} className="btn-primary hoverable">
              Request a Call
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-ink hover:text-sage transition-colors"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-ink/10 pt-4 animate-fadeIn">
            <nav className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="text-left py-3 px-4 text-ink hover:text-sage hover:bg-sage/5 rounded-xl font-medium transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="mt-4 pt-4 border-t border-ink/10 flex flex-col gap-3">
              <a
                href={getTelLink(AGENCY_CONFIG.phone)}
                className="flex items-center justify-center gap-2 py-3 text-sage font-medium"
              >
                <Phone className="w-5 h-5" />
                {AGENCY_CONFIG.phone}
              </a>
              <button onClick={handleGetPricing} className="btn-primary w-full">
                Request a Call
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
