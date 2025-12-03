'use client'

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
  // Sort services: highlighted ones first
  const sortedServices = [...SERVICES].sort((a, b) => {
    const aHighlighted = highlightedServices.includes(a.id)
    const bHighlighted = highlightedServices.includes(b.id)
    if (aHighlighted && !bHighlighted) return -1
    if (!aHighlighted && bHighlighted) return 1
    return 0
  })

  return (
    <section id="services" className="section bg-section-muted">
      <div className="container-page">
        <div className="text-center mb-12">
          <p className="section-label">Our Services</p>
          <h2 className="heading-2 mb-4">Compassionate Care, Tailored to You</h2>
          <p className="body-text max-w-2xl mx-auto">
            Every family&apos;s needs are unique. We offer a range of services that can be
            customized to fit your loved one&apos;s situation.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedServices.map((service) => {
            const Icon = ICON_MAP[service.icon] || Heart
            const isHighlighted = highlightedServices.includes(service.id)

            return (
              <div
                key={service.id}
                className={`service-card hover-lift ${
                  isHighlighted ? 'ring-2 ring-primary-500 ring-offset-2' : ''
                }`}
              >
                <div
                  className={`service-card-icon ${
                    isHighlighted ? 'bg-primary-500 text-white' : ''
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="heading-3 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
                {isHighlighted && (
                  <span className="inline-block mt-3 text-sm font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                    Featured Service
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
