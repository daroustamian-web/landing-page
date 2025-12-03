import { Metadata } from 'next'
import { LANDING_PAGES } from '@/lib/config'
import LandingPage from '@/components/LandingPage'

const pageConfig = LANDING_PAGES['post-surgery-care']

export const metadata: Metadata = {
  title: pageConfig.title,
  description: pageConfig.description,
}

export default function PostSurgeryCare() {
  return <LandingPage config={pageConfig} />
}
