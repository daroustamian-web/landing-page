# Senior Care Landing Pages

A conversion-focused landing page system for in-home senior care marketing. Built with Next.js, Tailwind CSS, and designed for Google Ads campaigns.

## Features

- **Multi-variant landing pages** for different care types (Dementia, Respite, 24/7, etc.)
- **Conversion-optimized design** with form above the fold
- **Mobile-first responsive** layout with sticky call CTA
- **Lead capture system** with form validation and API endpoint
- **GA4 tracking** ready for conversion tracking
- **Testimonial carousel** with auto-rotation
- **FAQ accordion** with custom questions per variant
- **Trust badges** with hover explanations

## Landing Page Variants

- `/` - General In-Home Care
- `/dementia-care` - Dementia Care
- `/alzheimers-care` - Alzheimer's Care
- `/respite-care` - Respite Care
- `/24-7-care` - 24/7 Live-In Care
- `/companion-care` - Companion Care
- `/post-surgery-care` - Post-Surgery Care

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
npm start
```

## Configuration

### Agency Settings

Edit `lib/config.ts` to customize:

- Agency name, phone, email, address
- Service areas
- Office hours
- License information
- Testimonials
- FAQ content
- Services list

### Environment Variables

Create a `.env.local` file:

```
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/xxxxx
```

### Adding New Landing Page Variants

1. Add configuration in `lib/config.ts` under `LANDING_PAGES`
2. Create new directory in `app/` (e.g., `app/new-variant/`)
3. Create `page.tsx` following existing variant patterns

## Deploy to Vercel

### Option 1: One-Click Deploy

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy

### Option 2: Vercel CLI

```bash
npx vercel login
npx vercel
```

## Lead Handling

Form submissions are sent to `/api/lead` which:

1. Validates the submission
2. Logs the lead (console in development)
3. Can trigger n8n webhook for automation
4. Returns success/error response

In production, integrate with:
- Email service (SendGrid, Resend, etc.)
- CRM (HubSpot, Salesforce, etc.)
- n8n workflows for automation

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: TypeScript
