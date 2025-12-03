'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, Check } from 'lucide-react'
import { getUTMParams, isValidPhone, cn } from '@/lib/utils'

interface ContactFormProps {
  landingPageId?: string
}

interface FormData {
  fullName: string
  phone: string
  bestTime: string
  message: string
}

interface FormErrors {
  fullName?: string
  phone?: string
}

const BEST_TIME_OPTIONS = [
  { value: 'morning', label: 'Morning (8am - 12pm)' },
  { value: 'afternoon', label: 'Afternoon (12pm - 5pm)' },
  { value: 'evening', label: 'Evening (5pm - 8pm)' },
  { value: 'anytime', label: 'Anytime' },
]

export default function ContactForm({
  landingPageId = 'general',
}: ContactFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [utmParams, setUtmParams] = useState<Record<string, string>>({})

  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    bestTime: 'anytime',
    message: '',
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [focused, setFocused] = useState<Record<string, boolean>>({})

  // Capture UTM params on mount
  useEffect(() => {
    setUtmParams(getUTMParams())
  }, [])

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case 'fullName':
        if (!value.trim()) return 'Please enter your name'
        if (value.trim().length < 2) return 'Name must be at least 2 characters'
        break
      case 'phone':
        if (!value.trim()) return 'Please enter your phone number'
        if (!isValidPhone(value)) return 'Please enter a valid phone number'
        break
    }
    return undefined
  }

  const isFieldValid = (name: string): boolean => {
    const value = formData[name as keyof FormData]
    return touched[name] && !validateField(name, value) && value.length > 0
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    const requiredFields = ['fullName', 'phone']
    requiredFields.forEach((field) => {
      const error = validateField(field, formData[field as keyof FormData])
      if (error) newErrors[field as keyof FormErrors] = error
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Clear error when field is modified
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
    setSubmitError(null)
  }

  const handleFocus = (name: string) => {
    setFocused((prev) => ({ ...prev, [name]: true }))
  }

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFocused((prev) => ({ ...prev, [name]: false }))
    setTouched((prev) => ({ ...prev, [name]: true }))

    const error = validateField(name, value)
    if (error) {
      setErrors((prev) => ({ ...prev, [name]: error }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)

    // Mark all fields as touched
    const allTouched = Object.keys(formData).reduce(
      (acc, key) => ({ ...acc, [key]: true }),
      {}
    )
    setTouched(allTouched)

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      const payload = {
        ...formData,
        landingPageId,
        ...utmParams,
        referrer: typeof document !== 'undefined' ? document.referrer : '',
        submittedAt: new Date().toISOString(),
      }

      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error('Failed to submit form')
      }

      // Redirect to thank you page
      router.push(`/thank-you?from=${landingPageId}`)
    } catch {
      setSubmitError(
        'Something went wrong while sending your request. Please try again or call us directly.'
      )
      setIsSubmitting(false)
    }
  }

  const shouldFloat = (name: string) => {
    return focused[name] || formData[name as keyof FormData].length > 0
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Name Field */}
      <div className="floating-label-wrapper">
        <input
          type="text"
          id="fullName"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          onFocus={() => handleFocus('fullName')}
          onBlur={handleBlur}
          className={cn(
            'floating-input',
            touched.fullName && errors.fullName && 'border-red-400 focus:border-red-400'
          )}
          placeholder=" "
          autoComplete="name"
        />
        <label
          htmlFor="fullName"
          className={cn(
            'floating-label',
            shouldFloat('fullName') && 'floating-label-active'
          )}
        >
          Your Name
        </label>
        {isFieldValid('fullName') && (
          <Check className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sage animate-fadeIn" />
        )}
        {touched.fullName && errors.fullName && (
          <p className="text-sm text-red-500 mt-2">{errors.fullName}</p>
        )}
      </div>

      {/* Phone Field */}
      <div className="floating-label-wrapper">
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          onFocus={() => handleFocus('phone')}
          onBlur={handleBlur}
          className={cn(
            'floating-input',
            touched.phone && errors.phone && 'border-red-400 focus:border-red-400'
          )}
          placeholder=" "
          autoComplete="tel"
        />
        <label
          htmlFor="phone"
          className={cn(
            'floating-label',
            shouldFloat('phone') && 'floating-label-active'
          )}
        >
          Phone Number
        </label>
        {isFieldValid('phone') && (
          <Check className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sage animate-fadeIn" />
        )}
        {touched.phone && errors.phone && (
          <p className="text-sm text-red-500 mt-2">{errors.phone}</p>
        )}
        <p className="text-sm text-ink/50 mt-2">
          We&apos;ll call you at this number
        </p>
      </div>

      {/* Best Time to Call */}
      <div className="floating-label-wrapper">
        <select
          id="bestTime"
          name="bestTime"
          value={formData.bestTime}
          onChange={handleChange}
          onFocus={() => handleFocus('bestTime')}
          onBlur={handleBlur}
          className="floating-input floating-select"
        >
          {BEST_TIME_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <label
          htmlFor="bestTime"
          className="floating-label floating-label-active"
        >
          Best Time to Call
        </label>
      </div>

      {/* Message (optional) */}
      <div className="floating-label-wrapper">
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          onFocus={() => handleFocus('message')}
          onBlur={handleBlur}
          className="floating-input floating-textarea"
          placeholder=" "
          rows={4}
        />
        <label
          htmlFor="message"
          className={cn(
            'floating-label',
            shouldFloat('message') && 'floating-label-active'
          )}
        >
          Tell us briefly about your situation (optional)
        </label>
      </div>

      {/* Submit error */}
      {submitError && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
          {submitError}
        </div>
      )}

      {/* Submit button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full text-lg py-4"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin mr-2" />
            Sending...
          </>
        ) : (
          'Request a Call'
        )}
      </button>

      {/* Privacy note */}
      <p className="text-sm text-ink/50 text-center">
        No obligation. Your information is secure and never shared.
      </p>
    </form>
  )
}
