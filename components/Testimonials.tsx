'use client'

import { useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { TESTIMONIALS } from '@/lib/config'

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }, [])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  // Auto-rotate every 6 seconds
  useEffect(() => {
    if (isPaused) return

    const timer = setInterval(nextSlide, 6000)
    return () => clearInterval(timer)
  }, [isPaused, nextSlide])

  return (
    <section className="section bg-white">
      <div className="container-page">
        <div className="text-center mb-12">
          <p className="section-label">Testimonials</p>
          <h2 className="heading-2">What Families Are Saying</h2>
        </div>

        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Testimonial Card */}
          <div className="testimonial-card min-h-[280px] flex flex-col justify-center">
            <Quote className="w-10 h-10 text-primary-200 mb-4" />
            <blockquote className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-6">
              &ldquo;{TESTIMONIALS[currentIndex].quote}&rdquo;
            </blockquote>
            <footer className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
                <span className="text-primary-600 font-bold text-lg">
                  {TESTIMONIALS[currentIndex].name[0]}
                </span>
              </div>
              <div>
                <p className="font-semibold text-gray-900">
                  {TESTIMONIALS[currentIndex].name} {TESTIMONIALS[currentIndex].initial}.
                </p>
                <p className="text-sm text-gray-500">
                  {TESTIMONIALS[currentIndex].relationship}, {TESTIMONIALS[currentIndex].city}
                </p>
              </div>
            </footer>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 w-10 h-10 rounded-full bg-white shadow-soft flex items-center justify-center text-gray-600 hover:text-primary-600 transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 w-10 h-10 rounded-full bg-white shadow-soft flex items-center justify-center text-gray-600 hover:text-primary-600 transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex
                    ? 'bg-primary-500'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
