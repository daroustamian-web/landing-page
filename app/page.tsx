import { Metadata } from 'next'
import { LANDING_PAGES } from '@/lib/config'
import LandingPage from '@/components/LandingPage'

const pageConfig = LANDING_PAGES['general']

export const metadata: Metadata = {
  title: pageConfig.title,
  description: pageConfig.description,
}

export default function HomePage() {
  return <LandingPage config={pageConfig} />
}
