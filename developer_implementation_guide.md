# UWANA ENERGY — Developer Implementation Guide
### The Complete Technical Breakdown

---

## TABLE OF CONTENTS

1. [Project Initialization](#1-project-initialization)
2. [File Structure — Every File Explained](#2-file-structure--every-file-explained)
3. [Configuration Files](#3-configuration-files)
4. [Design System Setup](#4-design-system-setup)
5. [Data Architecture](#5-data-architecture)
6. [Calculator Engine](#6-calculator-engine)
7. [Reusable Hooks](#7-reusable-hooks)
8. [Component Breakdown — Build Order](#8-component-breakdown--build-order)
9. [Page Assembly](#9-page-assembly)
10. [Responsive Strategy](#10-responsive-strategy)
11. [Performance & Optimization](#11-performance--optimization)
12. [Deployment](#12-deployment)
13. [Build Schedule](#13-build-schedule)

---

## 1. PROJECT INITIALIZATION

### Step 1: Create Next.js 15 Project

```bash
npx create-next-app@latest uwana-energy --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```

This gives you:
- Next.js 15 with App Router
- TypeScript configured
- Tailwind CSS v4 installed
- ESLint configured
- `src/` directory structure
- `@/*` import alias (so you can write `@/components/Hero` instead of `../../components/Hero`)

### Step 2: Install Additional Dependencies

```bash
cd uwana-energy
npm install framer-motion lucide-react
```

| Package | Purpose | Size |
|---|---|---|
| `framer-motion` | All animations — scroll triggers, page transitions, counters, parallax | ~30kb gzipped |
| `lucide-react` | Icon library — clean, consistent SVG icons | Tree-shakeable |

**That's it.** No other dependencies needed. Keep the bundle lean.

### Step 3: Clean Up Boilerplate

Delete everything inside these files (we'll write our own):
- `src/app/page.tsx` — delete all content, keep the file
- `src/app/globals.css` — delete all content, keep the file
- `src/app/layout.tsx` — keep structure, we'll modify it
- Delete `public/vercel.svg`, `public/next.svg` and any other default assets

### Step 4: Create Directory Structure

```bash
# From the uwana-energy root directory, create all folders:
mkdir -p src/components
mkdir -p src/lib
mkdir -p src/hooks
mkdir -p public/images
mkdir -p public/videos
mkdir -p public/logos
```

---

## 2. FILE STRUCTURE — EVERY FILE EXPLAINED

```
uwana-energy/
│
├── public/                          # Static assets (served at root URL)
│   ├── images/
│   │   ├── hero-fallback.jpg       # Poster/fallback image for hero video
│   │   ├── case-study-1.jpg        # Adeyemi Residence project photo
│   │   ├── case-study-2.jpg        # TechHub360 Office project photo
│   │   ├── case-study-3.jpg        # Grandview Estate project photo
│   │   ├── about-origin.jpg        # Founder/team at installation site
│   │   ├── about-promise.jpg       # Close-up panel installation
│   │   └── og-image.jpg            # 1200x630 Open Graph image for social sharing
│   │
│   ├── videos/
│   │   └── hero-video.mp4          # 8-12s looping hero background (< 5MB)
│   │
│   ├── logos/
│   │   ├── iec.svg                 # Certification logos (placeholder or real)
│   │   ├── tuv.svg
│   │   ├── rea.svg
│   │   └── boi.svg
│   │
│   └── favicon.ico                 # Browser tab icon
│
├── src/
│   ├── app/                         # Next.js App Router (pages & layouts)
│   │   ├── layout.tsx              # ROOT LAYOUT — fonts, metadata, body wrapper
│   │   ├── page.tsx                # HOME PAGE — imports & stacks all sections
│   │   └── globals.css             # GLOBAL STYLES — Tailwind imports, CSS variables, custom classes
│   │
│   ├── components/                  # All UI components (one per section)
│   │   ├── Navbar.tsx              # Sticky navigation with glassmorphism + mobile drawer
│   │   ├── Hero.tsx                # Video background hero with trust cards
│   │   ├── TrustSignals.tsx        # Stats + checkmarks + certification logos
│   │   ├── ProblemSection.tsx      # Pain points (diesel costs, outages)
│   │   ├── Services.tsx            # Interactive tabbed service breakdown
│   │   ├── HowItWorks.tsx          # 4-step animated timeline
│   │   ├── Calculator.tsx          # Advanced savings calculator with live results
│   │   ├── CaseStudies.tsx         # Before/after carousel slider
│   │   ├── Pricing.tsx             # 4-tier pricing cards with "Most Popular" badge
│   │   ├── Testimonials.tsx        # Auto-scrolling testimonial carousel
│   │   ├── BrandStory.tsx          # Alternating text/image narrative sections
│   │   ├── FAQ.tsx                 # Accordion with smooth expand/collapse
│   │   ├── CTASection.tsx          # Final conversion section with urgency
│   │   ├── Footer.tsx              # 4-column footer with links + contact
│   │   └── WhatsAppButton.tsx      # Floating green button (fixed position)
│   │
│   ├── lib/                         # Shared data & logic (NOT components)
│   │   ├── constants.ts            # ALL content data — company info, testimonials, FAQs, case studies, pricing, nav links
│   │   └── calculator.ts           # Pure calculation functions — no UI, just math
│   │
│   └── hooks/                       # Custom React hooks (reusable logic)
│       ├── useScrollAnimation.ts   # Wraps Framer Motion's useInView for consistent scroll-trigger behavior
│       └── useCounter.ts           # Animated number counter (0 → target over duration)
│
├── next.config.ts                   # Next.js configuration
├── tailwind.config.ts               # Tailwind theme — colors, fonts, animations, spacing
├── tsconfig.json                    # TypeScript configuration (auto-generated, minimal changes)
├── package.json                     # Dependencies and scripts
└── .eslintrc.json                   # Linting rules (auto-generated)
```

### Why This Structure

| Decision | Reason |
|---|---|
| **One component per section** | Each file does one thing. Easy to find, easy to edit, easy to swap for different clients |
| **`lib/` for data, not components** | Separates content from UI. When customizing for a new client, you only change `constants.ts` — never touch component logic |
| **`hooks/` for reusable logic** | `useScrollAnimation` and `useCounter` are used in 10+ components. Define once, use everywhere |
| **`public/` for static assets** | Next.js serves these at the root URL. `/images/hero-fallback.jpg` → `uwanaenergy.com/images/hero-fallback.jpg` |
| **No `pages/` directory** | We're using App Router (`app/`), not the old Pages Router. App Router is the Next.js 15 standard |

---

## 3. CONFIGURATION FILES

### `next.config.ts`

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable image optimization for external sources (if using remote images)
  images: {
    formats: ["image/avif", "image/webp"],
    // Add remote domains here if loading images from external URLs
    // remotePatterns: [
    //   { protocol: "https", hostname: "images.unsplash.com" },
    // ],
  },
};

export default nextConfig;
```

**What this does:**
- Enables AVIF + WebP image formats (smaller file sizes, faster loads)
- `remotePatterns` — uncomment if you're loading images from external URLs (like Unsplash)

### `tailwind.config.ts`

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",  // Scan all files in src/ for class names
  ],
  theme: {
    extend: {
      // ============================================================
      // COLORS — The complete Uwana Energy palette
      // ============================================================
      colors: {
        solar: {
          amber: "#F59E0B",       // Primary brand color
          "amber-dark": "#D97706", // Hover/active states
          "amber-light": "#FDE68A", // Soft glows, badge backgrounds
        },
        navy: {
          950: "#0F172A",          // Primary dark background
          900: "#1E293B",          // Card surfaces on dark bg
          800: "#334155",          // Borders on dark bg
        },
      },

      // ============================================================
      // FONTS — Loaded via next/font/google in layout.tsx
      // ============================================================
      fontFamily: {
        heading: ["var(--font-outfit)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },

      // ============================================================
      // ANIMATIONS — Custom keyframes for premium motion
      // ============================================================
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(245, 158, 11, 0.4)" },
          "50%": { boxShadow: "0 0 0 12px rgba(245, 158, 11, 0)" },
        },
        "whatsapp-pulse": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(37, 211, 102, 0.4)" },
          "50%": { boxShadow: "0 0 0 14px rgba(37, 211, 102, 0)" },
        },
        "bounce-gentle": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "shine": {
          "0%": { left: "-100%" },
          "100%": { left: "200%" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "whatsapp-pulse": "whatsapp-pulse 2.5s ease-in-out infinite",
        "bounce-gentle": "bounce-gentle 2s ease-in-out infinite",
        "shine": "shine 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
```

**Key design decisions:**
- Colors use nested objects: `bg-solar-amber`, `bg-navy-950`, `border-solar-amber-dark`
- Fonts use CSS variables: `--font-outfit` and `--font-inter` are set in `layout.tsx` by `next/font`
- Custom animations for CTA pulse, WhatsApp glow, "Most Popular" badge shine, scroll indicator bounce

### `tsconfig.json`

The auto-generated one is mostly fine. Just make sure these paths exist:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

This lets you write `import { Hero } from "@/components/Hero"` instead of relative paths.

---

## 4. DESIGN SYSTEM SETUP

### `src/app/globals.css`

```css
/* ============================================================
   TAILWIND IMPORTS
   ============================================================ */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* ============================================================
   BASE STYLES
   ============================================================ */
@layer base {
  /* Smooth scrolling for anchor links (#services, #calculator, etc.) */
  html {
    scroll-behavior: smooth;
    scroll-padding-top: 80px; /* Offset for fixed navbar height */
  }

  /* Remove default body margin, set dark background as default */
  body {
    @apply bg-navy-950 text-white font-body antialiased;
  }

  /* Better default heading styles */
  h1, h2, h3, h4, h5, h6 {
    @apply font-heading font-bold;
  }

  /* Remove blue outline on focus, replace with amber ring */
  *:focus-visible {
    @apply outline-none ring-2 ring-solar-amber ring-offset-2 ring-offset-navy-950;
  }
}

/* ============================================================
   COMPONENT UTILITIES
   ============================================================ */
@layer components {
  /* Consistent section padding */
  .section-padding {
    @apply py-16 md:py-24 px-4 sm:px-6 lg:px-8;
  }

  /* Centered content container */
  .container-custom {
    @apply max-w-7xl mx-auto;
  }

  /* Glassmorphism effect (used on navbar) */
  .glass {
    @apply bg-navy-950/80 backdrop-blur-xl border-b border-white/5;
  }

  /* Section heading style */
  .section-heading {
    @apply text-3xl md:text-4xl lg:text-5xl font-extrabold text-center;
  }

  /* Section subheading style */
  .section-subheading {
    @apply text-lg md:text-xl text-center max-w-3xl mx-auto mt-4;
  }
}

/* ============================================================
   CUSTOM SCROLLBAR (Optional, for dark theme)
   ============================================================ */
@layer utilities {
  /* WebKit scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
  }
  ::-webkit-scrollbar-track {
    background: #0F172A;
  }
  ::-webkit-scrollbar-thumb {
    background: #334155;
    border-radius: 4px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: #475569;
  }
}
```

**Why these utilities exist:**
- `section-padding` — Every section uses the same vertical/horizontal padding. Change once, updates everywhere.
- `container-custom` — `max-w-7xl` = 1280px. Centers content with auto margins.
- `glass` — Glassmorphism is used on the navbar AND could be used on trust cards. Define once.
- `section-heading` / `section-subheading` — Used in 10+ sections. Keeps font sizes consistent.

### `src/app/layout.tsx`

```tsx
import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

// ============================================================
// FONT LOADING
// next/font automatically optimizes fonts:
// - Self-hosts the font files (no external requests)
// - Eliminates layout shift with font-display: swap
// - Creates CSS variables for use in Tailwind
// ============================================================

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",      // Creates CSS variable: var(--font-inter)
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",     // Creates CSS variable: var(--font-outfit)
  display: "swap",
});

// ============================================================
// SEO METADATA
// This applies to ALL pages. Individual pages can override.
// ============================================================

export const metadata: Metadata = {
  title: "Uwana Energy — Solar Installation & Battery Storage in Lagos, Nigeria",
  description:
    "Lagos's trusted solar energy company. 7+ years, 50+ installations. Residential, commercial & industrial solar panels + battery storage. Get a free quote today.",
  keywords: [
    "solar energy Lagos",
    "solar panel installation Nigeria",
    "solar company Ikoyi",
    "battery storage Lagos",
    "renewable energy Nigeria",
    "solar power system",
  ],
  openGraph: {
    title: "Uwana Energy — Power Your Home. Power Your Future.",
    description:
      "Eliminate electricity bills with premium solar installation. 50+ Lagos homes and businesses trust Uwana Energy.",
    images: ["/og-image.jpg"],
    type: "website",
  },
};

// ============================================================
// ROOT LAYOUT
// Wraps every page. Sets fonts on <body> so all children inherit.
// ============================================================

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

**How fonts work in this setup:**

1. `next/font/google` downloads Inter and Outfit at build time → self-hosted (no Google Fonts request at runtime)
2. Each font creates a CSS variable: `--font-inter` and `--font-outfit`
3. These variables are added to `<html>` as class names
4. Tailwind config maps them: `font-heading` → Outfit, `font-body` → Inter
5. In components, use: `className="font-heading"` for headlines, `className="font-body"` for paragraphs
6. Since `body` has `font-body` in globals.css, all text defaults to Inter. You only need `font-heading` on headlines.

---

## 5. DATA ARCHITECTURE

### `src/lib/constants.ts`

This is the **single source of truth** for all content. When customizing for a new client, you only edit this file.

```typescript
// ============================================================
// COMPANY INFO
// ============================================================
export const COMPANY = {
  name: "Uwana Energy",
  tagline: "Power Your Home. Power Your Future.",
  address: "44 Bourdillon Rd, Ikoyi, Lagos 106104, Nigeria",
  phone: "09068550767",
  phoneIntl: "+2349068550767",      // For tel: links
  whatsappNumber: "2349068550767",   // For wa.me links (no + prefix)
  email: "hello@uwanaenergy.com",
  yearsInBusiness: 7,
  installationsCompleted: 50,
  uptimePercent: 98,
  whatsappDefaultMessage:
    "Hi! I'd like to learn more about Uwana Energy solar solutions.",
} as const;

// ============================================================
// NAVIGATION LINKS
// ============================================================
export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Calculator", href: "#calculator" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#cta" },
] as const;

// ============================================================
// HERO STATS (Trust cards in hero section)
// ============================================================
export const HERO_STATS = [
  {
    icon: "Zap",           // Lucide icon name
    value: 50,
    suffix: "+",
    label: "Installations Completed",
  },
  {
    icon: "Clock",
    value: 7,
    suffix: "+",
    label: "Years of Proven Results",
  },
  {
    icon: "Banknote",
    value: 0,
    prefix: "₦",
    label: "Average Monthly Electricity",
  },
] as const;

// ============================================================
// TRUST POINTS (Checkmarks in trust section)
// ============================================================
export const TRUST_POINTS = [
  "IEC Certified Panels — International quality standard",
  "25-Year Manufacturer Warranty — Your investment is protected",
  "Same-Day Local Support — We're in Ikoyi, not overseas",
  "Direct Manufacturer Partnerships — No middlemen, no markup",
  "Zero Hidden Costs — The quote is the price",
] as const;

// ============================================================
// CERTIFICATION LOGOS
// ============================================================
export const CERTIFICATIONS = [
  { name: "IEC", logo: "/logos/iec.svg", description: "International Electrotechnical Commission" },
  { name: "TUV", logo: "/logos/tuv.svg", description: "TÜV Rheinland Safety Certified" },
  { name: "REA", logo: "/logos/rea.svg", description: "Rural Electrification Agency Partner" },
  { name: "BOI", logo: "/logos/boi.svg", description: "Bank of Industry Approved" },
] as const;

// ============================================================
// PAIN POINTS (Problem section)
// ============================================================
export const PAIN_POINTS = [
  {
    icon: "Flame",
    stat: "₦150k+/month",
    description: "Spent on diesel & generator maintenance",
  },
  {
    icon: "Timer",
    stat: "4-6 hours daily",
    description: "Lost to power outages — productivity, comfort, peace of mind",
  },
  {
    icon: "TrendingDown",
    stat: "₦1.8M+/year",
    description: "Thrown away on fuel that could be invested in your future",
  },
] as const;

// ============================================================
// SERVICES (Tab content)
// ============================================================
export type ServiceTab = {
  id: string;
  icon: string;
  title: string;
  description: string;
  systemSizes: string;
  bestFor: string;
  typicalSavings?: string;
  includes: string[];
  cta: string;
  ctaMessage: string;   // WhatsApp pre-fill
};

export const SERVICES: ServiceTab[] = [
  {
    id: "residential",
    icon: "Home",
    title: "Residential Solar",
    description:
      "Power your home with clean, reliable energy. No more generator noise. No more fuel runs. Just quiet, consistent power — morning to night.",
    systemSizes: "1.5kVA – 10kVA",
    bestFor: "Apartments, duplexes, family homes",
    typicalSavings: "₦100k – ₦300k/month",
    includes: [
      "Free site survey & energy audit",
      "Tier-1 monocrystalline panels",
      "Hybrid inverter",
      "Lithium battery storage",
      "Professional installation (2-3 days)",
      "System commissioning & testing",
      "Usage training for your household",
      "25-year panel warranty",
      "Smart monitoring app",
    ],
    cta: "Get Free Home Assessment",
    ctaMessage:
      "Hi! I'm interested in residential solar for my home. Can I get a free assessment?",
  },
  {
    id: "commercial",
    icon: "Building2",
    title: "Commercial Solar",
    description:
      "Keep your business running 24/7. Eliminate downtime, cut overhead, and impress clients with a modern, sustainable office.",
    systemSizes: "10kVA – 50kVA",
    bestFor: "Offices, retail stores, restaurants, hotels",
    typicalSavings: "₦300k – ₦800k/month",
    includes: [
      "Free site survey & energy audit",
      "Tier-1 monocrystalline panels",
      "Commercial-grade hybrid inverter",
      "High-capacity lithium battery bank",
      "Professional installation (3-7 days)",
      "System commissioning & load testing",
      "Staff training & documentation",
      "25-year panel warranty",
      "Energy monitoring dashboard",
      "Dedicated account manager",
      "Priority support line",
    ],
    cta: "Get Free Business Assessment",
    ctaMessage:
      "Hi! I'm interested in commercial solar for my business. Can I get a free assessment?",
  },
  {
    id: "industrial",
    icon: "Factory",
    title: "Industrial Solar",
    description:
      "Heavy-duty power for heavy-duty operations. Custom-engineered systems for warehouses, factories, and large facilities.",
    systemSizes: "50kVA – 500kVA+",
    bestFor: "Factories, warehouses, estates, institutions",
    includes: [
      "Custom engineering & system design",
      "Tier-1 monocrystalline panel arrays",
      "Industrial inverter systems",
      "Custom battery bank configuration",
      "Phased installation (1-4 weeks)",
      "Full load testing & commissioning",
      "Comprehensive staff training",
      "25-year panel warranty",
      "24/7 monitoring & support",
      "Dedicated account manager",
      "ROI analysis & reporting",
    ],
    cta: "Request Custom Quote",
    ctaMessage:
      "Hi! I'm interested in industrial solar for my facility. Can we discuss a custom solution?",
  },
  {
    id: "battery",
    icon: "BatteryCharging",
    title: "Battery Storage",
    description:
      "Store excess solar energy for nighttime use. Full backup during grid outages. Sleep soundly.",
    systemSizes: "5kWh – 100kWh+",
    bestFor: "Any existing or new solar installation",
    includes: [
      "LiFePO4 lithium batteries (safest chemistry)",
      "Compatible with existing solar systems",
      "Seamless grid switchover (< 10ms)",
      "10-year battery warranty",
      "Smart battery management system",
      "Remote monitoring",
    ],
    cta: "Explore Battery Options",
    ctaMessage:
      "Hi! I'm interested in battery storage solutions. Can you tell me about options?",
  },
  {
    id: "maintenance",
    icon: "Wrench",
    title: "Maintenance & Support",
    description:
      "Annual inspections, panel cleaning, inverter checks, 24/7 monitoring. We keep your system at peak performance — for 25 years.",
    systemSizes: "All system sizes",
    bestFor: "All Uwana Energy customers & existing solar owners",
    includes: [
      "Annual panel cleaning & inspection",
      "Inverter health checks",
      "Battery performance testing",
      "Wiring & connection inspection",
      "Performance reporting",
      "24/7 remote monitoring",
      "Priority emergency response",
    ],
    cta: "Get Maintenance Plan",
    ctaMessage:
      "Hi! I'm interested in a solar maintenance plan. What options do you have?",
  },
];

// ============================================================
// HOW IT WORKS STEPS
// ============================================================
export const PROCESS_STEPS = [
  {
    step: 1,
    icon: "Phone",
    title: "Free Consultation",
    description:
      "We visit your property, assess your energy needs, and give you a transparent quote. No obligations.",
  },
  {
    step: 2,
    icon: "PenTool",
    title: "Custom Design",
    description:
      "Our engineers design a system tailored to your roof, budget, and energy goals. You approve before we start.",
  },
  {
    step: 3,
    icon: "Hammer",
    title: "Professional Installation",
    description:
      "Certified team installs in 2-5 days. Clean, professional, zero stress.",
  },
  {
    step: 4,
    icon: "Sun",
    title: "24/7 Monitoring",
    description:
      "Real-time app monitoring, annual maintenance, and priority support. We're always a call away.",
  },
] as const;

// ============================================================
// CASE STUDIES
// ============================================================
export type CaseStudy = {
  id: number;
  title: string;
  location: string;
  tags: string[];
  system: string;
  image: string;
  before: {
    electricityCost: number;
    fuelCost: number;
    uptimePercent: number;
    painPoint: string;
  };
  after: {
    electricityCost: number;
    fuelCost: number;
    uptimePercent: number;
    highlight: string;
  };
  paybackMonths: number;
  quote: string;
  customerName: string;
  customerTitle: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 1,
    title: "The Adeyemi Residence",
    location: "Ikoyi",
    tags: ["Residential", "5kW System"],
    system: "5kW Solar + 10kWh LiFePO4 Battery",
    image: "/images/case-study-1.jpg",
    before: {
      electricityCost: 35000,
      fuelCost: 120000,
      uptimePercent: 40,
      painPoint: "Daily power outages",
    },
    after: {
      electricityCost: 0,
      fuelCost: 0,
      uptimePercent: 99,
      highlight: "Zero outages in 18 months",
    },
    paybackMonths: 18,
    quote:
      "We haven't bought diesel since Uwana installed our system. The ROI paid for itself in under 2 years.",
    customerName: "Tunde Adeyemi",
    customerTitle: "Homeowner",
  },
  {
    id: 2,
    title: "TechHub360 Office",
    location: "Yaba",
    tags: ["Commercial", "15kW System"],
    system: "15kW Solar + 30kWh Battery Bank",
    image: "/images/case-study-2.jpg",
    before: {
      electricityCost: 80000,
      fuelCost: 280000,
      uptimePercent: 55,
      painPoint: "4-5 hours daily downtime",
    },
    after: {
      electricityCost: 0,
      fuelCost: 0,
      uptimePercent: 99,
      highlight: "40% productivity increase",
    },
    paybackMonths: 30,
    quote:
      "Our productivity went up 40% just from having consistent power. Uwana literally changed how we work.",
    customerName: "Ngozi Eze",
    customerTitle: "MD, Tech Startup",
  },
  {
    id: 3,
    title: "Grandview Estate",
    location: "Lekki",
    tags: ["Residential", "10kW System"],
    system: "10kW Solar + 20kWh Battery + Smart Monitoring",
    image: "/images/case-study-3.jpg",
    before: {
      electricityCost: 150000,
      fuelCost: 350000,
      uptimePercent: 45,
      painPoint: "Communal generator disputes",
    },
    after: {
      electricityCost: 0,
      fuelCost: 0,
      uptimePercent: 99,
      highlight: "Survives 3-day grid outages",
    },
    paybackMonths: 36,
    quote:
      "Every unit in the estate now has independent power. No more generator politics.",
    customerName: "Emeka Nwosu",
    customerTitle: "Estate Manager",
  },
];

// ============================================================
// PRICING TIERS
// ============================================================
export type PricingTier = {
  id: string;
  name: string;
  priceRange: string;
  system: string;
  bestFor: string;
  powers: string;
  backup: string;
  warranty: string;
  monitoring: string;
  isPopular: boolean;
  cta: string;
  ctaMessage: string;
};

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "essential",
    name: "Essential",
    priceRange: "₦2.5M – ₦3.5M",
    system: "3.5kW + 5kWh Battery",
    bestFor: "Small apartments, 1-2 bedroom homes",
    powers: "Lights, fans, TV, fridge, phones",
    backup: "6-8 hours",
    warranty: "10yr panels, 5yr battery",
    monitoring: "Basic",
    isPopular: false,
    cta: "Get Started",
    ctaMessage: "Hi! I'm interested in the Essential solar package (₦2.5M-3.5M). Can I get a quote?",
  },
  {
    id: "comfort",
    name: "Comfort",
    priceRange: "₦4.5M – ₦6M",
    system: "5kW + 10kWh Battery",
    bestFor: "Duplexes, 3-4 bedroom homes",
    powers: "All essentials + AC (1-2 units), washer",
    backup: "10-14 hours",
    warranty: "25yr panels, 10yr battery",
    monitoring: "Smart app monitoring",
    isPopular: true,
    cta: "Get Started",
    ctaMessage: "Hi! I'm interested in the Comfort solar package (₦4.5M-6M). Can I get a quote?",
  },
  {
    id: "power",
    name: "Power",
    priceRange: "₦8M – ₦12M",
    system: "10kW + 20kWh Battery",
    bestFor: "Large homes, small offices",
    powers: "Whole home/office, multiple ACs",
    backup: "18-24 hours",
    warranty: "25yr panels, 10yr battery",
    monitoring: "Smart app + 24/7 support",
    isPopular: false,
    cta: "Get Started",
    ctaMessage: "Hi! I'm interested in the Power solar package (₦8M-12M). Can I get a quote?",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    priceRange: "Custom Quote",
    system: "25kW+ Custom",
    bestFor: "Offices, factories, estates",
    powers: "Entire facility",
    backup: "Custom",
    warranty: "25yr panels, 10yr battery",
    monitoring: "Dedicated account manager",
    isPopular: false,
    cta: "Contact Us",
    ctaMessage: "Hi! I need a custom enterprise solar solution. Can we discuss my requirements?",
  },
];

// ============================================================
// TESTIMONIALS
// ============================================================
export type Testimonial = {
  id: number;
  quote: string;
  name: string;
  title: string;
  location: string;
  rating: number;    // Always 5, but typed for flexibility
  initials: string;  // For avatar circle (e.g., "CO" for Chidi Okafor)
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote:
      "We were spending ₦180k monthly on diesel alone. Uwana installed a 10kW system and now our electricity bill is literally zero. Best investment we've made.",
    name: "Chidi Okafor",
    title: "Homeowner",
    location: "Lekki Phase 1",
    rating: 5,
    initials: "CO",
  },
  {
    id: 2,
    quote:
      "I was skeptical at first — I've heard too many solar horror stories in this Lagos. But Uwana used quality panels and the system has been running perfectly for 3 years now. No regrets.",
    name: "Amina Bello",
    title: "Business Owner",
    location: "Victoria Island",
    rating: 5,
    initials: "AB",
  },
  {
    id: 3,
    quote:
      "The installation took just 3 days. Three days! And the team was so professional. They even trained my gateman on basic monitoring.",
    name: "Tunde Adeyemi",
    title: "Homeowner",
    location: "Ikoyi",
    rating: 5,
    initials: "TA",
  },
  {
    id: 4,
    quote:
      "Our office was losing 4-5 hours of productivity daily to power cuts. Since Uwana installed our system, we haven't touched our generator in 8 months.",
    name: "Ngozi Eze",
    title: "MD, Tech Startup",
    location: "Yaba",
    rating: 5,
    initials: "NE",
  },
  {
    id: 5,
    quote:
      "What convinced me was their after-sales support. They actually pick up when you call. In Nigeria! That alone is worth it.",
    name: "Bayo Fashola",
    title: "Property Developer",
    location: "Lekki",
    rating: 5,
    initials: "BF",
  },
];

// ============================================================
// FAQ ITEMS
// ============================================================
export type FAQItem = {
  id: number;
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 1,
    question: "How much does solar installation cost in Lagos?",
    answer:
      "Our packages range from ₦2.5M for a basic apartment system to ₦12M+ for large homes and offices. The exact cost depends on your energy needs, roof size, and battery requirements. We offer a free site survey to give you an accurate quote — no obligations.",
  },
  {
    id: 2,
    question: "How long does installation take?",
    answer:
      "Most residential installations take 2-3 days. Commercial systems take 3-7 days depending on size. We handle everything — permits, mounting, wiring, commissioning, and testing. You don't lift a finger.",
  },
  {
    id: 3,
    question: "What happens during rainy season?",
    answer:
      "Solar panels work with light, not direct sunlight. They still generate 50-70% capacity on cloudy days. Plus, your battery stores excess energy from sunny days. Our systems are designed for Lagos weather — rain, heat, and all.",
  },
  {
    id: 4,
    question: "Do you offer financing or payment plans?",
    answer:
      "Yes. Standard: 60% upfront, 40% after installation. For larger systems, we offer monthly installments up to 12 months. Contact us to discuss the best option for your budget.",
  },
  {
    id: 5,
    question: "What's the warranty on panels and batteries?",
    answer:
      "Panels: 25-year manufacturer warranty (Tier-1 brands). Batteries: 5-10 years depending on package. Inverters: 5-10 years. We also provide a 2-year workmanship warranty on installation.",
  },
  {
    id: 6,
    question: "Can solar power my entire home including AC?",
    answer:
      "Absolutely. Our Comfort and Power packages run AC, washing machines, water heaters, and all appliances. During your free consultation, we calculate your exact load and design a system that covers everything.",
  },
  {
    id: 7,
    question: "What maintenance is required?",
    answer:
      "Minimal. We recommend annual panel cleaning (we offer this service). Our smart monitoring alerts us if anything needs attention. Most clients go years without issues. We do annual health checks as part of support packages.",
  },
  {
    id: 8,
    question: "How do I get started?",
    answer:
      "Tap the WhatsApp button or call 09068550767. We schedule a free site survey within 48 hours, assess your needs, and give you a transparent quote. No pressure, no obligations. If you're happy, installation starts within 1-2 weeks.",
  },
];

// ============================================================
// BRAND STORY CONTENT
// ============================================================
export const BRAND_STORY = {
  origin: {
    title: "How We Started",
    paragraphs: [
      "For 7 years, Uwana Energy has been solving Lagos's biggest problem — power.",
      "We started because we were tired of the same thing every Lagosian is tired of: generator fumes at 2am, PHCN bills for power we never received, and the constant anxiety of \"will there be light today?\"",
      "So we decided to fix it. Not with another generator. Not with \"I-better-pass-my-neighbor.\" With real, lasting, premium solar energy systems that actually work.",
    ],
    image: "/images/about-origin.jpg",
  },
  promise: {
    title: "Our Promise",
    paragraphs: [
      "Every panel we install is Tier-1. Every battery is lithium. Every wire, every inverter, every mount — quality.",
      "Because we've seen what happens when people cut corners with solar, and we refuse to be that company.",
      "50+ installations later, our clients don't call us vendors. They call us partners.",
    ],
    image: "/images/about-promise.jpg",
  },
} as const;

export const DIFFERENTIATORS = [
  {
    icon: "Wrench",
    title: "End-to-End Service",
    description: "From survey to installation to maintenance — one team, no subcontractors, no excuses",
  },
  {
    icon: "Banknote",
    title: "Flexible Payment",
    description: "60/40 split, installment plans, and financing options. Solar shouldn't break the bank",
  },
  {
    icon: "ShieldCheck",
    title: "Tier-1 Panels Only",
    description: "No cheap imports. No panels that degrade after 2 years. Only internationally certified equipment",
  },
  {
    icon: "PhoneCall",
    title: "24/7 Real Support",
    description: "Call us at 2am. We'll answer. Real humans, not robots, not \"leave a message\"",
  },
  {
    icon: "MapPin",
    title: "Lagos-Based",
    description: "We're your neighbors. Ikoyi office, Lagos team, local understanding",
  },
  {
    icon: "Zap",
    title: "Built for Nigeria",
    description: "Systems engineered for 45°C heat, harmattan dust, and heavy rain. Not European weather specs",
  },
] as const;

// ============================================================
// FOOTER LINKS
// ============================================================
export const FOOTER_LINKS = {
  quickLinks: [
    { label: "Home", href: "#hero" },
    { label: "Services", href: "#services" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Calculator", href: "#calculator" },
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
  ],
  services: [
    { label: "Residential Solar", href: "#services" },
    { label: "Commercial Solar", href: "#services" },
    { label: "Industrial Solar", href: "#services" },
    { label: "Battery Storage", href: "#services" },
    { label: "Maintenance", href: "#services" },
  ],
  social: [
    { label: "WhatsApp", href: `https://wa.me/2349068550767`, icon: "MessageCircle" },
    { label: "Instagram", href: "#", icon: "Instagram" },
    { label: "LinkedIn", href: "#", icon: "Linkedin" },
    { label: "Twitter", href: "#", icon: "Twitter" },
  ],
} as const;

// ============================================================
// HELPER: Generate WhatsApp URL
// ============================================================
export function getWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message || COMPANY.whatsappDefaultMessage);
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${text}`;
}

// ============================================================
// HELPER: Format Nigerian Naira
// ============================================================
export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}
```

**Why structure data this way:**

| Pattern | Reason |
|---|---|
| `as const` on static arrays | TypeScript infers literal types — better autocomplete, catches typos |
| Type exports (`ServiceTab`, `CaseStudy`, etc.) | Components import the type AND the data — type-safe props |
| `getWhatsAppUrl()` helper | Used in 6+ components. Centralizes the URL format + encoding logic |
| `formatNaira()` helper | Consistent currency formatting. Change once → updates calculator, pricing, case studies |
| Icon names as strings | Lucide icons are dynamically rendered: `import * as Icons from 'lucide-react'` then `Icons[iconName]` |

---

## 6. CALCULATOR ENGINE

### `src/lib/calculator.ts`

```typescript
// ============================================================
// TYPES
// ============================================================
export type PropertyType = "residential" | "commercial" | "industrial";
export type BackupPreference = "full" | "partial" | "daytime";

export type CalculatorInputs = {
  monthlyElectricity: number;  // ₦ per month
  monthlyFuel: number;         // ₦ per month (generator diesel)
  propertyType: PropertyType;
  backupPreference: BackupPreference;
};

export type CalculatorResults = {
  monthlySavings: number;
  annualSavings: number;
  fiveYearSavings: number;
  twentyFiveYearSavings: number;
  recommendedSystem: string;
  systemCost: number;
  paybackYears: number;
  breakdown: {
    panels: number;
    inverter: number;
    battery: number;
    installation: number;
    wiring: number;
    total: number;
  };
};

// ============================================================
// SYSTEM LOOKUP TABLE
// Maps property type + total spend to recommended system
// ============================================================
type SystemConfig = {
  name: string;
  panelsCost: number;
  inverterCost: number;
  batteryCost: number;
  installationCost: number;
  wiringCost: number;
};

function getSystemConfig(
  totalMonthlySpend: number,
  propertyType: PropertyType,
  backup: BackupPreference
): SystemConfig {
  // Residential systems
  if (propertyType === "residential") {
    if (totalMonthlySpend < 80000) {
      return {
        name: "3.5kVA Hybrid + 5kWh Battery",
        panelsCost: 1200000,
        inverterCost: 600000,
        batteryCost: 800000,
        installationCost: 350000,
        wiringCost: 150000,
      };
    }
    if (totalMonthlySpend < 200000) {
      return {
        name: "5kVA Hybrid + 10kWh Battery",
        panelsCost: 2000000,
        inverterCost: 1000000,
        batteryCost: 1600000,
        installationCost: 500000,
        wiringCost: 200000,
      };
    }
    return {
      name: "10kVA Hybrid + 20kWh Battery",
      panelsCost: 3200000,
      inverterCost: 1500000,
      batteryCost: 2500000,
      installationCost: 800000,
      wiringCost: 300000,
    };
  }

  // Commercial systems
  if (propertyType === "commercial") {
    if (totalMonthlySpend < 300000) {
      return {
        name: "10kVA Hybrid + 20kWh Battery",
        panelsCost: 3500000,
        inverterCost: 1800000,
        batteryCost: 2800000,
        installationCost: 1000000,
        wiringCost: 400000,
      };
    }
    return {
      name: "20kVA Hybrid + 40kWh Battery",
      panelsCost: 6000000,
      inverterCost: 3000000,
      batteryCost: 5000000,
      installationCost: 1500000,
      wiringCost: 600000,
    };
  }

  // Industrial systems
  return {
    name: "50kVA+ Custom System",
    panelsCost: 12000000,
    inverterCost: 5000000,
    batteryCost: 8000000,
    installationCost: 3000000,
    wiringCost: 1000000,
  };
}

// ============================================================
// MAIN CALCULATION FUNCTION
// ============================================================
export function calculateSavings(inputs: CalculatorInputs): CalculatorResults {
  const { monthlyElectricity, monthlyFuel, propertyType, backupPreference } =
    inputs;

  const totalMonthlySpend = monthlyElectricity + monthlyFuel;

  // Solar offset percentage (how much of their bill solar eliminates)
  const offsetMultiplier =
    backupPreference === "full"
      ? 0.85
      : backupPreference === "partial"
      ? 0.70
      : 0.55;

  const monthlySavings = Math.round(totalMonthlySpend * offsetMultiplier);
  const annualSavings = monthlySavings * 12;

  // Get recommended system
  const system = getSystemConfig(totalMonthlySpend, propertyType, backupPreference);
  const systemCost =
    system.panelsCost +
    system.inverterCost +
    system.batteryCost +
    system.installationCost +
    system.wiringCost;

  // Payback period
  const paybackYears =
    annualSavings > 0
      ? Math.round((systemCost / annualSavings) * 10) / 10  // 1 decimal place
      : 0;

  // Long-term savings (net of system cost)
  const fiveYearSavings = monthlySavings * 60 - systemCost;
  const twentyFiveYearSavings = monthlySavings * 300;

  return {
    monthlySavings,
    annualSavings,
    fiveYearSavings: Math.max(0, fiveYearSavings),
    twentyFiveYearSavings,
    recommendedSystem: system.name,
    systemCost,
    paybackYears,
    breakdown: {
      panels: system.panelsCost,
      inverter: system.inverterCost,
      battery: system.batteryCost,
      installation: system.installationCost,
      wiring: system.wiringCost,
      total: systemCost,
    },
  };
}
```

**How the calculator works:**

1. User inputs monthly electricity bill + fuel cost
2. Selects property type + backup preference
3. `getSystemConfig()` maps those inputs to a specific system size + cost breakdown
4. `offsetMultiplier` determines what % of their current spend solar eliminates (85% for full backup, 70% partial, 55% daytime)
5. Returns all numbers the UI needs — savings, payback, system name, itemized costs
6. All results update in real-time as sliders move (no API call, pure client-side math)

---

## 7. REUSABLE HOOKS

### `src/hooks/useScrollAnimation.ts`

```typescript
"use client";

import { useRef } from "react";
import { useInView, UseInViewOptions } from "framer-motion";

/**
 * Wraps Framer Motion's useInView with consistent defaults.
 *
 * Usage in any component:
 *   const { ref, isInView } = useScrollAnimation();
 *   <motion.div ref={ref} initial="hidden" animate={isInView ? "visible" : "hidden"}>
 *
 * @param options - Override threshold, margin, or triggerOnce behavior
 * @returns { ref, isInView }
 */
export function useScrollAnimation(options?: Partial<UseInViewOptions>) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,           // Only animate once (don't re-trigger on scroll up)
    amount: 0.2,          // Trigger when 20% of element is visible
    ...options,           // Allow overrides per component
  });

  return { ref, isInView };
}
```

### `src/hooks/useCounter.ts`

```typescript
"use client";

import { useEffect, useState } from "react";
import { useInView } from "framer-motion";
import { useRef } from "react";

/**
 * Animates a number from 0 to target value when element scrolls into view.
 *
 * Usage:
 *   const { ref, count } = useCounter(50, 2000);
 *   <span ref={ref}>{count}+</span>
 *
 * @param target - The final number to count to
 * @param duration - Animation duration in ms (default 2000)
 * @returns { ref, count }
 */
export function useCounter(target: number, duration: number = 2000) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (target === 0) {
      setCount(0);
      return;
    }

    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // easeOutQuart easing function — fast start, smooth end
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(eased * target));

      if (progress >= 1) clearInterval(timer);
    }, 16); // ~60fps

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return { ref, count };
}
```

**Why custom hooks:**
- `useScrollAnimation` is used in **every section component**. Without it, you'd copy-paste `useRef` + `useInView` + same options 14 times.
- `useCounter` is used in hero stats, trust signals, case study metrics, and calculator results. That's 20+ animated numbers.
- Both return a `ref` — attach it to the DOM element and the hook handles everything.

---

## 8. COMPONENT BREAKDOWN — BUILD ORDER

Build in this exact order. Each component is self-contained — you can test it in isolation before moving to the next.

### Build Order & Dependencies

```
Phase 1: Foundation (no dependencies)
  ├── WhatsAppButton.tsx      ← simplest component, can test immediately
  └── Navbar.tsx              ← uses NAV_LINKS, COMPANY, getWhatsAppUrl

Phase 2: Hero & Trust (depends on hooks)
  ├── Hero.tsx                ← uses HERO_STATS, useCounter, video
  └── TrustSignals.tsx        ← uses TRUST_POINTS, CERTIFICATIONS, useCounter

Phase 3: Story Sections (depends on hooks)
  ├── ProblemSection.tsx      ← uses PAIN_POINTS, useScrollAnimation
  ├── Services.tsx            ← uses SERVICES, useState for tabs, AnimatePresence
  ├── HowItWorks.tsx          ← uses PROCESS_STEPS, SVG path animation
  └── BrandStory.tsx          ← uses BRAND_STORY, DIFFERENTIATORS

Phase 4: Interactive Sections (most complex)
  ├── Calculator.tsx          ← uses calculator.ts, useState, useCounter
  ├── CaseStudies.tsx         ← uses CASE_STUDIES, AnimatePresence carousel
  ├── Testimonials.tsx        ← uses TESTIMONIALS, auto-scroll carousel
  └── Pricing.tsx             ← uses PRICING_TIERS, getWhatsAppUrl

Phase 5: Closing Sections
  ├── FAQ.tsx                 ← uses FAQ_ITEMS, useState for active item
  ├── CTASection.tsx          ← uses COMPANY, getWhatsAppUrl
  └── Footer.tsx              ← uses FOOTER_LINKS, COMPANY
```

### Component Pattern (Every Component Follows This)

```tsx
"use client";
// ↑ Required for any component using hooks, state, or Framer Motion

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
// + import specific data from @/lib/constants
// + import specific icons from lucide-react

// ============================================================
// ANIMATION VARIANTS (defined outside component — not re-created each render)
// ============================================================
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// ============================================================
// COMPONENT
// ============================================================
export default function SectionName() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="section-id" className="section-padding bg-navy-950">
      {/*                          ↑ or bg-white-50 for light sections */}
      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Section heading */}
          <motion.h2 variants={itemVariants} className="section-heading text-white">
            Section Title
          </motion.h2>
          <motion.p variants={itemVariants} className="section-subheading text-slate-400">
            Section subtitle text
          </motion.p>

          {/* Section content (cards, grids, etc.) */}
          <motion.div variants={itemVariants} className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Map over data from constants.ts */}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
```

### Per-Component Details

---

#### `WhatsAppButton.tsx` — Floating Action Button

**State:** None
**Props:** None
**Complexity:** ⭐ (simplest)

```
What it does:
- Fixed circle in bottom-right corner
- Green (#25D366) with white WhatsApp icon
- Pulsing glow animation (CSS keyframe)
- On click: opens wa.me link with pre-filled message
- Tooltip "Chat with us" on hover
- z-index: 50 (above everything except modals)
```

**Key implementation detail:** Use `<a>` tag with `target="_blank"` and `rel="noopener noreferrer"`. Not a `<button>` — it navigates externally.

---

#### `Navbar.tsx` — Sticky Navigation

**State:** `isScrolled` (boolean) · `isMobileMenuOpen` (boolean)
**Props:** None
**Complexity:** ⭐⭐⭐

```
What it does:
- Listens to window scroll → toggles glassmorphism bg after 100px
- Desktop: horizontal nav links + CTA button
- Mobile: hamburger toggle → full-screen overlay with centered links
- Smooth scroll on nav link click (href="#section-id")
- Close mobile menu after link click
- CTA → getWhatsAppUrl()
```

**Key implementation details:**

```tsx
// Scroll listener for glassmorphism effect
const [isScrolled, setIsScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => setIsScrolled(window.scrollY > 100);
  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

// Conditional class
<nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
  isScrolled ? "glass" : "bg-transparent"
}`}>
```

**Mobile menu:** Use `AnimatePresence` + `motion.div` for the overlay. Links stagger in with 50ms delay.

---

#### `Hero.tsx` — Video Background Hero

**State:** None (video autoplays)
**Props:** None  
**Complexity:** ⭐⭐⭐

```
Layers (back to front):
1. <video> — absolute, covers full viewport
2. Gradient overlay div — darker left, lighter right
3. Content container (relative, z-10) — split 60/40 grid
   - Left: eyebrow → headline → subheadline → CTAs
   - Right: 3 trust stat cards (each using useCounter)
4. Scroll indicator (absolute bottom center)
```

**Key implementation details:**

- Video: `autoPlay muted loop playsInline` — all required for mobile autoplay
- `poster="/images/hero-fallback.jpg"` — shows before video loads
- Trust cards use `useCounter` for the number animation
- Headline words stagger: wrap each line in a `motion.span` with `variants`
- `min-h-screen` ensures full viewport coverage
- On mobile: stack vertically (trust cards below text), smaller heading (`text-4xl`)

---

#### `TrustSignals.tsx` — Trust Section

**State:** None
**Props:** None
**Complexity:** ⭐⭐

```
3 rows:
1. Stat cards (3 cards, each with useCounter for the number)
2. Trust checkpoints (5 items with animated checkmark SVG)
3. Certification logos (grayscale → color on hover)
```

**Checkmark SVG animation:**
```tsx
// SVG path draws itself on scroll
<motion.svg viewBox="0 0 24 24" className="w-6 h-6">
  <motion.path
    d="M5 13l4 4L19 7"
    fill="none"
    stroke="#10B981"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    initial={{ pathLength: 0 }}
    animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
    transition={{ duration: 0.4, delay: index * 0.1 }}
  />
</motion.svg>
```

---

#### `ProblemSection.tsx` — Pain Points

**State:** None
**Props:** None
**Complexity:** ⭐

```
- 3 cards from PAIN_POINTS
- Red-tinted numbers (the villain stats)
- Transition line with downward arrow
- Dark bg section
```

Simplest section after WhatsAppButton. Just map PAIN_POINTS, apply red styling to stat numbers, fade-up animation.

---

#### `Services.tsx` — Interactive Tabs

**State:** `activeTab` (string — service ID)
**Props:** None
**Complexity:** ⭐⭐⭐⭐

```
What it does:
- Row of tab buttons at top
- Clicking a tab swaps the content below (with AnimatePresence)
- Content shows: description, specs, includes list (with checkmarks), CTA
- CTA → getWhatsAppUrl(service.ctaMessage)
```

**Key implementation detail:**

```tsx
const [activeTab, setActiveTab] = useState(SERVICES[0].id);
const activeService = SERVICES.find((s) => s.id === activeTab)!;

// Tab buttons
{SERVICES.map((service) => (
  <button
    key={service.id}
    onClick={() => setActiveTab(service.id)}
    className={`px-6 py-3 rounded-xl font-semibold transition-all ${
      activeTab === service.id
        ? "bg-solar-amber text-navy-950 shadow-lg"
        : "bg-transparent border-2 border-solar-amber/30 text-slate-600 hover:border-solar-amber/60"
    }`}
  >
    {service.title}
  </button>
))}

// Content swap with animation
<AnimatePresence mode="wait">
  <motion.div
    key={activeTab}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3 }}
  >
    {/* Render activeService content */}
  </motion.div>
</AnimatePresence>
```

---

#### `HowItWorks.tsx` — Animated Timeline

**State:** None
**Props:** None
**Complexity:** ⭐⭐⭐

```
- 4 steps from PROCESS_STEPS
- Horizontal on desktop (flexbox), vertical on mobile
- SVG connecting line that draws itself on scroll
- Each step: number circle → icon → title → description
- CTA at bottom
```

**Responsive layout:**
- Desktop: `flex flex-row items-start gap-8` with connecting lines between circles
- Mobile: `flex flex-col gap-12` with vertical connecting line

---

#### `Calculator.tsx` — Interactive Calculator

**State:** `monthlyElectricity`, `monthlyFuel`, `propertyType`, `backupPreference`, `results`
**Props:** None
**Complexity:** ⭐⭐⭐⭐⭐ (most complex)

```
What it does:
1. Two sliders (electricity + fuel cost)
2. Radio buttons (property type + backup preference)
3. Real-time calculation via calculateSavings() on every input change
4. Results panel with animated counters + cost breakdown table
5. CTA → WhatsApp with pre-filled calculation summary
```

**Key implementation details:**

```tsx
// State
const [inputs, setInputs] = useState<CalculatorInputs>({
  monthlyElectricity: 45000,
  monthlyFuel: 80000,
  propertyType: "residential",
  backupPreference: "full",
});

// Recalculate on every input change
const results = useMemo(() => calculateSavings(inputs), [inputs]);

// Dynamic WhatsApp message
const whatsappMessage = `Hi! I used the Uwana Energy calculator.\n\nMy current spend:\n- Electricity: ${formatNaira(inputs.monthlyElectricity)}/month\n- Fuel: ${formatNaira(inputs.monthlyFuel)}/month\n- Property: ${inputs.propertyType}\n\nRecommended system: ${results.recommendedSystem}\nEstimated savings: ${formatNaira(results.monthlySavings)}/month\n\nI'd like a free consultation. Thank you!`;
```

**Slider component:** Style the native `<input type="range">` with Tailwind's `accent-solar-amber` class, or build a custom slider with a div + draggable thumb for more control.

**Numbers animation:** Don't use `useCounter` here (that's for scroll-triggered one-time animations). Instead, use `useSpring` from Framer Motion for smooth transitions when values change:

```tsx
import { useSpring, animated } from "framer-motion";

const animatedSavings = useSpring(results.monthlySavings, {
  stiffness: 100,
  damping: 20,
});
```

---

#### `CaseStudies.tsx` — Before/After Carousel

**State:** `currentIndex` (number) · `direction` (1 or -1 for slide direction)
**Props:** None
**Complexity:** ⭐⭐⭐⭐

```
What it does:
- Shows 1 case study at a time (carousel)
- Prev/Next buttons + dot indicators
- Each card: image, title, before/after comparison, quote
- Auto-advance every 8 seconds, pause on hover
- Swipe on mobile (Framer Motion drag)
```

**Auto-advance with pause on hover:**
```tsx
const [isPaused, setIsPaused] = useState(false);

useEffect(() => {
  if (isPaused) return;
  const timer = setInterval(() => {
    setCurrentIndex((prev) => (prev + 1) % CASE_STUDIES.length);
  }, 8000);
  return () => clearInterval(timer);
}, [isPaused]);

<div
  onMouseEnter={() => setIsPaused(true)}
  onMouseLeave={() => setIsPaused(false)}
>
```

---

#### `Pricing.tsx` — Tier Cards

**State:** None
**Props:** None
**Complexity:** ⭐⭐

```
- 4 cards from PRICING_TIERS
- "Comfort" card highlighted (isPopular === true) with amber border + badge
- Each card CTA → getWhatsAppUrl(tier.ctaMessage)
- Responsive: 4 cols desktop → 2 cols tablet → 1 col mobile
```

**"Most Popular" badge with shine animation:**
```tsx
{tier.isPopular && (
  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-solar-amber text-navy-950 text-sm font-bold px-4 py-1 rounded-full overflow-hidden">
    MOST POPULAR
    {/* Animated shine sweep */}
    <div className="absolute inset-0 animate-shine">
      <div className="w-8 h-full bg-white/30 rotate-12 blur-sm" />
    </div>
  </div>
)}
```

---

#### `Testimonials.tsx` — Auto-Scrolling Carousel

**State:** `currentIndex`
**Props:** None
**Complexity:** ⭐⭐⭐

```
- Auto-scrolls every 5 seconds
- Manual dots + arrows
- Shows 1 on mobile, 2 on tablet, 3 on desktop
- Pause on hover
```

On smaller screens, show a single card. On desktop, consider showing multiple with partial peek of the next card.

---

#### `BrandStory.tsx` — Alternating Narrative

**State:** None
**Props:** None
**Complexity:** ⭐⭐

```
3 blocks:
1. Text left + Image right (origin story)
2. Image left + Text right (promise)
3. Full-width 2x3 grid of differentiator cards
```

**Alternating layout pattern:**
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
  {/* Row 1: text left, image right */}
  <motion.div className="order-1">{/* Text */}</motion.div>
  <motion.div className="order-2">{/* Image */}</motion.div>

  {/* Row 2: image left, text right (swap order on desktop) */}
  <motion.div className="order-4 md:order-3">{/* Image */}</motion.div>
  <motion.div className="order-3 md:order-4">{/* Text */}</motion.div>
</div>
```

---

#### `FAQ.tsx` — Accordion

**State:** `openIndex` (number | null)
**Props:** None
**Complexity:** ⭐⭐

```
- Map FAQ_ITEMS
- Click question → toggles open/closed
- Only one item open at a time (set openIndex to item.id, or null to close)
- Smooth height animation via AnimatePresence
- Active item: amber left border
- Chevron rotates 180° on open
```

**Height animation:**
```tsx
<AnimatePresence>
  {openIndex === item.id && (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="overflow-hidden"
    >
      <p className="pb-6 text-slate-400">{item.answer}</p>
    </motion.div>
  )}
</AnimatePresence>
```

---

#### `CTASection.tsx` — Final Push

**State:** None
**Props:** None
**Complexity:** ⭐

```
- Bold gradient background
- Large headline with "80%" in amber
- Checkmarks + mini step timeline
- Urgency line
- 2 CTA buttons (WhatsApp + Call)
```

Straightforward layout. Uses `useScrollAnimation` for entrance animation. Checkmarks stagger in.

---

#### `Footer.tsx` — Footer

**State:** None
**Props:** None
**Complexity:** ⭐

```
- 4-column layout from FOOTER_LINKS
- Company info, quick links, services, contact
- Social icons from lucide-react
- Bottom bar with copyright + "Website by Native Labs"
```

---

## 9. PAGE ASSEMBLY

### `src/app/page.tsx`

```tsx
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustSignals from "@/components/TrustSignals";
import ProblemSection from "@/components/ProblemSection";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import Calculator from "@/components/Calculator";
import CaseStudies from "@/components/CaseStudies";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import BrandStory from "@/components/BrandStory";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustSignals />
      <ProblemSection />
      <Services />
      <HowItWorks />
      <Calculator />
      <CaseStudies />
      <Pricing />
      <Testimonials />
      <BrandStory />
      <FAQ />
      <CTASection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
```

**Why this works:**
- Each component is a `<section>` with its own `id` — navbar links scroll to them
- No props passed — each component pulls its own data from `constants.ts`
- Order here = order on page. Rearranging sections = moving lines.
- `page.tsx` is a Server Component (no `"use client"`) — each child component opts into client-side rendering individually

### Section Background Rhythm

```
Section              Background
──────────────────────────────────
Navbar               transparent → glass
Hero                 Dark (video + overlay)
Trust Signals        Light (white-50)
Problem              Dark (navy-950)
Services             Light (white-50)
How It Works         Dark (navy-950)
Calculator           Light (white-50)
Case Studies         Dark (navy-950)
Pricing              Light (white-50)
Testimonials         Dark (navy-950)
Brand Story          Light (white-50)
FAQ                  Dark (navy-950)
CTA                  Gradient (navy-950 → darker)
Footer               Darkest (navy-950 or #0A0F1A)
```

This alternating pattern creates visual rhythm. The eye naturally flows between sections without explicit dividers.

---

## 10. RESPONSIVE STRATEGY

### Breakpoint Behavior

| Component | Mobile (<768px) | Tablet (768-1024px) | Desktop (>1024px) |
|---|---|---|---|
| Navbar | Hamburger menu | Hamburger menu | Full horizontal nav |
| Hero | Stacked (text → cards), `text-4xl` | Stacked, `text-5xl` | Side-by-side 60/40, `text-7xl` |
| Trust stats | 1 column | 3 columns | 3 columns |
| Pain points | 1 column | 3 columns | 3 columns |
| Service tabs | Horizontal scroll | Wrap | Single row |
| Timeline | Vertical | Vertical | Horizontal |
| Calculator | Stacked (inputs → results) | Stacked | Side-by-side |
| Case studies | Full-width card, swipe | Full-width card | Full-width card |
| Pricing | 1 column, scroll | 2×2 grid | 4 columns |
| Testimonials | 1 card | 2 cards | 3 cards |
| Brand story | Stacked (text → image) | Side-by-side | Side-by-side |
| FAQ | Full-width | Max-width 768px | Max-width 768px centered |
| Footer | 1 column | 2×2 grid | 4 columns |

### Tailwind Responsive Pattern

```tsx
// Mobile-first: start small, enhance upward
<div className="
  grid
  grid-cols-1           /* Mobile: single column */
  md:grid-cols-2        /* Tablet: two columns */
  lg:grid-cols-3        /* Desktop: three columns */
  gap-6                 /* Consistent gap */
  md:gap-8              /* Slightly wider gap on tablet+ */
">
```

### Touch Targets

All interactive elements must be at least **48×48px** on mobile:

```tsx
// Buttons
<button className="min-h-[48px] min-w-[48px] px-6 py-3">

// Nav links in mobile menu
<a className="block py-4 text-lg">

// FAQ accordion items
<button className="w-full py-5 text-left">
```

---

## 11. PERFORMANCE & OPTIMIZATION

### Checklist

| Area | Action | Why |
|---|---|---|
| Images | Use Next.js `<Image>` component everywhere | Auto lazy-loading, WebP/AVIF conversion, responsive srcsets |
| Images | Set `priority` on hero fallback image only | Preloads LCP image, speeds up first paint |
| Video | Compress to < 5MB with `ffmpeg` | Large videos kill mobile load times |
| Video | Use `poster` attribute | Shows image while video downloads |
| Video | `preload="metadata"` | Only downloads video metadata initially, not the full file |
| Fonts | Already handled by `next/font` | Self-hosted, no Google Fonts request, no layout shift |
| Animations | Use `transform` and `opacity` only | These are GPU-accelerated. Animating `width`, `height`, `top` causes layout thrashing |
| Animations | Add `will-change: transform` to animated elements | Hints browser to pre-optimize |
| Bundle | Lucide icons are tree-shakeable | Import specific icons: `import { Zap } from "lucide-react"` — NOT `import * as Icons` |
| CSS | Tailwind purges unused classes at build | Final CSS is tiny (usually <20KB) |
| Components | Each section is a separate component | Next.js can code-split them. Below-fold sections load on demand |

### Image Optimization

```tsx
import Image from "next/image";

// Hero fallback (priority — loads immediately)
<Image
  src="/images/hero-fallback.jpg"
  alt="Solar panels on Lagos rooftop"
  fill
  priority
  className="object-cover"
/>

// Case study image (lazy — loads when scrolled into view)
<Image
  src={caseStudy.image}
  alt={caseStudy.title}
  width={800}
  height={500}
  className="object-cover rounded-2xl"
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."  // Tiny blurred placeholder
/>
```

### Video Compression

If the hero video is too large, compress it:

```bash
# Compress video to < 5MB, 720p, 24fps
ffmpeg -i input.mp4 -vcodec h264 -acodec aac -vf "scale=1280:720" -b:v 1M -r 24 hero-video.mp4
```

---

## 12. DEPLOYMENT

### Vercel (Recommended — Free)

```bash
# Option 1: Deploy via CLI
npm i -g vercel
vercel

# Option 2: Connect GitHub repo → auto-deploys on push
# 1. Push to GitHub
# 2. Go to vercel.com → Import Project → Select repo
# 3. Vercel auto-detects Next.js → deploys
```

**Vercel gives you:**
- HTTPS automatically
- Global CDN (fast everywhere)
- Preview deployments for every git branch
- Zero config for Next.js

### Custom Domain

1. Buy domain (e.g., `uwanaenergy.com`) — Namecheap, Google Domains, etc.
2. In Vercel dashboard → Settings → Domains → Add custom domain
3. Update DNS records as instructed
4. SSL certificate auto-provisioned

### Environment Variables

If you add analytics or external APIs later:

```bash
# In Vercel dashboard → Settings → Environment Variables
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

---

## 13. BUILD SCHEDULE

### Day 1 (6-8 hours): Foundation + Core Components

| Hours | Task |
|---|---|
| 0-1 | Project init, dependencies, folder structure, config files |
| 1-2 | `globals.css`, `layout.tsx`, `tailwind.config.ts` — full design system |
| 2-3 | `constants.ts` — all content data |
| 3-3.5 | `calculator.ts` — calculation engine |
| 3.5-4 | `useScrollAnimation.ts` + `useCounter.ts` — reusable hooks |
| 4-5 | `WhatsAppButton.tsx` + `Navbar.tsx` (with mobile menu) |
| 5-6.5 | `Hero.tsx` (video background + trust cards + animations) |
| 6.5-8 | `TrustSignals.tsx` + `ProblemSection.tsx` |

**End of Day 1:** Site loads with navbar, hero (video), trust section, problem section. You can see the visual direction and test all animations.

### Day 2 (6-8 hours): Middle Sections

| Hours | Task |
|---|---|
| 0-2 | `Services.tsx` (interactive tabs — most complex UI) |
| 2-3 | `HowItWorks.tsx` (timeline with SVG path draw) |
| 3-5.5 | `Calculator.tsx` (sliders, live calculation, results panel) |
| 5.5-7 | `CaseStudies.tsx` (carousel with before/after) |
| 7-8 | `Pricing.tsx` (4 cards + "Most Popular" badge) |

**End of Day 2:** Calculator works. Case studies carousel works. All interactive sections functional.

### Day 3 (4-6 hours): Final Sections + Polish

| Hours | Task |
|---|---|
| 0-1 | `Testimonials.tsx` (auto-scroll carousel) |
| 1-2.5 | `BrandStory.tsx` (alternating layout + differentiator cards) |
| 2.5-3 | `FAQ.tsx` (accordion) |
| 3-3.5 | `CTASection.tsx` + `Footer.tsx` |
| 3.5-4 | Assemble `page.tsx` — all sections in order |
| 4-5 | Responsive testing (resize browser, test mobile, fix breakpoints) |
| 5-6 | Polish — animation timing, spacing, hover effects, edge cases |

**End of Day 3:** Complete, responsive, polished website ready for review.

### Day 4 (2-3 hours): Assets + Deploy

| Hours | Task |
|---|---|
| 0-1 | Generate/add images (hero video, case study photos, about photos) |
| 1-1.5 | Add placeholder certification logos |
| 1.5-2 | SEO check (meta tags, OG image, heading hierarchy) |
| 2-2.5 | Build check (`npm run build` — fix any errors) |
| 2.5-3 | Deploy to Vercel |

**End of Day 4:** Live at `uwana-energy.vercel.app`. Ready for client review.

---

## QUICK REFERENCE CARD

```
Start dev server:     npm run dev          → http://localhost:3000
Build for production: npm run build        → catches all TypeScript errors
Deploy:               vercel               → pushes to production

Content changes:      src/lib/constants.ts → all text, testimonials, FAQ, pricing
Calculator changes:   src/lib/calculator.ts → savings math, system configs
Style changes:        tailwind.config.ts   → colors, fonts, animations
Global CSS:           src/app/globals.css  → base styles, utilities
Add a section:        src/components/X.tsx → then add <X /> to page.tsx
```

---

**This document + the Design Brief = everything needed to build the Uwana Energy website from an empty folder to a deployed production site. No questions necessary.**
