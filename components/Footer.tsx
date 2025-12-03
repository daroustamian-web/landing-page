import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { AGENCY_CONFIG, SERVICES } from '@/lib/config'
import { getTelLink } from '@/lib/utils'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main footer content */}
      <div className="container-page py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand & Contact */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary-500 rounded-soft flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <div>
                <span className="text-lg font-bold">{AGENCY_CONFIG.name}</span>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              {AGENCY_CONFIG.tagline}. Providing compassionate in-home care for
              seniors and peace of mind for families.
            </p>

            <div className="space-y-3">
              <a
                href={getTelLink(AGENCY_CONFIG.phone)}
                className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-primary-400" />
                {AGENCY_CONFIG.phone}
              </a>
              <a
                href={`mailto:${AGENCY_CONFIG.email}`}
                className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-primary-400" />
                {AGENCY_CONFIG.email}
              </a>
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-4 h-4 text-primary-400 mt-0.5" />
                <span>
                  {AGENCY_CONFIG.address}
                  <br />
                  {AGENCY_CONFIG.city}, {AGENCY_CONFIG.state} {AGENCY_CONFIG.zip}
                </span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Clock className="w-4 h-4 text-primary-400" />
                {AGENCY_CONFIG.hours}
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#services"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Service Areas</h4>
            <ul className="space-y-2">
              {AGENCY_CONFIG.serviceAreas.map((area) => (
                <li key={area} className="text-gray-400">
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="container-page py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm text-center md:text-left">
              <p>
                &copy; {currentYear} {AGENCY_CONFIG.name}. All rights reserved.
              </p>
              <p className="mt-1">{AGENCY_CONFIG.license}</p>
            </div>
            <div className="flex gap-6 text-sm">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
          <p className="text-gray-500 text-xs text-center mt-4">
            The information on this website is for general information purposes
            only. Nothing on this site should be taken as medical advice.
          </p>
        </div>
      </div>
    </footer>
  )
}
