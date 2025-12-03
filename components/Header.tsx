'use client'

import { useState, useEffect } from 'react'
import { Phone, Menu, X } from 'lucide-react'
import { AGENCY_CONFIG } from '@/lib/config'
import { getTelLink, scrollToElement } from '@/lib/utils'

const NAV_ITEMS = [
  { label: 'Services', href: 'services' },
  { label: 'How It Works', href: 'how-it-works' },
  { label: 'FAQ', href: 'faq' },
  { label: 'Contact', href: 'contact' },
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
    scrollToElement('contact')
    setIsMobileMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'header-scrolled py-3' : 'header-default py-4'
      }`}
    >
      <div className="container-page">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 bg-primary-500 rounded-soft flex items-center justify-center">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-lg font-bold text-gray-900">
                {AGENCY_CONFIG.name}
              </span>
              <span className="hidden md:block text-xs text-gray-500">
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
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA Area */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={getTelLink(AGENCY_CONFIG.phone)}
              className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="font-medium">{AGENCY_CONFIG.phone}</span>
            </a>
            <button onClick={handleGetPricing} className="btn-primary">
              Get Pricing
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-primary-600 transition-colors"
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
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200 pt-4 animate-fade-in">
            <nav className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="text-left py-3 px-4 text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-soft font-medium transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="mt-4 pt-4 border-t border-gray-200 flex flex-col gap-3">
              <a
                href={getTelLink(AGENCY_CONFIG.phone)}
                className="flex items-center justify-center gap-2 py-3 text-primary-600 font-medium"
              >
                <Phone className="w-5 h-5" />
                {AGENCY_CONFIG.phone}
              </a>
              <button onClick={handleGetPricing} className="btn-primary w-full">
                Get Pricing
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
