'use client'

import { useState } from 'react'
import {
  Heart,
  Brain,
  Coffee,
  Clock,
  Utensils,
  Pill,
  Home,
  Car,
  User,
  Activity,
  ArrowRight,
} from 'lucide-react'
import { SERVICES } from '@/lib/config'

const ICON_MAP: Record<string, React.ElementType> = {
  heart: Heart,
  brain: Brain,
  coffee: Coffee,
  clock: Clock,
  utensils: Utensils,
  pill: Pill,
  home: Home,
  car: Car,
  user: User,
  activity: Activity,
}

interface ServicesProps {
  highlightedServices?: string[]
}

export default function Services({ highlightedServices = [] }: ServicesProps) {
  const [expandedCard, setExpandedCard] = useState<string | null>(null)

  // Show 4 services: highlighted first
  const displayServices = [...SERVICES]
    .sort((a, b) => {
      const aHighlighted = highlightedServices.includes(a.id)
      const bHighlighted = highlightedServices.includes(b.id)
      if (aHighlighted && !bHighlighted) return -1
      if (!aHighlighted && bHighlighted) return 1
      return 0
    })
    .slice(0, 4)

  return (
    <section id="services" className="section content-section">
      <div className="container-luxury">
        <div className="text-center mb-16">
          <p className="heading-elegant text-lg text-sage mb-4">our services</p>
          <h2 className="heading-display mb-6">
            Compassionate care,<br className="hidden md:block" /> tailored to you
          </h2>
          <p className="body-text max-w-2xl mx-auto">
            Every family&apos;s needs are unique. We craft personalized care plans
            that honor your loved one&apos;s independence and dignity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayServices.map((service) => {
            const Icon = ICON_MAP[service.icon] || Heart
            const isExpanded = expandedCard === service.id
            const isHighlighted = highlightedServices.includes(service.id)

            return (
              <div
                key={service.id}
                className={`glass-card-scanner p-8 cursor-pointer relative ${
                  isHighlighted ? 'ring-2 ring-brass ring-offset-4 ring-offset-linen' : ''
                }`}
                onMouseEnter={() => setExpandedCard(service.id)}
                onMouseLeave={() => setExpandedCard(null)}
                style={{
                  minHeight: '320px',
                }}
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors ${
                    isHighlighted
                      ? 'bg-brass text-white'
                      : 'bg-sage/10 text-sage'
                  }`}
                >
                  <Icon className="w-7 h-7" />
                </div>

                {/* Title */}
                <h3 className="heading-3 mb-3">{service.title}</h3>

                {/* Description - truncated by default, full on hover */}
                <p
                  className={`body-text transition-all duration-300 ${
                    isExpanded ? '' : 'line-clamp-2'
                  }`}
                >
                  {service.description}
                </p>

                {/* Learn more link - visible on hover */}
                <div
                  className={`mt-4 transition-all duration-300 ${
                    isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                  }`}
                >
                  <button className="inline-flex items-center gap-2 text-sage font-medium hover:text-terracotta transition-colors">
                    Learn more
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Highlighted badge */}
                {isHighlighted && (
                  <div className="absolute top-4 right-4">
                    <span className="frosted-badge text-xs text-brass">
                      Recommended
                    </span>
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
