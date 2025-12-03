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
          className="flex-1 btn bg-green-600 hover:bg-green-700 text-white py-3 flex items-center justify-center gap-2 rounded-soft"
        >
          <Phone className="w-5 h-5" />
          Call Now
        </a>
        <button
          onClick={() => scrollToElement('contact')}
          className="flex-1 btn-primary py-3"
        >
          Get Pricing
        </button>
      </div>
    </div>
  )
}
