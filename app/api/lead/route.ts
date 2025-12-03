import { NextRequest, NextResponse } from 'next/server'
import { AGENCY_CONFIG, LANDING_PAGES, CARE_TYPE_OPTIONS } from '@/lib/config'

// Lead data interface
interface LeadData {
  fullName: string
  phone: string
  email: string
  whoNeedsCare: string
  careType: string
  zipCode: string
  timeline: string
  contactMethod: string
  message?: string
  landingPageId: string
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_term?: string
  utm_content?: string
  gclid?: string
  referrer?: string
  submittedAt: string
}

// Validate required fields
function validateLead(data: LeadData): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!data.fullName?.trim()) errors.push('Full name is required')
  if (!data.phone?.trim()) errors.push('Phone number is required')
  if (!data.email?.trim()) errors.push('Email is required')
  if (!data.whoNeedsCare) errors.push('Who needs care is required')
  if (!data.careType) errors.push('Care type is required')
  if (!data.zipCode?.trim()) errors.push('Zip code is required')
  if (!data.timeline) errors.push('Timeline is required')

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (data.email && !emailRegex.test(data.email)) {
    errors.push('Invalid email format')
  }

  // Basic phone validation (at least 10 digits)
  const phoneDigits = data.phone?.replace(/\D/g, '') || ''
  if (phoneDigits.length < 10) {
    errors.push('Invalid phone number')
  }

  return { valid: errors.length === 0, errors }
}

// Format lead for email
function formatLeadEmail(data: LeadData): string {
  const careTypeLabel =
    CARE_TYPE_OPTIONS.find((opt) => opt.value === data.careType)?.label ||
    data.careType

  const landingPage = LANDING_PAGES[data.landingPageId] || LANDING_PAGES['general']

  return `
New Lead Received - ${landingPage.title}

CONTACT INFORMATION
-------------------
Name: ${data.fullName}
Phone: ${data.phone}
Email: ${data.email}
Preferred Contact: ${data.contactMethod || 'Phone'}

CARE DETAILS
------------
Who needs care: ${data.whoNeedsCare}
Type of care: ${careTypeLabel}
Location: ${data.zipCode}
Timeline: ${data.timeline}

MESSAGE
-------
${data.message || 'No additional message provided'}

TRACKING
--------
Landing Page: ${data.landingPageId}
Source: ${data.utm_source || 'Direct'}
Medium: ${data.utm_medium || 'N/A'}
Campaign: ${data.utm_campaign || 'N/A'}
Term: ${data.utm_term || 'N/A'}
Content: ${data.utm_content || 'N/A'}
GCLID: ${data.gclid || 'N/A'}
Referrer: ${data.referrer || 'N/A'}
Submitted: ${data.submittedAt}
  `.trim()
}

export async function POST(request: NextRequest) {
  try {
    const data: LeadData = await request.json()

    // Validate the lead data
    const validation = validateLead(data)
    if (!validation.valid) {
      return NextResponse.json(
        { success: false, errors: validation.errors },
        { status: 400 }
      )
    }

    // Get the landing page config to determine client email
    const landingPage =
      LANDING_PAGES[data.landingPageId] || LANDING_PAGES['general']

    // Format the lead for email
    const emailContent = formatLeadEmail(data)

    // Log the lead (in production, this would send emails and webhook)
    console.log('=== NEW LEAD RECEIVED ===')
    console.log(emailContent)
    console.log('Client email:', landingPage.clientEmail)
    console.log('Owner email:', AGENCY_CONFIG.ownerEmail)
    console.log('========================')

    // In production, you would:
    // 1. Send email to client
    // 2. Send copy to owner/marketer
    // 3. Send auto-response to lead
    // 4. Trigger n8n webhook
    // 5. Store in database

    // Example: Send to n8n webhook if configured
    if (AGENCY_CONFIG.webhookUrl) {
      try {
        await fetch(AGENCY_CONFIG.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...data,
            clientEmail: landingPage.clientEmail,
            landingPageTitle: landingPage.title,
          }),
        })
      } catch (webhookError) {
        // Log but don't fail the request if webhook fails
        console.error('Webhook error:', webhookError)
      }
    }

    // Return success
    return NextResponse.json({
      success: true,
      message: 'Lead received successfully',
    })
  } catch (error) {
    console.error('Lead submission error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process lead' },
      { status: 500 }
    )
  }
}
