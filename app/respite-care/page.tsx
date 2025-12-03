import { Metadata } from 'next'
import { LANDING_PAGES } from '@/lib/config'
import LandingPage from '@/components/LandingPage'

const pageConfig = LANDING_PAGES['respite-care']

export const metadata: Metadata = {
  title: pageConfig.title,
  description: pageConfig.description,
}

export default function RespiteCare() {
  return <LandingPage config={pageConfig} />
}
