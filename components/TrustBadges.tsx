'use client'

import { useState } from 'react'
import { ShieldCheck, UserCheck, MapPin, Users, Info } from 'lucide-react'
import { TRUST_BADGES } from '@/lib/config'

const ICON_MAP: Record<string, React.ElementType> = {
  'shield-check': ShieldCheck,
  'user-check': UserCheck,
  'map-pin': MapPin,
  'users': Users,
}

export default function TrustBadges() {
  const [hoveredBadge, setHoveredBadge] = useState<string | null>(null)

  return (
    <section className="section-tight bg-section-alt">
      <div className="container-page">
        <div className="text-center mb-10">
          <p className="section-label">Why Families Trust Us</p>
          <h2 className="heading-2">Care You Can Count On</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_BADGES.map((badge) => {
            const Icon = ICON_MAP[badge.icon] || ShieldCheck

            return (
              <div
                key={badge.id}
                className="relative group"
                onMouseEnter={() => setHoveredBadge(badge.id)}
                onMouseLeave={() => setHoveredBadge(null)}
              >
                <div className="trust-badge h-full cursor-default">
                  <div className="trust-badge-icon">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                      {badge.title}
                      <Info className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                  </div>
                </div>

                {/* Tooltip on hover */}
                {hoveredBadge === badge.id && (
                  <div className="absolute z-20 left-0 right-0 top-full mt-2 p-4 bg-white rounded-soft shadow-card text-sm text-gray-600 animate-fade-in">
                    {badge.description}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
