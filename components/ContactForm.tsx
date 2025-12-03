'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2 } from 'lucide-react'
import {
  CARE_TYPE_OPTIONS,
  WHO_NEEDS_CARE_OPTIONS,
  TIMELINE_OPTIONS,
  CONTACT_METHOD_OPTIONS,
  type CareType,
} from '@/lib/config'
import { getUTMParams, isValidEmail, isValidPhone, cn } from '@/lib/utils'

interface ContactFormProps {
  defaultCareType?: CareType
  landingPageId?: string
  compact?: boolean
}

interface FormData {
  fullName: string
  phone: string
  email: string
  whoNeedsCare: string
  careType: string
  zipCode: string
  timeline: string
  contactMethod: string
  message: string
}

interface FormErrors {
  fullName?: string
  phone?: string
  email?: string
  whoNeedsCare?: string
  careType?: string
  zipCode?: string
  timeline?: string
  contactMethod?: string
}

export default function ContactForm({
  defaultCareType = 'general-care',
  landingPageId = 'general',
  compact = false,
}: ContactFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [utmParams, setUtmParams] = useState<Record<string, string>>({})

  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    email: '',
    whoNeedsCare: '',
    careType: defaultCareType,
    zipCode: '',
    timeline: '',
    contactMethod: 'phone',
    message: '',
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  // Capture UTM params on mount
  useEffect(() => {
    setUtmParams(getUTMParams())
  }, [])

  // Update care type if default changes
  useEffect(() => {
    setFormData((prev) => ({ ...prev, careType: defaultCareType }))
  }, [defaultCareType])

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
      case 'email':
        if (!value.trim()) return 'Please enter your email address'
        if (!isValidEmail(value)) return 'Please enter a valid email address'
        break
      case 'whoNeedsCare':
        if (!value) return 'Please select who needs care'
        break
      case 'careType':
        if (!value) return 'Please select the type of care needed'
        break
      case 'zipCode':
        if (!value.trim()) return 'Please enter your zip code or city'
        break
      case 'timeline':
        if (!value) return 'Please select when you need care'
        break
    }
    return undefined
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    const requiredFields = [
      'fullName',
      'phone',
      'email',
      'whoNeedsCare',
      'careType',
      'zipCode',
      'timeline',
    ]

    requiredFields.forEach((field) => {
      const error = validateField(field, formData[field as keyof FormData])
      if (error) newErrors[field as keyof FormErrors] = error
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Clear error when field is modified
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
    setSubmitError(null)
  }

  const handleBlur = (
    e: React.FocusEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target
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

  const inputClasses = (fieldName: string) =>
    cn('input', touched[fieldName] && errors[fieldName as keyof FormErrors] && 'input-error')

  const selectClasses = (fieldName: string) =>
    cn('select', touched[fieldName] && errors[fieldName as keyof FormErrors] && 'input-error')

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Name and Phone row */}
      <div className={compact ? 'space-y-5' : 'grid md:grid-cols-2 gap-5'}>
        <div>
          <label htmlFor="fullName" className="label label-required">
            Full Name
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            className={inputClasses('fullName')}
            placeholder="Your full name"
            autoComplete="name"
          />
          {touched.fullName && errors.fullName && (
            <p className="error-message">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="label label-required">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            className={inputClasses('phone')}
            placeholder="(555) 123-4567"
            autoComplete="tel"
          />
          {touched.phone && errors.phone && (
            <p className="error-message">{errors.phone}</p>
          )}
        </div>
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="label label-required">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          className={inputClasses('email')}
          placeholder="you@example.com"
          autoComplete="email"
        />
        {touched.email && errors.email && (
          <p className="error-message">{errors.email}</p>
        )}
      </div>

      {/* Who needs care and Care type row */}
      <div className={compact ? 'space-y-5' : 'grid md:grid-cols-2 gap-5'}>
        <div>
          <label htmlFor="whoNeedsCare" className="label label-required">
            Who needs care?
          </label>
          <select
            id="whoNeedsCare"
            name="whoNeedsCare"
            value={formData.whoNeedsCare}
            onChange={handleChange}
            onBlur={handleBlur}
            className={selectClasses('whoNeedsCare')}
          >
            <option value="">Select...</option>
            {WHO_NEEDS_CARE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {touched.whoNeedsCare && errors.whoNeedsCare && (
            <p className="error-message">{errors.whoNeedsCare}</p>
          )}
        </div>

        <div>
          <label htmlFor="careType" className="label label-required">
            Type of care needed
          </label>
          <select
            id="careType"
            name="careType"
            value={formData.careType}
            onChange={handleChange}
            onBlur={handleBlur}
            className={selectClasses('careType')}
          >
            {CARE_TYPE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {touched.careType && errors.careType && (
            <p className="error-message">{errors.careType}</p>
          )}
        </div>
      </div>

      {/* Zip and Timeline row */}
      <div className={compact ? 'space-y-5' : 'grid md:grid-cols-2 gap-5'}>
        <div>
          <label htmlFor="zipCode" className="label label-required">
            Zip Code or City
          </label>
          <input
            type="text"
            id="zipCode"
            name="zipCode"
            value={formData.zipCode}
            onChange={handleChange}
            onBlur={handleBlur}
            className={inputClasses('zipCode')}
            placeholder="90210 or City name"
            autoComplete="postal-code"
          />
          {touched.zipCode && errors.zipCode && (
            <p className="error-message">{errors.zipCode}</p>
          )}
        </div>

        <div>
          <label htmlFor="timeline" className="label label-required">
            When do you need care?
          </label>
          <select
            id="timeline"
            name="timeline"
            value={formData.timeline}
            onChange={handleChange}
            onBlur={handleBlur}
            className={selectClasses('timeline')}
          >
            <option value="">Select...</option>
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {touched.timeline && errors.timeline && (
            <p className="error-message">{errors.timeline}</p>
          )}
        </div>
      </div>

      {/* Contact method */}
      <div>
        <label htmlFor="contactMethod" className="label">
          Preferred contact method
        </label>
        <select
          id="contactMethod"
          name="contactMethod"
          value={formData.contactMethod}
          onChange={handleChange}
          className="select"
        >
          {CONTACT_METHOD_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      {!compact && (
        <div>
          <label htmlFor="message" className="label">
            Tell us about your situation (optional)
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="textarea"
            placeholder="Share any details that would help us understand your needs..."
            rows={3}
          />
        </div>
      )}

      {/* Submit error */}
      {submitError && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-soft text-red-700">
          {submitError}
        </div>
      )}

      {/* Submit button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary-lg w-full"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin mr-2" />
            Submitting...
          </>
        ) : (
          'Get Pricing'
        )}
      </button>

      {/* Privacy note */}
      <p className="text-sm text-gray-500 text-center">
        No obligation. Just honest guidance for your family.
      </p>
    </form>
  )
}
