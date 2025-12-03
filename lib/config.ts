// Landing Page Configuration System
// Defines all variants and their specific content

export interface LandingPageConfig {
  // Identifiers
  slug: string
  id: string

  // Meta
  title: string
  description: string

  // Hero content
  hero: {
    headline: string
    subheadline: string
    image: string
    imageAlt: string
  }

  // Pre-selected care type in form
  defaultCareType: CareType

  // Client email for lead routing
  clientEmail: string

  // Highlighted services for this variant
  highlightedServices: string[]

  // Custom FAQ additions or overrides
  customFaqs?: FAQ[]
}

export type CareType =
  | 'dementia-care'
  | 'alzheimers-care'
  | 'respite-care'
  | '24-7-care'
  | 'companion-care'
  | 'post-surgery-care'
  | 'general-care'

export interface FAQ {
  question: string
  answer: string
}

// Agency Configuration
export const AGENCY_CONFIG = {
  name: 'Comfort Home Care',
  tagline: 'Family You Can Trust',
  phone: '(555) 123-4567',
  email: 'care@comforthomecare.com',
  address: '123 Care Street, Suite 100',
  city: 'Your City',
  state: 'CA',
  zip: '90210',

  // Office hours
  hours: 'Mon-Fri 8am-6pm, Sat 9am-3pm',

  // Service areas
  serviceAreas: [
    'Downtown',
    'Westside',
    'Eastside',
    'North County',
    'South Bay',
    'Coastal Communities',
  ],

  // License info
  license: 'HCO #123456789',

  // Owner/marketer email for lead copies
  ownerEmail: 'leads@comforthomecare.com',

  // n8n webhook URL for lead automation
  webhookUrl: process.env.N8N_WEBHOOK_URL || '',

  // Response time promise
  responseTime: '2 hours',
}

// Services list
export const SERVICES = [
  {
    id: 'companionship',
    title: 'Companionship Care',
    description: 'Meaningful conversation, activities, and emotional support to brighten each day.',
    icon: 'heart',
  },
  {
    id: 'dementia',
    title: 'Dementia & Alzheimer\'s Care',
    description: 'Specialized memory care with patience, understanding, and proven techniques.',
    icon: 'brain',
  },
  {
    id: 'respite',
    title: 'Respite Care',
    description: 'Give family caregivers a well-deserved break while your loved one receives excellent care.',
    icon: 'coffee',
  },
  {
    id: '24-7',
    title: '24/7 Live-In Care',
    description: 'Around-the-clock support for seniors who need continuous assistance and supervision.',
    icon: 'clock',
  },
  {
    id: 'meals',
    title: 'Meal Preparation',
    description: 'Nutritious, home-cooked meals tailored to dietary needs and preferences.',
    icon: 'utensils',
  },
  {
    id: 'medication',
    title: 'Medication Reminders',
    description: 'Gentle reminders to ensure medications are taken correctly and on time.',
    icon: 'pill',
  },
  {
    id: 'housekeeping',
    title: 'Light Housekeeping',
    description: 'Keeping the home clean, organized, and safe for comfortable living.',
    icon: 'home',
  },
  {
    id: 'transportation',
    title: 'Transportation',
    description: 'Safe rides to appointments, errands, and social outings.',
    icon: 'car',
  },
  {
    id: 'personal-care',
    title: 'Personal Care',
    description: 'Dignified assistance with bathing, dressing, and grooming.',
    icon: 'user',
  },
  {
    id: 'post-surgery',
    title: 'Post-Surgery Care',
    description: 'Recovery support after hospital stays to ensure a safe transition home.',
    icon: 'activity',
  },
]

// Trust badges
export const TRUST_BADGES = [
  {
    id: 'licensed',
    title: 'Licensed & Insured',
    description: 'Fully licensed by state regulations and comprehensively insured for your protection.',
    icon: 'shield-check',
  },
  {
    id: 'background-checked',
    title: 'Background-Checked Caregivers',
    description: 'Every caregiver passes thorough background checks and reference verification.',
    icon: 'user-check',
  },
  {
    id: 'local',
    title: 'Local & Family-Owned',
    description: 'We live and work in your community. We\'re your neighbors.',
    icon: 'map-pin',
  },
  {
    id: 'meet-caregivers',
    title: 'Meet Caregivers In Person',
    description: 'You\'ll meet and approve your caregiver before care begins.',
    icon: 'users',
  },
]

// Default FAQs
export const DEFAULT_FAQS: FAQ[] = [
  {
    question: 'How do you screen your caregivers?',
    answer: 'Every caregiver undergoes a comprehensive screening process including criminal background checks, reference verification, skills assessment, and in-person interviews. We only hire caregivers we would trust with our own families.',
  },
  {
    question: 'What areas do you serve?',
    answer: `We proudly serve ${AGENCY_CONFIG.serviceAreas.join(', ')} and surrounding communities. Contact us to confirm service in your specific area.`,
  },
  {
    question: 'Is there a contract or long-term commitment?',
    answer: 'No long-term contracts required. We believe in earning your trust every day. You can adjust or discontinue services at any time with reasonable notice.',
  },
  {
    question: 'How much does in-home care usually cost?',
    answer: 'Costs vary based on the level of care needed and number of hours. We offer a free, no-obligation consultation to understand your needs and provide transparent pricing. Many families find in-home care more affordable than facility-based options.',
  },
  {
    question: 'Can you help with dementia or Alzheimer\'s care?',
    answer: 'Yes, we have caregivers specially trained in memory care. They use proven techniques to provide calm, patient support while maintaining safety and quality of life for your loved one.',
  },
  {
    question: 'What if my caregiver is sick or on vacation?',
    answer: 'We maintain a reliable team of qualified caregivers. If your regular caregiver is unavailable, we\'ll arrange a qualified backup who has been briefed on your loved one\'s care plan.',
  },
  {
    question: 'How quickly can care start?',
    answer: 'We can often begin care within 24-48 hours for urgent situations. For non-urgent needs, we take time to find the perfect caregiver match, typically within a week.',
  },
]

// Testimonials
export const TESTIMONIALS = [
  {
    id: 1,
    quote: 'Finding care for my mother was overwhelming until we found Comfort Home Care. They matched us with the perfect caregiver who treats Mom like family. The peace of mind is priceless.',
    name: 'Sarah',
    initial: 'T',
    relationship: 'Daughter',
    city: 'Westside',
  },
  {
    id: 2,
    quote: 'After Dad\'s stroke, we needed help fast. They had a wonderful caregiver at our home within 24 hours. Professional, compassionate, and truly caring.',
    name: 'Michael',
    initial: 'R',
    relationship: 'Son',
    city: 'North County',
  },
  {
    id: 3,
    quote: 'As a full-time caregiver for my husband, I was burning out. Their respite care gave me the break I desperately needed while knowing he was in excellent hands.',
    name: 'Patricia',
    initial: 'M',
    relationship: 'Spouse',
    city: 'Coastal',
  },
  {
    id: 4,
    quote: 'The dementia care training their caregivers have is exceptional. They know how to connect with my father even on his difficult days. We\'re so grateful.',
    name: 'Jennifer',
    initial: 'K',
    relationship: 'Daughter',
    city: 'Downtown',
  },
  {
    id: 5,
    quote: 'What I appreciate most is the communication. They keep me updated on everything and genuinely care about my mother\'s wellbeing. Highly recommend.',
    name: 'Robert',
    initial: 'L',
    relationship: 'Son',
    city: 'South Bay',
  },
]

// How It Works steps
export const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: 'Free Consultation',
    description: 'Contact us for a no-obligation conversation about your needs. We\'ll answer your questions and explain how we can help.',
  },
  {
    step: 2,
    title: 'Care Assessment',
    description: 'We visit your home to understand your loved one\'s needs, preferences, and daily routine in detail.',
  },
  {
    step: 3,
    title: 'Personalized Care Plan',
    description: 'We create a customized care plan tailored to your family\'s specific situation and goals.',
  },
  {
    step: 4,
    title: 'Caregiver Matching',
    description: 'We match you with the right caregiver and introduce them. You approve the match before care begins.',
  },
]

// Landing page variants
export const LANDING_PAGES: Record<string, LandingPageConfig> = {
  'general': {
    slug: '',
    id: 'general',
    title: 'Compassionate In-Home Senior Care | Comfort Home Care',
    description: 'Trusted in-home care for your loved ones. Licensed, background-checked caregivers who feel like family. Get your free consultation today.',
    hero: {
      headline: 'Compassionate In-Home Care Your Family Can Trust',
      subheadline: 'Give your loved one the care they deserve, right at home. Our caregivers become part of your family.',
      image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=2000',
      imageAlt: 'Caregiver holding hands with elderly person in warm home setting',
    },
    defaultCareType: 'general-care',
    clientEmail: AGENCY_CONFIG.email,
    highlightedServices: ['companionship', 'personal-care', 'meals', 'medication'],
  },

  'dementia-care': {
    slug: 'dementia-care',
    id: 'dementia-care',
    title: 'Specialized Dementia Care at Home | Comfort Home Care',
    description: 'Expert dementia care from trained caregivers who understand memory loss. Compassionate support in the comfort of home.',
    hero: {
      headline: 'Gentle, Expert Dementia Care in the Comfort of Home',
      subheadline: 'Our specially trained caregivers provide patient, understanding support for your loved one with memory challenges.',
      image: 'https://images.unsplash.com/photo-1516307365426-bea591f05011?q=80&w=2000',
      imageAlt: 'Caregiver patiently engaging with senior in calm home environment',
    },
    defaultCareType: 'dementia-care',
    clientEmail: AGENCY_CONFIG.email,
    highlightedServices: ['dementia', 'companionship', '24-7', 'personal-care'],
    customFaqs: [
      {
        question: 'What training do your dementia caregivers have?',
        answer: 'All our dementia caregivers complete specialized training in memory care techniques, communication strategies, and behavioral management. They learn to create calm, structured environments and handle challenging moments with patience and compassion.',
      },
      {
        question: 'Can you help with sundowning and agitation?',
        answer: 'Yes. Our caregivers are trained to recognize triggers for sundowning and use proven techniques to minimize agitation, including maintaining consistent routines, creating calming environments, and using gentle redirection.',
      },
    ],
  },

  'alzheimers-care': {
    slug: 'alzheimers-care',
    id: 'alzheimers-care',
    title: 'Compassionate Alzheimer\'s Care at Home | Comfort Home Care',
    description: 'Specialized Alzheimer\'s care from caregivers trained in memory support. Maintain dignity and quality of life at home.',
    hero: {
      headline: 'Specialized Alzheimer\'s Care That Preserves Dignity',
      subheadline: 'Our caregivers understand Alzheimer\'s. They provide patient, consistent support that helps your loved one feel safe and valued.',
      image: 'https://images.unsplash.com/photo-1516307365426-bea591f05011?q=80&w=2000',
      imageAlt: 'Caring interaction between caregiver and senior with gentle support',
    },
    defaultCareType: 'alzheimers-care',
    clientEmail: AGENCY_CONFIG.email,
    highlightedServices: ['dementia', '24-7', 'personal-care', 'companionship'],
    customFaqs: [
      {
        question: 'How do you support different stages of Alzheimer\'s?',
        answer: 'Our care plans adapt as the disease progresses. In early stages, we focus on companionship, routine maintenance, and safety. In later stages, we provide more intensive personal care while always preserving your loved one\'s dignity.',
      },
    ],
  },

  'respite-care': {
    slug: 'respite-care',
    id: 'respite-care',
    title: 'Respite Care for Family Caregivers | Comfort Home Care',
    description: 'Take a break from caregiving without worry. Professional respite care so you can rest, knowing your loved one is in excellent hands.',
    hero: {
      headline: 'You Deserve a Break. We\'ll Take Excellent Care.',
      subheadline: 'Family caregivers need rest too. Our respite care gives you time to recharge while your loved one receives compassionate support.',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2000',
      imageAlt: 'Relaxed family caregiver knowing their loved one is well cared for',
    },
    defaultCareType: 'respite-care',
    clientEmail: AGENCY_CONFIG.email,
    highlightedServices: ['respite', 'companionship', 'personal-care', 'meals'],
    customFaqs: [
      {
        question: 'How does respite care work?',
        answer: 'Respite care provides temporary relief for family caregivers. Whether you need a few hours, a full day, or several days, we provide a qualified caregiver who follows your established routines and care preferences.',
      },
      {
        question: 'I feel guilty taking a break. Is that normal?',
        answer: 'Completely normal, and very common. But caregiver burnout is real and can affect both your health and the quality of care you provide. Taking breaks actually makes you a better caregiver. You deserve this.',
      },
    ],
  },

  '24-7-care': {
    slug: '24-7-care',
    id: '24-7-care',
    title: '24/7 Live-In Home Care | Comfort Home Care',
    description: 'Around-the-clock care in the comfort of home. Continuous support from caregivers who become like family.',
    hero: {
      headline: 'Around-the-Clock Care, Right at Home',
      subheadline: 'When your loved one needs continuous support, our live-in caregivers provide 24/7 attention with warmth and dedication.',
      image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=2000',
      imageAlt: 'Dedicated caregiver providing attentive care in comfortable home',
    },
    defaultCareType: '24-7-care',
    clientEmail: AGENCY_CONFIG.email,
    highlightedServices: ['24-7', 'personal-care', 'dementia', 'medication'],
    customFaqs: [
      {
        question: 'What does 24/7 care include?',
        answer: '24/7 care means a caregiver is always present to assist with all daily needs—personal care, meals, medication reminders, mobility support, and companionship. Live-in caregivers stay overnight and are available whenever needed.',
      },
      {
        question: 'Is 24/7 home care more affordable than a facility?',
        answer: 'Often, yes. When you compare the cost of quality assisted living or nursing home care, 24/7 in-home care is frequently comparable or less expensive—and your loved one gets to stay in their own home.',
      },
    ],
  },

  'companion-care': {
    slug: 'companion-care',
    id: 'companion-care',
    title: 'Companion Care for Seniors | Comfort Home Care',
    description: 'Friendly companionship and light assistance for seniors who value independence. Reduce isolation and brighten every day.',
    hero: {
      headline: 'A Friendly Face and Helping Hand',
      subheadline: 'Combat loneliness and stay independent longer. Our companions bring conversation, activities, and gentle assistance.',
      image: 'https://images.unsplash.com/photo-1517732306149-e8f829eb588a?q=80&w=2000',
      imageAlt: 'Joyful companion and senior sharing a moment of laughter',
    },
    defaultCareType: 'companion-care',
    clientEmail: AGENCY_CONFIG.email,
    highlightedServices: ['companionship', 'transportation', 'meals', 'housekeeping'],
    customFaqs: [
      {
        question: 'What do companion caregivers do?',
        answer: 'Companions provide social interaction, engage in activities your loved one enjoys, assist with light housekeeping, prepare meals, provide transportation to appointments and outings, and offer general supervision and support.',
      },
    ],
  },

  'post-surgery-care': {
    slug: 'post-surgery-care',
    id: 'post-surgery-care',
    title: 'Post-Surgery Home Care | Comfort Home Care',
    description: 'Recover safely at home after surgery. Professional caregivers help with mobility, medications, and daily tasks during recovery.',
    hero: {
      headline: 'Recover Safely and Comfortably at Home',
      subheadline: 'After surgery or hospitalization, our caregivers provide the support you need for a smooth, safe recovery.',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2000',
      imageAlt: 'Caregiver assisting senior with careful post-surgery mobility support',
    },
    defaultCareType: 'post-surgery-care',
    clientEmail: AGENCY_CONFIG.email,
    highlightedServices: ['post-surgery', 'medication', 'personal-care', 'transportation'],
    customFaqs: [
      {
        question: 'How soon after surgery can care begin?',
        answer: 'We can often have a caregiver ready on the day of discharge. Contact us before the procedure to arrange care, and we\'ll coordinate with your discharge schedule.',
      },
      {
        question: 'What does post-surgery care include?',
        answer: 'Our caregivers assist with mobility and fall prevention, medication reminders, wound care support (non-medical), meal preparation, light housekeeping, transportation to follow-up appointments, and general recovery supervision.',
      },
    ],
  },
}

// Helper function to get landing page config
export function getLandingPageConfig(slug: string): LandingPageConfig {
  return LANDING_PAGES[slug] || LANDING_PAGES['general']
}

// Care type options for form
export const CARE_TYPE_OPTIONS = [
  { value: 'general-care', label: 'General In-Home Care' },
  { value: 'dementia-care', label: 'Dementia Care' },
  { value: 'alzheimers-care', label: 'Alzheimer\'s Care' },
  { value: 'respite-care', label: 'Respite Care' },
  { value: '24-7-care', label: '24/7 Live-In Care' },
  { value: 'companion-care', label: 'Companion Care' },
  { value: 'post-surgery-care', label: 'Post-Surgery Care' },
]

// Who needs care options
export const WHO_NEEDS_CARE_OPTIONS = [
  { value: 'parent', label: 'Parent' },
  { value: 'spouse', label: 'Spouse' },
  { value: 'myself', label: 'Myself' },
  { value: 'other', label: 'Other Loved One' },
]

// Timeline options
export const TIMELINE_OPTIONS = [
  { value: 'asap', label: 'As Soon As Possible' },
  { value: '1-2-weeks', label: 'Within 1-2 Weeks' },
  { value: '1-3-months', label: 'Within 1-3 Months' },
  { value: 'researching', label: 'Just Researching' },
]

// Contact method options
export const CONTACT_METHOD_OPTIONS = [
  { value: 'phone', label: 'Phone Call' },
  { value: 'email', label: 'Email' },
  { value: 'text', label: 'Text Message' },
]
