import { Metadata } from 'next'
import { LANDING_PAGES } from '@/lib/config'
import LandingPage from '@/components/LandingPage'

const pageConfig = LANDING_PAGES['alzheimers-care']

export const metadata: Metadata = {
  title: pageConfig.title,
  description: pageConfig.description,
}

export default function AlzheimersCare() {
  return <LandingPage config={pageConfig} />
}
