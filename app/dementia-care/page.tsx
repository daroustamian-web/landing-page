import { Metadata } from 'next'
import { LANDING_PAGES } from '@/lib/config'
import LandingPage from '@/components/LandingPage'

const pageConfig = LANDING_PAGES['dementia-care']

export const metadata: Metadata = {
  title: pageConfig.title,
  description: pageConfig.description,
}

export default function DementiaCare() {
  return <LandingPage config={pageConfig} />
}
