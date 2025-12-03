import { Metadata } from 'next'
import { LANDING_PAGES } from '@/lib/config'
import LandingPage from '@/components/LandingPage'

const pageConfig = LANDING_PAGES['24-7-care']

export const metadata: Metadata = {
  title: pageConfig.title,
  description: pageConfig.description,
}

export default function TwentyFourSevenCare() {
  return <LandingPage config={pageConfig} />
}
