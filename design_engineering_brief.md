# UWANA ENERGY — Design Engineering Brief
### Native Labs · Template A: Solar Company · Premium Tier (Enterprise-Grade)

---

## THE JOB

Build a **high-conversion, enterprise-grade website** for **Uwana Energy**, a solar energy company in Lagos, Nigeria. This is not a brochure. It's a **sales machine** built to the standard of companies like Evotrex and Auxano Solar.

When a potential customer lands on this site, their first thought should be: *"These people are serious."* When they leave, they should have already tapped the WhatsApp button.

**Target quality:** Cinematic hero, purposeful motion design, real storytelling, interactive tools, trust-first visual hierarchy. Every section earns the next scroll.

---

## BRAND IDENTITY

| Field | Value |
|---|---|
| **Company** | Uwana Energy |
| **Tagline** | *"Power Your Home. Power Your Future."* |
| **Address** | 44 Bourdillon Rd, Ikoyi, Lagos 106104, Nigeria |
| **Phone/WhatsApp** | 09068550767 |
| **Experience** | 7 years · 50+ installations across Lagos |
| **Email** | hello@uwanaenergy.com |

**Brand Voice:**
- Confident but not arrogant
- Technical but accessible — a market woman and a CEO should both understand it
- Warm, human, Nigerian — not corporate-American
- Trustworthy — every word reduces doubt
- Urgent but not pushy — the energy crisis does the selling for us

**Brand Personality:** If Uwana Energy were a person, they'd be the reliable uncle who actually knows what he's doing — shows up on time, uses quality materials, doesn't overcharge you, and picks up the phone when you call.

---

## VISUAL DIRECTION

### Color System

| Token | Hex | Usage |
|---|---|---|
| `solar-amber` | `#F59E0B` | Primary — CTAs, highlights, accents, stat numbers |
| `solar-amber-dark` | `#D97706` | Hover states, active states, pressed buttons |
| `solar-amber-light` | `#FDE68A` | Soft glows, badge backgrounds, urgency text |
| `navy-950` | `#0F172A` | Primary dark background (hero, alternating sections) |
| `navy-900` | `#1E293B` | Card surfaces on dark backgrounds |
| `navy-800` | `#334155` | Borders, dividers on dark backgrounds |
| `white-50` | `#F8FAFC` | Light section backgrounds |
| `white-100` | `#F1F5F9` | Primary text on dark backgrounds |
| `slate-400` | `#94A3B8` | Secondary text, captions, subtle labels |
| `emerald-500` | `#10B981` | Positive metrics — savings, uptime, green stats |
| `red-500` | `#EF4444` | Negative contrast — diesel costs, outage hours, money lost |

**Gradient Signature:** Hero and CTA sections use a subtle radial gradient — `navy-950` center → slightly lighter edges, with a faint amber glow emanating from focal points (like the sun rising behind the headline).

### Typography

| Role | Font | Weight | Usage |
|---|---|---|---|
| Headlines | **Outfit** | 700, 800 | Section titles, hero text, stat numbers |
| Body | **Inter** | 400, 500 | Paragraphs, descriptions, FAQ answers |
| Labels | **Inter** | 600 | Buttons, nav links, badges, card titles |
| Accent | **Inter** | 300 italic | Testimonial quotes, subtle captions |

Load via Google Fonts (`next/font/google`). Use `font-display: swap`. No system font fallbacks visible to users.

### Spacing & Layout

- **Max content width:** 1280px, centered
- **Section padding:** `py-24` desktop · `py-16` mobile — generous breathing room
- **Card border-radius:** `rounded-2xl` (16px) — soft, modern, approachable
- **Card on dark bg:** `bg-navy-900` + `border border-navy-800` + `shadow-lg`
- **Card on light bg:** `bg-white` + `shadow-xl` + `border border-gray-100`

### Motion Design Philosophy

**Rule:** Nothing static. Nothing chaotic. The site should feel like it's *breathing* — alive, confident, unhurried. Every animation must have a purpose: reveal content, guide attention, or reinforce trust.

| Animation | Trigger | Duration | Easing |
|---|---|---|---|
| Fade up + translate Y (20px) | Scroll into viewport | 600ms | `easeOut` |
| Stagger children | Parent enters viewport | 100-150ms delay between children | `easeOut` |
| Counter (0 → N) | Stat enters viewport | 2000ms | `easeInOut` |
| Scale 0.95 → 1 | Card enters viewport | 500ms | `spring(stiffness: 400, damping: 10)` |
| Hover lift | Mouse enter card | 200ms | `easeOut` — translateY -8px + deeper shadow |
| CTA pulse glow | Idle on primary CTA | 2s loop | Subtle amber `box-shadow` pulse |
| Parallax | Scroll | Continuous | Background at 0.3x scroll speed |
| Slide in from left/right | Alternating sections | 600ms | `easeOut` |
| SVG path draw | Scroll to timeline section | 1500ms | `easeInOut` — uses `pathLength` |
| Checkmark draw | Trust point enters view | 400ms | `easeOut` — SVG stroke animation |

**Use Framer Motion** `useInView` + `motion.div` with `variants` for all scroll-triggered animations. No CSS-only animations for complex sequences.

---

## TECH STACK

| Layer | Choice |
|---|---|
| Framework | **Next.js 15** (App Router, `src/` directory) |
| Language | **TypeScript** (strict mode) |
| Styling | **Tailwind CSS v4** |
| Animations | **Framer Motion** |
| Icons | **Lucide React** |
| Fonts | **Google Fonts** via `next/font/google` — Inter + Outfit |
| Linting | ESLint (Next.js default config) |
| Deployment | **Vercel** |

---

## PAGE STRUCTURE — Section by Section

Single long-scroll landing page. Each section flows into the next. Alternating dark/light backgrounds create rhythm. **14 sections total.**

---

### 1. NAVBAR · `#nav`

**Background:** Transparent initially → glassmorphism (`bg-navy-950/80 backdrop-blur-xl`) after 100px scroll.

**Layout:**
```
[UWANA ENERGY]     [Home] [Services] [How It Works] [Calculator] [Projects] [About] [Contact]     [Get Free Quote →]
```

- **Logo:** "UWANA" in Outfit 800, white. "ENERGY" in `solar-amber`. Pure typography — no image logo. Optionally a small sun/bolt icon before the text.
- **Nav links:** Inter 500, `text-slate-300`. Hover: `text-white` + amber underline slides in from left.
- **CTA button:** `bg-solar-amber text-navy-950 font-semibold rounded-full px-6 py-2.5`. Hover: darkens to `solar-amber-dark`. Subtle shadow.
- **Mobile (< 768px):** Hamburger icon (3 lines → X on open). Full-screen overlay with centered links, dark background, staggered fade-in.
- **Position:** Fixed top, `z-50`.

---

### 2. HERO · `#hero` · Dark bg · Full viewport

**This is cinematic, not static.** Full-screen video background with overlaid content and floating trust cards.

#### Video Background

- **Duration:** 8-12 seconds, looped seamlessly
- **Content:** Cinematic footage — solar panels on rooftop at golden hour, installation process, sun rising behind panels, customer home powered by solar
- **Specs:** `.mp4` (H.264), compressed < 5MB, 1920×1080 minimum
- **Fallback:** Static image for `prefers-reduced-motion` users
- **Overlay:** `bg-black/50` gradient overlay for text readability (darker at left where text sits, lighter at right)

```tsx
<div className="relative min-h-screen overflow-hidden">
  <video
    autoPlay muted loop playsInline
    className="absolute inset-0 w-full h-full object-cover"
    poster="/images/hero-fallback.jpg"
  >
    <source src="/hero-video.mp4" type="video/mp4" />
  </video>
  <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
  <div className="relative z-10">{/* Content */}</div>
</div>
```

#### Content Layout — Split (60/40)

**LEFT SIDE (60%):**
```
⚡ TRUSTED BY 50+ LAGOS HOMES & BUSINESSES          ← eyebrow

Power Your Home.                                     ← headline line 1
Power Your Future.                                   ← headline line 2

Lagos's trusted solar energy partner. 7 years of     ← subheadline
reliable installations, premium panels, and ₦0
electricity bills. The generator era is over.

[Get Free Consultation]    [See Our Projects ↓]      ← CTAs
```

**RIGHT SIDE (40%) — Floating Trust Cards (3, stacked vertically):**
```
┌──────────────────┐
│   ⚡ 50+         │
│   Installations  │
│   Completed      │
└──────────────────┘
┌──────────────────┐
│   🕐 7+          │
│   Years of       │
│   Proven Results │
└──────────────────┘
┌──────────────────┐
│   💰 ₦0          │
│   Average Monthly│
│   Electricity    │
└──────────────────┘
```

**Styling details:**
- **Eyebrow:** `text-solar-amber text-sm font-semibold tracking-widest uppercase` — fades in first
- **Headline:** `text-5xl md:text-7xl font-extrabold text-white leading-tight` — each line fades up sequentially (200ms stagger). The word **"Future"** has a subtle amber gradient text fill (`bg-gradient-to-r from-solar-amber to-solar-amber-light bg-clip-text text-transparent`)
- **Subheadline:** `text-lg md:text-xl text-slate-300 max-w-2xl` — fades in 400ms after headline
- **Primary CTA:** Large, amber, `rounded-full`, `px-8 py-4`, subtle pulse glow animation. `→` arrow slides right on hover.
- **Secondary CTA:** Ghost/outline button — white border, `hover:bg-white/10`.
- **Trust cards:** `bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6`. Numbers in `text-3xl font-extrabold text-solar-amber`, labels in `text-white/80 text-sm`. Counter-animate numbers on appear. Stagger 150ms. Hover: scale 1.05 + glow.
- **Scroll indicator:** Animated bouncing chevron at bottom center. Fades out after first scroll.

---

### 3. TRUST SIGNALS · `#trust` · Light bg (`white-50`)

**Dedicated trust section immediately after hero.** Premium-only. This is the first thing they see after scrolling — instant credibility before they even read about services.

**Headline:** `"Why 50+ Lagos Families Trust Uwana"`

**Layout: 3 rows**

**Row 1 — Stat Trio (3 large cards, equal width):**

| Card 1 | Card 2 | Card 3 |
|---|---|---|
| ⚡ (amber icon, 32px) | 🏢 | 📊 |
| **50+** | **7+** | **98%** |
| Systems Installed | Years Experience | System Uptime |

- Numbers: `text-solar-amber text-5xl font-extrabold Outfit` — counter-animate from 0 when in view
- Labels: `text-slate-600 text-sm font-medium`
- Cards: `bg-white rounded-2xl p-8 shadow-lg border border-gray-100` — hover: lift + deeper shadow

**Row 2 — Trust Points (5 checkmarks, 2-column layout):**

| ✓ IEC Certified Panels — International quality standard |
| ✓ 25-Year Manufacturer Warranty — Your investment is protected |
| ✓ Same-Day Local Support — We're in Ikoyi, not overseas |
| ✓ Direct Manufacturer Partnerships — No middlemen, no markup |
| ✓ Zero Hidden Costs — The quote is the price |

- Checkmarks: `text-emerald-500` — animate with SVG stroke "draw" effect on scroll
- Text: `text-slate-700 text-base`

**Row 3 — Certification Logos:**
- Horizontal row: IEC, TUV Rheinland, REA, BOI logos (placeholders — client fills real ones)
- Default: grayscale (`filter: grayscale(1) opacity(0.6)`) → color on hover
- `max-h-12` per logo, spacing `gap-12`
- Tooltip on hover showing what each certification means
- Fade in sequentially on scroll

---

### 4. THE PROBLEM · `#problem` · Dark bg

**Purpose:** Agitate the pain. Make the reader feel the cost of *not* having solar.

**Headline:** `"Still Burning Money on Diesel?"` · `text-4xl font-extrabold text-white`
**Subheadline:** *"Every month without solar is money wasted. Here's what it's costing you."* · `text-slate-400`

**3-column grid of pain cards:**

| Card 1 | Card 2 | Card 3 |
|---|---|---|
| 🔥 | ⏱️ | 📉 |
| **₦150k+/month** | **4-6 hours daily** | **₦1.8M+/year** |
| Spent on diesel & generator maintenance | Lost to power outages — productivity, comfort, peace of mind | Thrown away on fuel that could be invested in your future |

- Numbers: `text-red-500 font-extrabold text-3xl` — the villain numbers. Counter-animate.
- Icons: Large (48px), `text-red-400`
- Cards: `bg-navy-900 border border-navy-800 rounded-2xl p-8` — hover: border turns `red-500/30`
- Stagger children 100ms

**Transition line below cards:**

> *"What if you could eliminate all of this — permanently?"*

- `text-slate-400 text-lg italic text-center` with animated arrow pointing down

---

### 5. SERVICES · `#services` · Light bg

**Not static cards — an interactive tier comparison toggle.**

**Headline:** `"Solar Solutions For Every Need"`
**Subheadline:** *"Whether it's your home, your office, or your factory — we design, install, and maintain the perfect system."*

#### Interactive Package Toggle

**Tab buttons across the top:**
```
[Residential]    [Commercial]    [Industrial]    [Battery Storage]    [Maintenance]
```

- Active tab: `bg-solar-amber text-navy-950 font-semibold rounded-lg` + slight scale
- Inactive tab: `bg-transparent border-2 border-solar-amber/30 text-navy-950 rounded-lg`
- Smooth transition between tabs with `AnimatePresence`

**Content per tab (animated swap):**

**Residential Tab:**
```
┌───────────────────────────────────────────────────────────────────┐
│                                                                   │
│  🏠 Residential Solar                                            │
│                                                                   │
│  Power your home with clean, reliable energy. No more generator  │
│  noise. No more fuel runs. Just quiet, consistent power —        │
│  morning to night.                                                │
│                                                                   │
│  System sizes: 1.5kVA – 10kVA                                    │
│  Best for: Apartments, duplexes, family homes                    │
│  Typical savings: ₦100k – ₦300k/month                           │
│                                                                   │
│  What's Included:                                                │
│  ✓ Free site survey & energy audit                               │
│  ✓ Tier-1 monocrystalline panels                                │
│  ✓ Hybrid inverter                                               │
│  ✓ Lithium battery storage                                       │
│  ✓ Professional installation (2-3 days)                          │
│  ✓ System commissioning & testing                                │
│  ✓ Usage training for your household                             │
│  ✓ 25-year panel warranty                                        │
│  ✓ Smart monitoring app                                          │
│                                                                   │
│  [Get Free Home Assessment →]                                     │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
```

**Commercial Tab:**
- Icon: 🏢
- *"Keep your business running 24/7. Eliminate downtime, cut overhead, and impress clients with a modern, sustainable office."*
- System sizes: 10kVA – 50kVA
- Best for: Offices, retail stores, restaurants, hotels
- Additional includes: Dedicated account manager, priority support, energy monitoring dashboard

**Industrial Tab:**
- Icon: 🏭
- *"Heavy-duty power for heavy-duty operations. Custom-engineered systems for warehouses, factories, and large facilities."*
- System sizes: 50kVA – 500kVA+
- Best for: Factories, warehouses, estates, institutions
- Additional: Custom engineering, phased installation, ROI analysis

**Battery Storage Tab:**
- Icon: 🔋
- *"Store excess solar energy for nighttime use. Full backup during grid outages. Sleep soundly."*
- Options: 5kWh, 10kWh, 20kWh, custom battery banks
- Compatible with existing solar installations

**Maintenance Tab:**
- Icon: 🔧
- *"Annual inspections, panel cleaning, inverter checks, 24/7 monitoring. We keep your system at peak performance — for 25 years."*
- Plans: Basic (annual checkup) · Standard (quarterly) · Premium (monthly + priority)

**Animation:** Content card swaps with `AnimatePresence mode="wait"` — exit slides left, enter slides from right. Checkmarks stagger in.

---

### 6. HOW IT WORKS · `#how-it-works` · Dark bg

**Headline:** `"From First Call to Full Power in 4 Simple Steps"`

**Horizontal timeline (desktop) / Vertical (mobile):**

```
   ①─────────────②─────────────③─────────────④
   
  📞             📐             🔨             ☀️
Free            Custom         Professional    24/7
Consultation    Design         Installation    Monitoring

"We visit your   "Our engineers   "Certified team   "Real-time app
property, assess  design a system  installs in 2-5   monitoring, annual
your energy       tailored to your days. Clean,      maintenance, and
needs, and give   roof, budget,    professional,     priority support.
you a transparent and energy goals. zero stress."    We're always a
quote. No         You approve                        call away."
obligations."     before we start."
```

- **Step numbers:** Large circles (`w-16 h-16`) with `bg-solar-amber text-navy-950 font-extrabold text-xl rounded-full`
- **Connecting line:** Animated SVG path — draws itself as section scrolls into view using Framer Motion `pathLength`. Line color: `solar-amber/30`, animated portion: `solar-amber`.
- **Icons:** `text-solar-amber text-3xl`
- **Step titles:** `text-xl font-bold text-white`
- **Step descriptions:** `text-slate-400 text-base leading-relaxed`
- **CTA below:** `"Start Your Solar Journey Today"` → WhatsApp

```tsx
// Animated connecting line
const pathLength = useMotionValue(0);
const { scrollYProgress } = useScroll({ target: sectionRef });

useMotionValueEvent(scrollYProgress, "latest", (v) => {
  pathLength.set(v * 1.5); // Draws as user scrolls through section
});

<motion.path
  d="M 50,0 L 250,0 L 450,0 L 650,0"
  stroke="#F59E0B"
  strokeWidth="3"
  fill="none"
  style={{ pathLength }}
/>
```

---

### 7. ENERGY SAVINGS CALCULATOR · `#calculator` · Light bg

**The money section.** Interactive tool that makes visitors go *"wait, I'm spending HOW much?"* and tap WhatsApp immediately.

**Headline:** `"How Much Could You Save With Solar?"`
**Subheadline:** *"Enter your current energy costs. See your savings in real time."*

**Layout:** Two columns on desktop (inputs left, results right). Stacks on mobile.

#### LEFT COLUMN — Inputs

```
Monthly Electricity Bill (₦)
[━━━━━━━━━━━●━━━━━━] ₦45,000
Slider: ₦10,000 – ₦500,000 · step ₦10,000

Monthly Generator/Fuel Cost (₦)
[━━━━━━━━━━━━━━●━━━] ₦80,000
Slider: ₦0 – ₦500,000 · step ₦10,000

Property Type
(●) Residential  ( ) Commercial  ( ) Industrial

Backup Preference
(●) Full backup (day + night)
( ) Partial backup (lights + essentials)
( ) Daytime only (no battery)

Budget Range
( ) Under ₦5M  (●) ₦5M – ₦10M  ( ) ₦10M+
```

- **Sliders:** Custom styled — track: `bg-gray-200`, filled portion: `bg-solar-amber`, thumb: glowing amber circle with shadow
- **Input fields:** Also accept direct number typing (formatted with commas)
- **Radio buttons:** Custom — amber fill, smooth transition

#### RIGHT COLUMN — Results

```
┌─────────────────────────────────────┐
│  YOUR ESTIMATED SAVINGS             │
│                                     │
│  Monthly Savings                    │
│  ₦ 95,000                         │  ← emerald-500, text-5xl, counter animation
│                                     │
│  ┌──────────┐  ┌──────────┐        │
│  │ Annual   │  │ 5-Year   │        │
│  │ ₦1.14M   │  │ ₦5.7M    │        │
│  └──────────┘  └──────────┘        │
│                                     │
│  RECOMMENDED SYSTEM                 │
│  5kVA Hybrid + 10kWh Battery       │
│                                     │
│  COST BREAKDOWN                     │
│  Solar panels      ₦3,200,000      │
│  Hybrid inverter   ₦1,500,000      │
│  Battery storage   ₦2,500,000      │
│  Installation      ₦800,000        │
│  Wiring & materials ₦300,000       │
│  ────────────────────────────       │
│  TOTAL             ₦8,300,000      │
│                                     │
│  Payback period: 3.9 years         │
│  25-year savings: ₦28.5M+         │  ← emerald, with ↑ icon
│                                     │
│  [Get Your Exact Quote →]          │  ← amber CTA
│                                     │
└─────────────────────────────────────┘
```

- Results card: `bg-white border-2 border-solar-amber/20 rounded-2xl p-8 shadow-2xl`
- Monthly savings: `text-emerald-500 text-5xl font-extrabold Outfit` — counter-animates on every input change
- Cost breakdown: Clean table layout, `text-slate-700`, total row: `font-bold text-navy-950`
- Payback period: `text-slate-600` with small clock icon
- 25-year savings: `text-emerald-500 font-bold` with upward arrow
- **CTA button** opens WhatsApp with pre-filled:
  ```
  Hi! I used the Uwana Energy calculator. I currently spend about ₦[X] on electricity and ₦[Y] on fuel monthly. My property type is [type]. The calculator recommended a [system]. I'd like a free consultation. Thank you!
  ```
- Updates instantly as user changes any input. Numbers transition smoothly (not snap).

**Calculation logic:**
- Monthly savings = `(electricityBill + fuelCost) × 0.75`
- System cost = property type multiplier × usage tier (lookup table)
- Payback = `systemCost / (monthlySavings × 12)`
- 5-year savings = `(monthlySavings × 60) - systemCost`
- 25-year savings = `monthlySavings × 300` (assumes panel lifespan)

**Disclaimer (small text):** *"Estimates based on average Lagos solar irradiance (4.5–5.5 kWh/m²/day). Actual savings depend on system size, roof orientation, and usage patterns. Get a free consultation for your exact quote."*

---

### 8. CASE STUDIES · `#projects` · Dark bg

**Not a static grid — a carousel/slider with smooth transitions showing before-after stories.**

**Headline:** `"Our Work Speaks For Itself"`
**Subheadline:** *"Real installations. Real results. Real Lagos homes and businesses."*

**Filter tabs:** `[All]  [Residential]  [Commercial]` — active tab has amber underline.

**Carousel — one card visible at a time, prev/next navigation:**

```
                    [← Previous]                    [Next →]

┌──────────────────────────────────────────────────────────────┐
│                                                              │
│  [PROJECT IMAGE — full width, 40% height of card]            │
│                                                              │
│  ─── THE ADEYEMI RESIDENCE · Ikoyi ──────────────────       │
│  Tags: [Residential] [5kW System]                            │
│                                                              │
│  ┌── BEFORE ──────────┐  ┌── AFTER (With Solar) ──────────┐ │
│  │ 💰 ₦155,000/month  │  │ 💰 ₦0/month                   │ │
│  │ ⛽ ₦120k fuel      │  │ ⛽ ₦0 fuel                     │ │
│  │ ⚡ 40% uptime      │  │ ⚡ 99% uptime                  │ │
│  │ 😤 Daily outages   │  │ 😊 Zero outages                │ │
│  └────────────────────┘  └─────────────────────────────────┘ │
│                                                              │
│  System: 5kW Solar + 10kWh LiFePO4 Battery                  │
│  ROI: Paid back in 18 months                                 │
│                                                              │
│  "We haven't bought diesel since Uwana installed our         │
│   system. Best investment we've made."                       │
│   — Tunde Adeyemi, Homeowner                                │
│                                                              │
│  [Read Full Story →]                                         │
│                                                              │
└──────────────────────────────────────────────────────────────┘

                         ● ○ ○    (navigation dots)
```

**Three case studies:**

**1. The Adeyemi Residence · Ikoyi**
- System: 5kW Solar + 10kWh Lithium Battery
- Before: ₦155k/month (₦35k PHCN + ₦120k diesel), 40% uptime
- After: ₦0/month, 99% uptime, generator retired
- Payback: 18 months
- Quote: *"We haven't bought diesel since Uwana installed our system. The ROI paid for itself in under 2 years."*

**2. TechHub360 Office · Yaba**
- System: 15kW Solar + 30kWh Battery Bank
- Before: ₦280k/month fuel, 4-5 hours daily downtime, 40-seat office losing productivity
- After: 24/7 uninterrupted power, ₦0 fuel, 40% productivity increase
- Payback: 2.5 years
- Quote: *"Our productivity went up 40% just from having consistent power. Uwana literally changed how we work."*

**3. Grandview Estate · Lekki**
- System: 10kW Solar + 20kWh Battery + Smart Monitoring per unit
- Before: Communal generator costing ₦500k+/month shared, constant disputes
- After: Individual solar per unit, estate generator retired, survives 3-day grid outages
- Payback: 3 years
- Quote: *"Every unit in the estate now has independent power. No more generator politics."*

**Carousel animation:**
```tsx
<AnimatePresence mode="wait">
  <motion.div
    key={currentIndex}
    initial={{ opacity: 0, x: 100 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -100 }}
    transition={{ duration: 0.5, ease: "easeInOut" }}
  >
    {/* Case study card */}
  </motion.div>
</AnimatePresence>
```

- Before/After columns: Red-tinted left (`bg-red-500/5 border-l-4 border-red-500`) vs green-tinted right (`bg-emerald-500/5 border-l-4 border-emerald-500`)
- Metrics counter-animate when card appears
- Auto-advance every 8 seconds, pause on hover
- Swipe gestures on mobile (Framer Motion drag)

---

### 9. PRICING · `#pricing` · Light bg

**Headline:** `"Simple, Transparent Pricing"`
**Subheadline:** *"No hidden costs. No surprises. Choose the package that fits your needs."*

**4 pricing cards in a row (3 main + 1 enterprise):**

| | Essential | Comfort ⭐ MOST POPULAR | Power | Enterprise |
|---|---|---|---|---|
| **Price** | ₦2.5M – ₦3.5M | ₦4.5M – ₦6M | ₦8M – ₦12M | Custom Quote |
| **System** | 3.5kW + 5kWh Battery | 5kW + 10kWh Battery | 10kW + 20kWh Battery | 25kW+ Custom |
| **Best For** | Small apartments, 1-2 bed | Duplexes, 3-4 bed homes | Large homes, small offices | Offices, factories, estates |
| **Powers** | Lights, fans, TV, fridge | + AC (1-2 units), washer | Whole home, multiple ACs | Entire facility |
| **Backup** | 6-8 hours | 10-14 hours | 18-24 hours | Custom |
| **Warranty** | 10yr panels, 5yr battery | 25yr panels, 10yr battery | 25yr panels, 10yr battery | 25yr panels, 10yr battery |
| **Monitoring** | Basic | Smart app | Smart app + 24/7 support | Dedicated account manager |
| **CTA** | Get Started | Get Started | Get Started | Contact Us |

- **"Comfort" highlighted:** `border-2 border-solar-amber`, slight scale (1.03), "MOST POPULAR" badge with animated shine effect at top
- Cards: `bg-white rounded-2xl p-8 shadow-lg` — hover: lift + shadow deepen
- Checkmarks stagger in on scroll
- All CTAs → WhatsApp with package name pre-filled
- **Below grid:** *"All packages include: Free site survey · Professional installation · System commissioning · Usage training · Warranty documentation"*
- **Payment note:** *"💳 Flexible payment plans available. Pay 60% upfront, 40% after installation."* — `text-slate-600`

---

### 10. TESTIMONIALS · `#testimonials` · Dark bg

**Headline:** `"Trusted by Homes & Businesses Across Lagos"`

**Auto-scrolling carousel** (5s interval). Pause on hover. Manual prev/next arrows + navigation dots.

**5 testimonial cards:**

| # | Quote | Name | Title | Location | Stars |
|---|---|---|---|---|---|
| 1 | "We were spending ₦180k monthly on diesel alone. Uwana installed a 10kW system and now our electricity bill is literally zero. Best investment we've made." | Chidi Okafor | Homeowner | Lekki Phase 1 | ★★★★★ |
| 2 | "I was skeptical at first — I've heard too many solar horror stories in this Lagos. But Uwana used quality panels and the system has been running perfectly for 3 years now. No regrets." | Amina Bello | Business Owner | Victoria Island | ★★★★★ |
| 3 | "The installation took just 3 days. Three days! And the team was so professional. They even trained my gateman on basic monitoring." | Tunde Adeyemi | Homeowner | Ikoyi | ★★★★★ |
| 4 | "Our office was losing 4-5 hours of productivity daily to power cuts. Since Uwana installed our system, we haven't touched our generator in 8 months." | Ngozi Eze | MD, Tech Startup | Yaba | ★★★★★ |
| 5 | "What convinced me was their after-sales support. They actually pick up when you call. In Nigeria! That alone is worth it." | Bayo Fashola | Property Developer | Lekki | ★★★★★ |

**Card layout:**
```
┌─────────────────────────────────────────────┐
│  ❝                                          │  ← decorative quote mark, solar-amber, opacity 15%, text-8xl
│                                             │
│  "We were spending ₦180k monthly on diesel  │  ← text-lg italic text-slate-300 leading-relaxed
│  alone. Uwana installed a 10kW system and   │
│  now our electricity bill is literally zero. │
│  Best investment we've made."               │
│                                             │
│  ┌────┐  Chidi Okafor                       │  ← avatar (initials in amber circle) + name (font-bold text-white)
│  │ CO │  Homeowner                          │  ← text-slate-400
│  └────┘  📍 Lekki Phase 1                   │  ← text-slate-500 text-sm
│          ★★★★★                              │  ← text-solar-amber
│                                             │
└─────────────────────────────────────────────┘
```

- Cards: `bg-navy-900 border border-navy-800 rounded-2xl p-8`
- Carousel: Show 1 card on mobile, 2 on tablet, 3 on desktop (partial visibility of next card creates peek effect)
- Transition: Smooth horizontal slide

---

### 11. BRAND STORY · `#about` · Light bg

**Full-screen narrative section with alternating text/image layout.** This is where premium differs from professional — a real story, not a blurb.

**Layout: 3 alternating rows (zigzag):**

**Row 1 — Origin (text left, image right):**
```
LEFT:                                    RIGHT:
"How We Started"                         [IMAGE: Founder/team at early
                                          installation site]
For 7 years, Uwana Energy has been
solving Lagos's biggest problem — power.

We started because we were tired of the
same thing every Lagosian is tired of:
generator fumes at 2am, PHCN bills for
power we never received, and the constant
anxiety of "will there be light today?"

So we decided to fix it. Not with another
generator. Not with "I-better-pass-my-
neighbor." With real, lasting, premium
solar energy systems that actually work.
```

**Row 2 — Promise (image left, text right):**
```
LEFT:                                    RIGHT:
[IMAGE: Close-up of Tier-1 panel         "Our Promise"
 being installed on Lagos rooftop]
                                         Every panel we install is Tier-1.
                                         Every battery is lithium. Every wire,
                                         every inverter, every mount — quality.

                                         Because we've seen what happens when
                                         people cut corners with solar, and we
                                         refuse to be that company.

                                         50+ installations later, our clients
                                         don't call us vendors. They call us
                                         partners.
```

**Row 3 — Differentiators (full width, 6 cards in 2×3 grid):**

| Icon | Title | Description |
|---|---|---|
| 🔧 | End-to-End Service | From survey to installation to maintenance — one team, no subcontractors, no excuses |
| 💰 | Flexible Payment | 60/40 split, installment plans, and financing options. Solar shouldn't break the bank |
| 🏗️ | Tier-1 Panels Only | No cheap imports. No panels that degrade after 2 years. Only internationally certified equipment |
| 📞 | 24/7 Real Support | Call us at 2am. We'll answer. Real humans, not robots, not "leave a message" |
| 📍 | Lagos-Based | We're your neighbors. Ikoyi office, Lagos team, local understanding |
| ⚡ | Built for Nigeria | Systems engineered for 45°C heat, harmattan dust, and heavy rain. Not European weather specs |

- Cards: `bg-white rounded-xl p-6 border border-gray-100 shadow-md`
- Icons: `text-solar-amber text-2xl`
- Each row animates in on scroll — text slides from its side, image fades in with slight parallax (moves slower than scroll)
- Images have `rounded-2xl overflow-hidden shadow-2xl` treatment

---

### 12. FAQ · `#faq` · Dark bg

**Headline:** `"Frequently Asked Questions"`
**Subheadline:** *"Everything you need to know about going solar in Lagos."*

**Accordion** — one item open at a time. Active: amber left border. Smooth height animation (Framer Motion `AnimatePresence` + `motion.div` with layout animation).

| Question | Answer |
|---|---|
| How much does solar installation cost in Lagos? | Our packages range from ₦2.5M for a basic apartment system to ₦12M+ for large homes and offices. The exact cost depends on your energy needs, roof size, and battery requirements. We offer a free site survey to give you an accurate quote — no obligations. |
| How long does installation take? | Most residential installations take 2-3 days. Commercial systems take 3-7 days depending on size. We handle everything — permits, mounting, wiring, commissioning, and testing. You don't lift a finger. |
| What happens during rainy season? | Solar panels work with light, not direct sunlight. They still generate 50-70% capacity on cloudy days. Plus, your battery stores excess energy from sunny days. Our systems are designed for Lagos weather — rain, heat, and all. |
| Do you offer financing or payment plans? | Yes. Standard: 60% upfront, 40% after installation. For larger systems, we offer monthly installments up to 12 months. Contact us to discuss the best option for your budget. |
| What's the warranty on panels and batteries? | Panels: 25-year manufacturer warranty (Tier-1 brands). Batteries: 5-10 years depending on package. Inverters: 5-10 years. We also provide a 2-year workmanship warranty on installation. |
| Can solar power my entire home including AC? | Absolutely. Our Comfort and Power packages run AC, washing machines, water heaters, and all appliances. During your free consultation, we calculate your exact load and design a system that covers everything. |
| What maintenance is required? | Minimal. We recommend annual panel cleaning (we offer this service). Our smart monitoring alerts us if anything needs attention. Most clients go years without issues. We do annual health checks as part of support packages. |
| How do I get started? | Tap the WhatsApp button or call 09068550767. We schedule a free site survey within 48 hours, assess your needs, and give you a transparent quote. No pressure, no obligations. If you're happy, installation starts within 1-2 weeks. |

- Question: `text-lg font-semibold text-white` + chevron icon (rotates 180° on open, `transition: 300ms`)
- Answer: `text-slate-400 text-base leading-relaxed` — slides down smoothly
- Active item: `border-l-4 border-solar-amber bg-navy-900/50 rounded-r-xl`
- Hover (closed): `bg-navy-900/30`

---

### 13. FINAL CTA · `#cta` · Gradient bg (navy-950 → darker, with amber glow)

**The closer.** This section converts the people who scrolled all the way down.

```
                         ⚡                           ← floating sun/bolt icon, amber, subtle up-down animation

              Ready to Cut Your Energy
                  Costs by 80%?                       ← text-4xl md:text-6xl font-extrabold text-white
                                                        "80%" in solar-amber

        Join 50+ Lagos homes and businesses           ← text-xl text-slate-300
           already saving with Uwana Energy.

     ✓ Zero electricity bills                         ← emerald checkmarks, stagger in
     ✓ Reliable backup power
     ✓ Peace of mind (25-year warranty)

     How it starts:                                   ← mini timeline, 4 steps inline
     1️⃣ Free site survey → 2️⃣ Custom quote →
     3️⃣ Install in 3-5 days → 4️⃣ 25 years of savings

     🎁 Free monitoring system for the first          ← solar-amber-light, creates urgency
        10 customers this month

  [Book Free Consultation on WhatsApp]                ← large amber button, WhatsApp icon, pulse glow
  [or Call 09068550767]                               ← white outline button, phone icon

     No credit card. No pressure. Just info.          ← text-slate-500 text-sm
```

- Background: Radial gradient — `navy-950` center → `black` edges, with faint amber glow from top
- Checkmarks: `text-emerald-400` — animate in with SVG draw effect
- Steps: `text-slate-400` with number badges in small amber circles
- Urgency line: `text-solar-amber-light font-medium` — subtle pulse animation
- Buttons: Side-by-side on desktop, stacked on mobile. Min height 56px, touch-friendly

---

### 14. FOOTER · `#footer` · Darkest bg (`navy-950` or `#0A0F1A`)

**4-column layout (desktop) → 2-column (tablet) → single column (mobile):**

| Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|
| **UWANA ENERGY** | **Quick Links** | **Services** | **Contact Us** |
| *Power Your Home. Power Your Future.* | Home | Residential Solar | 📍 44 Bourdillon Rd, Ikoyi |
| | Services | Commercial Solar | 📞 09068550767 |
| | How It Works | Industrial Solar | 📧 hello@uwanaenergy.com |
| | Calculator | Battery Storage | |
| | Projects | Maintenance | [WhatsApp] [Instagram] [LinkedIn] [Twitter] |
| | About | | |
| | FAQ | | |

**Bottom bar:**
```
─────────────────────────────────────────────────────────────────
© 2026 Uwana Energy. All rights reserved.       Website by Native Labs
```

- Logo repeat in Outfit 700, white + amber
- Links: `text-slate-500 hover:text-white transition`
- Social icons: `text-slate-500 hover:text-solar-amber`, 24px
- Divider: `border-t border-navy-800`
- "Native Labs" links to nativelabs.co — subtle, `text-slate-600 hover:text-slate-400`
- Bottom bar text: `text-slate-600 text-sm`

---

### 15. FLOATING WHATSAPP BUTTON · Always visible

- **Position:** Fixed `bottom-6 right-6`, `z-50`
- **Shape:** Circle, 56px, `bg-[#25D366]`, white WhatsApp icon (24px)
- **Shadow:** `shadow-2xl`
- **Hover:** Scale 1.1, subtle bounce
- **Pulse:** Green glow ring expanding outward every 3s (CSS keyframes)
- **Tooltip on hover:** `"Chat with us"` — small dark tooltip above
- **On click:** `https://wa.me/2349068550767?text=Hi!%20I'd%20like%20to%20learn%20more%20about%20Uwana%20Energy%20solar%20solutions.`
- **Mobile:** Slightly smaller (48px), position `bottom-4 right-4`

---

## RESPONSIVE BREAKPOINTS

| Breakpoint | Adjustments |
|---|---|
| `≥1280px` (xl) | Full desktop — max columns, hero split 60/40, 4 pricing cards |
| `≥1024px` (lg) | Slight padding reduction, same grids |
| `≥768px` (md) | 2-column grids, hero text centered with trust cards below, calculator stacks, pricing 2×2 |
| `<768px` (mobile) | Single column, hamburger nav, full-width cards, vertical timeline, 48px min tap targets, video hero with centered text overlay |

**Design mobile-first.** Start at 375px, enhance upward.

**Special mobile considerations:**
- Hero video: May need lower-res version or poster fallback for slower connections
- Calculator: Full-width sliders, results card below inputs
- Pricing cards: Horizontal scroll or vertical stack with "MOST POPULAR" pinned top
- Testimonials: 1 card at a time, swipe gesture enabled

---

## SEO & META

```html
<title>Uwana Energy — Solar Installation & Battery Storage in Lagos, Nigeria</title>
<meta name="description" content="Lagos's trusted solar energy company. 7+ years, 50+ installations. Residential, commercial & industrial solar panels + battery storage. Get a free quote today." />
<meta name="keywords" content="solar energy Lagos, solar panel installation Nigeria, solar company Ikoyi, battery storage Lagos, renewable energy Nigeria, solar power system" />

<meta property="og:title" content="Uwana Energy — Power Your Home. Power Your Future." />
<meta property="og:description" content="Eliminate electricity bills with premium solar installation. 50+ Lagos homes and businesses trust Uwana Energy." />
<meta property="og:image" content="/og-image.jpg" />
<meta property="og:type" content="website" />
```

---

## PERFORMANCE TARGETS

| Metric | Target |
|---|---|
| Lighthouse Performance | 90+ |
| First Contentful Paint | < 1.5s |
| Largest Contentful Paint | < 2.5s |
| Cumulative Layout Shift | < 0.1 |
| Hero video load | < 1s (compressed, lazy poster) |

- All images: Next.js `<Image>` with lazy loading + blur placeholder
- Fonts: Preloaded via `next/font`, `font-display: swap`
- Animations: GPU-accelerated transforms only (`transform`, `opacity`)
- Video: `preload="metadata"`, poster image loads first
- Bundle: Code-split per section if needed

---

## IMAGERY REQUIREMENTS

**Must-have for Premium tier:**

| # | Asset | Notes |
|---|---|---|
| 1 | Hero video (8-12s loop) | Solar panels + installation + golden hour. Stock acceptable if high quality. Compress < 5MB |
| 2 | 10+ installation photos | Before, during, after shots. Real rooftops, real panels, real Lagos |
| 3 | 5 customer testimonial photos | Or use initials-in-circle avatars as placeholder |
| 4 | 3-5 team/founder photos | At installation sites, in office, authentic/casual |
| 5 | Certification logos | IEC, TUV, REA, partnerships — SVG or PNG @2x. Placeholder slots if pending |
| 6 | OG image | 1200×630, branded, for social sharing |

**If real photos unavailable:** Generate high-quality images using AI image generation or use premium stock (Unsplash/Pexels — solar-specific).

---

## PROJECT STRUCTURE

```
uwana-energy/
├── public/
│   ├── images/                     # All generated/real images
│   ├── videos/
│   │   └── hero-video.mp4         # Compressed hero background video
│   ├── logos/                      # Certification & partner logos
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root layout (fonts, metadata, analytics)
│   │   ├── page.tsx               # Home page (assembles all sections)
│   │   └── globals.css            # Tailwind imports + custom styles
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx               # Video background hero
│   │   ├── TrustSignals.tsx       # Dedicated trust section
│   │   ├── ProblemSection.tsx
│   │   ├── Services.tsx           # Interactive tab toggle
│   │   ├── HowItWorks.tsx         # Animated timeline
│   │   ├── Calculator.tsx         # Advanced calculator
│   │   ├── CaseStudies.tsx        # Carousel with before/after
│   │   ├── Pricing.tsx            # 4-tier cards
│   │   ├── Testimonials.tsx       # Auto-scroll carousel
│   │   ├── BrandStory.tsx         # Full narrative section
│   │   ├── FAQ.tsx                # Accordion
│   │   ├── CTASection.tsx         # Final conversion push
│   │   ├── Footer.tsx
│   │   └── WhatsAppButton.tsx     # Floating button
│   ├── lib/
│   │   ├── constants.ts           # All company data, content, testimonials
│   │   └── calculator.ts          # Savings calculation engine
│   └── hooks/
│       ├── useScrollAnimation.ts  # Reusable scroll-trigger hook
│       └── useCounter.ts          # Animated number counter hook
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## WHAT SUCCESS LOOKS LIKE

A potential customer — Funke, she runs a bakery in Lekki — finds this site on Google. The video hero grabs her attention. She sees "50+ installations" and thinks *"okay, these people are real."* She scrolls past the pain section and feels called out — she spent ₦200k on diesel last month. She plays with the calculator and sees she could save ₦1.8M/year. She swipes through the case studies and sees a business owner in Yaba with the same problem, now paying ₦0. She reads the testimonials — someone in her area. She taps WhatsApp, sends the pre-filled message, and books a consultation.

**That's the site doing its job. Build for Funke.**
