# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with the ThreadWave landing page project.

## Part 1: Product Design & Marketing Strategy

### Project Purpose
ThreadWave landing page is a **sales-focused conversion funnel** designed to collect waitlist signups for a future X.com (Twitter) automation platform. The primary goal is to convert visitors into email subscribers through compelling marketing copy and trust signals.

### Target Audience
- **Indie hackers** building in public
- **Solopreneurs** managing personal brands  
- **Content creators** seeking automation tools
- Anyone struggling with consistent X.com presence

### Marketing Message Architecture

#### Core Value Proposition
- **Primary Headline**: "Run Your X Account Smarter, Not Harder"
- **Secondary Headline**: "Schedule replies and posts at the right time, to the right communities"
- **Tagline**: "Save Time, Grow the Right Way"

#### Sales Copy Structure
1. **Hero Section** (`page.tsx:36-121`)
   - Immediate value proposition with X logo integration
   - Prominent email signup form with clear CTA
   - Trust signals: "No credit card required", "Lock in lowest price forever", "Exclusive early features"

2. **Features Section** (`page.tsx:122-194`) 
   **Note**: These are marketing promises, not current functionality
   - **X Copilot**: AI-powered post generation promise
   - **Precision Community Targeting**: Auto-posting to niche communities  
   - **Global Audience Synchronization**: Optimal timing across regions
   - **Self-Driving Account Automation**: Full autopilot mode

3. **Social Proof Section** (`page.tsx:195-210`)
   - "Built by solopreneurs, for solopreneurs" credibility
   - Relatability and trust building

4. **Secondary CTA Section** (`page.tsx:211-253`)
   - "Coming Soon" urgency
   - "Limited spots available" scarcity
   - Second email collection opportunity

5. **Footer** (`page.tsx:255-286`)
   - Creator attribution and social link
   - Professional credibility

### Conversion Strategy
- **Dual Email Forms**: Hero section (prominent) + bottom section (second chance)
- **Trust Signals**: No payment required, price lock guarantee, early access benefits
- **Urgency/Scarcity**: Limited spots, "Be the first to know"
- **Social Proof**: Creator attribution with X.com link
- **Visual Appeal**: Clean design with theme-aware X logos

## Part 2: Technical Implementation

### Current Functionality
**Reality Check**: The landing page has minimal actual functionality:
1. **Email Collection**: Two identical forms for waitlist signup
2. **Email Notification**: Sends notification to owner when someone signs up
3. **Basic UI**: Responsive design with dark/light mode support

**That's it.** All the AI features, scheduling, automation, etc. are marketing promises for future development.

### Technical Stack

#### Framework & Dependencies
- **Framework**: Next.js 15.3 with App Router
- **Frontend**: React 19 + TypeScript
- **Styling**: TailwindCSS v4 + shadcn/ui components (zinc theme)
- **Email Service**: Resend API integration
- **Icons**: Lucide React icons
- **Notifications**: Sonner toast library
- **Fonts**: Geist Sans and Geist Mono

#### Project Structure
```
src/
├── app/
│   ├── api/resend/waitlist/route.ts    # Waitlist API endpoint
│   ├── favicon.ico                     # Site favicon
│   ├── globals.css                     # Global styles
│   ├── layout.tsx                      # Root layout + SEO
│   └── page.tsx                        # Main landing page
├── components/ui/                      # shadcn/ui components
│   ├── button.tsx
│   ├── input.tsx
│   └── [other ui components]
├── images/                             # Theme-aware X logos
│   ├── X-black.svg
│   └── X-white.svg
└── lib/
    └── utils.ts                        # Utility functions
```

### Key Files & Functions

#### 1. Main Landing Page (`/src/app/page.tsx`)
**Core Component**: Single-page React component with all sections

**Key Functions**:
- **`handleSubmit(email: string)`** (`page.tsx:15-26`)
  - Processes email form submission
  - Makes POST request to `/api/resend/waitlist`
  - Shows success/error toast notifications
  - Resets email input on success

**State Management**:
- **`email` state**: Controlled input for both signup forms
- **`setEmail` setter**: Updates email state and clears on success

**UI Features**:
- **Theme-aware X logos**: Switches between black/white logos based on dark mode
- **Dual forms**: Hero section (lines 72-96) and bottom section (lines 225-249)
- **Responsive design**: Mobile-first with breakpoint classes

#### 2. Waitlist API (`/src/app/api/resend/waitlist/route.ts`)
**Purpose**: Server-side email processing endpoint

**Key Function**:
- **`POST(request: NextRequest)`** (`route.ts:6-32`)
  - Validates email input
  - Sends notification email to `miaorunkun@gmail.com`
  - Uses Resend service with environment variables
  - Returns JSON response with success/error status

**Environment Variables Required**:
- `RESEND_API_KEY`: Resend service API key
- `RESEND_EMAIL_DOMAIN`: Verified sending domain

**Email Flow**:
1. User submits email → API receives POST request
2. API validates email field exists
3. API sends notification to owner with user's email
4. Returns success response to frontend
5. Frontend shows toast notification

#### 3. Root Layout (`/src/app/layout.tsx`)
**Purpose**: Global app configuration and SEO

**Key Features**:
- **SEO Metadata** (`layout.tsx:15-30`)
  - OpenGraph and Twitter card configuration
  - Social media preview images from COS bucket
  - Creator attribution (@_rain_miao_)
- **Font Loading**: Geist Sans and Geist Mono fonts
- **Toast System**: Sonner toaster positioned at top-center

### Development Commands

```bash
npm run dev          # Development server with Turbopack
npm run build        # Production build for deployment
npm run start        # Start production server
npm run lint         # ESLint code checking
```

### Deployment Configuration
- **Optimized for**: Vercel deployment
- **Build System**: Next.js with Turbopack (dev) and standard build (production)
- **Environment**: Requires `RESEND_API_KEY` and `RESEND_EMAIL_DOMAIN` environment variables

### Design System
- **Theme**: Zinc color palette with dark/light mode support
- **Components**: shadcn/ui "new-york" style components
- **Icons**: Lucide React icon library
- **Responsive**: Mobile-first responsive design patterns
- **Typography**: Geist font family throughout

## Important Notes

### Marketing vs. Reality
**Critical Understanding**: The landing page markets advanced AI automation features that **do not currently exist**. The only working functionality is:
- Email collection
- Owner notification
- Basic UI/UX

All automation, AI, scheduling, and community targeting features are future development promises.

### Development Considerations
1. **Simple Functionality**: Don't over-engineer - the current scope is intentionally minimal
2. **Focus on Conversion**: Any changes should prioritize email signup conversion
3. **Future-Proofing**: Keep architecture simple for easy expansion when actual features are built
4. **Environment Setup**: Ensure Resend API credentials are properly configured
5. **SEO Optimization**: Maintain OpenGraph and Twitter card metadata for social sharing

### Common Development Tasks
1. **Copy Updates**: Modify marketing copy in `page.tsx`
2. **Styling Changes**: Update TailwindCSS classes or add custom styles
3. **Email Integration**: Modify notification logic in `route.ts`
4. **SEO Changes**: Update metadata in `layout.tsx`
5. **Component Updates**: Modify shadcn/ui components in `/components/ui/`

This is a marketing-first project with minimal technical complexity. Keep it simple and focused on conversion.

## Current Development Plan
**Primary Objective**: Complete landing page revamp as detailed in [`plan.md`](./plan.md)

The current session is focused on transforming the ThreadWave landing page through strategic design and copywriting improvements to maximize conversion rates. Refer to `plan.md` for detailed task breakdown, deliverables, and testing methods for each phase of the revamp.