'use client'

import { Star, Shield, Clock, Users } from 'lucide-react'

const ORBIT_BADGES = [
  { icon: Clock, label: '15+ Years', delay: '0s' },
  { icon: Star, label: '4.9 ★', delay: '-15s' },
  { icon: Users, label: '500+ Families', delay: '-30s' },
  { icon: Shield, label: 'Licensed', delay: '-45s' },
]

export default function OrbitBadges() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {ORBIT_BADGES.map((badge, index) => {
        const Icon = badge.icon
        // Position badges around the circle
        const angle = (index * 90) // 0, 90, 180, 270 degrees

        return (
          <div
            key={badge.label}
            className="absolute left-1/2 top-1/2 pointer-events-auto"
            style={{
              animation: `orbit 60s linear infinite`,
              animationDelay: badge.delay,
            }}
          >
            <div
              className="frosted-badge -translate-x-1/2 -translate-y-1/2 hover:scale-110 transition-transform cursor-default whitespace-nowrap"
              style={{
                transform: `rotate(${-angle}deg)`,
              }}
            >
              <Icon className="w-4 h-4 text-sage" />
              <span className="text-ink font-medium">{badge.label}</span>
            </div>
          </div>
        )
      })}

      <style jsx>{`
        @keyframes orbit {
          0% {
            transform: rotate(0deg) translateX(calc(22.5vw + 50px)) rotate(0deg);
          }
          100% {
            transform: rotate(360deg) translateX(calc(22.5vw + 50px)) rotate(-360deg);
          }
        }

        @media (max-width: 768px) {
          @keyframes orbit {
            0% {
              transform: rotate(0deg) translateX(calc(35vw + 40px)) rotate(0deg);
            }
            100% {
              transform: rotate(360deg) translateX(calc(35vw + 40px)) rotate(-360deg);
            }
          }
        }
      `}</style>
    </div>
  )
}
