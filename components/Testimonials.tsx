'use client'

import { TESTIMONIALS } from '@/lib/config'

export default function Testimonials() {
  return (
    <section className="section content-section bg-linen-dark">
      <div className="container-luxury">
        <div className="text-center mb-16">
          <p className="heading-elegant text-lg text-sage mb-4">testimonials</p>
          <h2 className="heading-display">
            What families are saying
          </h2>
        </div>

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="horizontal-scroll md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0 md:mx-0 md:px-0">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              {/* Quote mark background */}
              <span className="testimonial-quote-mark">&ldquo;</span>

              {/* Quote text */}
              <blockquote className="relative z-10 font-serif text-xl text-ink leading-relaxed mb-6 pt-8">
                {testimonial.quote}
              </blockquote>

              {/* Author */}
              <footer className="flex items-center gap-4 relative z-10">
                <div className="w-14 h-14 rounded-full bg-sage/10 flex items-center justify-center border-2 border-brass/30">
                  <span className="font-serif font-bold text-xl text-sage">
                    {testimonial.name[0]}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-ink">
                    {testimonial.name} {testimonial.initial}.
                  </p>
                  <p className="text-sm text-ink/60">
                    {testimonial.relationship}, {testimonial.city}
                  </p>
                </div>
              </footer>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
