import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { AGENCY_CONFIG, SERVICES } from '@/lib/config'
import { getTelLink } from '@/lib/utils'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-ink text-white">
      {/* Main footer content */}
      <div className="container-luxury py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand & Contact */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 bg-sage rounded-xl flex items-center justify-center">
                <span className="text-white font-serif font-bold text-xl">C</span>
              </div>
              <div>
                <span className="text-lg font-serif font-bold">{AGENCY_CONFIG.name}</span>
              </div>
            </div>
            <p className="text-white/60 mb-6 leading-relaxed">
              {AGENCY_CONFIG.tagline}. Providing compassionate in-home care for
              seniors and peace of mind for families.
            </p>

            <div className="space-y-3">
              <a
                href={getTelLink(AGENCY_CONFIG.phone)}
                className="flex items-center gap-3 text-white/70 hover:text-brass transition-colors"
              >
                <Phone className="w-4 h-4 text-brass" />
                {AGENCY_CONFIG.phone}
              </a>
              <a
                href={`mailto:${AGENCY_CONFIG.email}`}
                className="flex items-center gap-3 text-white/70 hover:text-brass transition-colors"
              >
                <Mail className="w-4 h-4 text-brass" />
                {AGENCY_CONFIG.email}
              </a>
              <div className="flex items-start gap-3 text-white/60">
                <MapPin className="w-4 h-4 text-brass mt-0.5" />
                <span>
                  {AGENCY_CONFIG.address}
                  <br />
                  {AGENCY_CONFIG.city}, {AGENCY_CONFIG.state} {AGENCY_CONFIG.zip}
                </span>
              </div>
              <div className="flex items-center gap-3 text-white/60">
                <Clock className="w-4 h-4 text-brass" />
                {AGENCY_CONFIG.hours}
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-white/60 hover:text-brass transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#services"
                  className="text-white/60 hover:text-brass transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="text-white/60 hover:text-brass transition-colors"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="text-white/60 hover:text-brass transition-colors"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#contact-form"
                  className="text-white/60 hover:text-brass transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Service Areas</h4>
            <ul className="space-y-2">
              {AGENCY_CONFIG.serviceAreas.map((area) => (
                <li key={area} className="text-white/60">
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-luxury py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-white/50 text-sm text-center md:text-left">
              <p>
                &copy; {currentYear} {AGENCY_CONFIG.name}. All rights reserved.
              </p>
              <p className="mt-1">{AGENCY_CONFIG.license}</p>
            </div>
            <div className="flex gap-6 text-sm">
              <a
                href="#"
                className="text-white/50 hover:text-brass transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-white/50 hover:text-brass transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
          <p className="text-white/40 text-xs text-center mt-4">
            The information on this website is for general information purposes
            only. Nothing on this site should be taken as medical advice.
          </p>
        </div>
      </div>
    </footer>
  )
}
