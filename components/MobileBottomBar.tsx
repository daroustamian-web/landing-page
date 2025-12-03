'use client'

import { Phone } from 'lucide-react'
import { AGENCY_CONFIG } from '@/lib/config'
import { getTelLink, scrollToElement } from '@/lib/utils'

export default function MobileBottomBar() {
  return (
    <div className="mobile-bottom-bar">
      <div className="flex gap-3">
        <a
          href={getTelLink(AGENCY_CONFIG.phone)}
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-sage text-white font-medium rounded-xl shadow-soft transition-all active:scale-[0.98]"
        >
          <Phone className="w-5 h-5" />
          Call Now
        </a>
        <button
          onClick={() => scrollToElement('contact-form')}
          className="flex-1 py-3 bg-terracotta text-white font-medium rounded-xl shadow-soft transition-all active:scale-[0.98]"
        >
          Request a Call
        </button>
      </div>
    </div>
  )
}
