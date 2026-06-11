// ============================================================
// COMPANY INFO
// ============================================================
export const COMPANY = {
  name: "Uwana Energy",
  tagline: "Engineered Solar Solutions.",
  address: "44 Bourdillon Rd, Ikoyi, Lagos 106104, Nigeria",
  phone: "09068550767",
  phoneIntl: "+2349068550767",
  whatsappNumber: "2349068550767",
  email: "hello@uwanaenergy.com",
  yearsInBusiness: 7,
  installationsCompleted: 50,
  uptimePercent: 98,
  whatsappDefaultMessage:
    "Hello. I would like to inquire about Uwana Energy's solar solutions.",
} as const;

// ============================================================
// NAVIGATION LINKS
// ============================================================
export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Methodology", href: "#how-it-works" },
  { label: "Analysis", href: "#calculator" },
  { label: "Projects", href: "#projects" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
] as const;

// ============================================================
// TRUST POINTS
// ============================================================
export const TRUST_POINTS = [
  "IEC Certified Components — International technical standards",
  "25-Year Component Warranty — Long-term asset protection",
  "Local Technical Support — Dedicated engineering team in Lagos",
  "Direct Manufacturer Sourcing — Optimized supply chain",
  "Transparent Specifications — Accurate technical assessments",
] as const;

// ============================================================
// PAIN POINTS
// ============================================================
export const PAIN_POINTS = [
  {
    icon: "Flame" as const,
    stat: "₦150k+",
    unit: "/month",
    description: "Average operational expenditure on diesel and generator maintenance",
  },
  {
    icon: "Clock" as const,
    stat: "4–6 hrs",
    unit: "/day",
    description: "Lost to grid instability and operational disruptions",
  },
  {
    icon: "TrendingDown" as const,
    stat: "₦1.8M+",
    unit: "/year",
    description: "Capital expended annually on depreciating backup power methods",
  },
] as const;

// ============================================================
// SERVICES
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
  ctaMessage: string;
};

export const SERVICES: ServiceTab[] = [
  {
    id: "residential",
    icon: "Home",
    title: "Residential Systems",
    description:
      "Dependable energy systems designed for residential properties. Experience consistent power without the disruption and maintenance overhead of generators.",
    systemSizes: "1.5kVA – 10kVA",
    bestFor: "Apartments, duplexes, family homes",
    typicalSavings: "₦100k – ₦300k/month",
    includes: [
      "Comprehensive site and load analysis",
      "High-efficiency monocrystalline panels",
      "Advanced hybrid inverter architecture",
      "LiFePO4 battery storage arrays",
      "Deployment by certified technicians",
      "System testing and commissioning",
      "Operational handover",
      "25-year component warranty",
      "System performance monitoring",
    ],
    cta: "Request Site Assessment",
    ctaMessage:
      "Hello. I would like to schedule a residential site assessment.",
  },
  {
    id: "commercial",
    icon: "Building2",
    title: "Commercial Systems",
    description:
      "Ensure uninterrupted business operations. Minimize downtime and stabilize operational costs with our commercial-grade solar architecture.",
    systemSizes: "10kVA – 50kVA",
    bestFor: "Offices, retail complexes, hospitality",
    typicalSavings: "₦300k – ₦800k/month",
    includes: [
      "Facility load profiling",
      "Commercial-grade monocrystalline arrays",
      "Three-phase inverter integration",
      "Scalable lithium storage systems",
      "Structured deployment scheduling",
      "Rigorous load testing",
      "Technical documentation handover",
      "25-year component warranty",
      "Centralized monitoring dashboard",
      "Assigned technical liaison",
    ],
    cta: "Request Commercial Consultation",
    ctaMessage:
      "Hello. We are evaluating commercial solar solutions. I would like to arrange a consultation.",
  },
  {
    id: "industrial",
    icon: "Factory",
    title: "Industrial Frameworks",
    description:
      "Robust, custom-engineered energy frameworks designed for large-scale facilities and industrial operations requiring high availability.",
    systemSizes: "50kVA – 500kVA+",
    bestFor: "Manufacturing, warehouses, estates",
    includes: [
      "Custom system engineering and modeling",
      "High-yield solar array deployment",
      "Industrial power conditioning equipment",
      "Customized battery bank configuration",
      "Phased implementation methodology",
      "Grid-synchronization and commissioning",
      "Facility management training",
      "25-year component warranty",
      "Active performance monitoring",
      "Priority maintenance SLA",
    ],
    cta: "Discuss Engineering Requirements",
    ctaMessage:
      "Hello. I need to discuss technical requirements for an industrial solar deployment.",
  },
  {
    id: "battery",
    icon: "BatteryCharging",
    title: "Energy Storage",
    description:
      "High-capacity storage solutions to capture excess generation and ensure reliable backup power during grid failures.",
    systemSizes: "5kWh – 100kWh+",
    bestFor: "Grid-tied or hybrid integrations",
    includes: [
      "LiFePO4 battery chemistry",
      "Integration with existing infrastructure",
      "Rapid transfer switching (<10ms)",
      "10-year storage warranty",
      "Integrated Battery Management System (BMS)",
      "Diagnostic monitoring",
    ],
    cta: "Evaluate Storage Options",
    ctaMessage:
      "Hello. I am inquiring about energy storage specifications and options.",
  },
  {
    id: "maintenance",
    icon: "Wrench",
    title: "System Maintenance",
    description:
      "Comprehensive life-cycle management, including routine inspections, performance diagnostics, and proactive maintenance to ensure optimal yield.",
    systemSizes: "All capacities",
    bestFor: "Existing solar infrastructure",
    includes: [
      "Scheduled array cleaning and inspection",
      "Inverter diagnostic testing",
      "Storage capacity verification",
      "Electrical connection integrity checks",
      "Detailed performance reporting",
      "Continuous system telemetry",
      "Responsive technical intervention",
    ],
    cta: "Inquire About Maintenance SLAs",
    ctaMessage:
      "Hello. I would like details regarding your maintenance service level agreements.",
  },
];

// ============================================================
// HOW IT WORKS STEPS
// ============================================================
export const PROCESS_STEPS = [
  {
    step: 1,
    icon: "Phone" as const,
    title: "Technical Assessment",
    description:
      "An on-site evaluation to analyze your facility's load profile, structural constraints, and precise energy requirements.",
  },
  {
    step: 2,
    icon: "PenTool" as const,
    title: "System Architecture",
    description:
      "Our engineering team develops a custom system design optimized for your facility's specifications and performance targets.",
  },
  {
    step: 3,
    icon: "Hammer" as const,
    title: "Deployment",
    description:
      "Execution by certified technicians, ensuring strict adherence to international electrical and safety standards.",
  },
  {
    step: 4,
    icon: "Sun" as const,
    title: "Monitoring & Support",
    description:
      "Continuous performance telemetry, scheduled maintenance, and dedicated technical support to guarantee system longevity.",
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
    electricityCost: string;
    fuelCost: string;
    uptimePercent: number;
    painPoint: string;
  };
  after: {
    electricityCost: string;
    fuelCost: string;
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
    title: "Residential Deployment",
    location: "Ikoyi",
    tags: ["Residential", "5kW System"],
    system: "5kW Inverter + 10kWh LiFePO4 Storage",
    image: "/images/case-study-1.png",
    before: {
      electricityCost: "₦35,000",
      fuelCost: "₦120,000",
      uptimePercent: 40,
      painPoint: "Frequent grid failure",
    },
    after: {
      electricityCost: "Minimal",
      fuelCost: "Minimal",
      uptimePercent: 99,
      highlight: "Maintained 99% uptime",
    },
    paybackMonths: 18,
    quote:
      "The transition to solar has significantly reduced our operational expenses. The system reliability has been excellent.",
    customerName: "T. Adeyemi",
    customerTitle: "Property Owner",
  },
  {
    id: 2,
    title: "Commercial Facility",
    location: "Yaba",
    tags: ["Commercial", "15kW System"],
    system: "15kW Inverter + 30kWh Storage Array",
    image: "/images/case-study-2.png",
    before: {
      electricityCost: "₦80,000",
      fuelCost: "₦280,000",
      uptimePercent: 55,
      painPoint: "Operational downtime",
    },
    after: {
      electricityCost: "Minimal",
      fuelCost: "Minimal",
      uptimePercent: 99,
      highlight: "Stabilized operations",
    },
    paybackMonths: 30,
    quote:
      "Stable power infrastructure has noticeably improved our team's operational efficiency and reduced generator maintenance overhead.",
    customerName: "N. Eze",
    customerTitle: "Managing Director",
  },
  {
    id: 3,
    title: "Estate Integration",
    location: "Lekki",
    tags: ["Residential Complex", "10kW System"],
    system: "10kW Inverter + 20kWh Storage",
    image: "/images/case-study-3.png",
    before: {
      electricityCost: "₦150,000",
      fuelCost: "₦350,000",
      uptimePercent: 45,
      painPoint: "High shared utility costs",
    },
    after: {
      electricityCost: "Minimal",
      fuelCost: "Minimal",
      uptimePercent: 99,
      highlight: "Independent power supply",
    },
    paybackMonths: 36,
    quote:
      "Providing independent power to each unit has simplified estate management and significantly reduced shared utility expenses.",
    customerName: "E. Nwosu",
    customerTitle: "Facility Manager",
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
    name: "Base Architecture",
    priceRange: "₦2.5M – ₦3.5M",
    system: "3.5kW + 5kWh Storage",
    bestFor: "Compact apartments",
    powers: "Standard low-draw appliances",
    backup: "6-8 hours estimated",
    warranty: "10yr module, 5yr storage",
    monitoring: "Standard telemetry",
    isPopular: false,
    cta: "Review Specifications",
    ctaMessage:
      "Hello. I require technical details for the Base Architecture package.",
  },
  {
    id: "comfort",
    name: "Standard Architecture",
    priceRange: "₦4.5M – ₦6M",
    system: "5kW + 10kWh Storage",
    bestFor: "Standard residential units",
    powers: "Essentials + limited HVAC",
    backup: "10-14 hours estimated",
    warranty: "25yr module, 10yr storage",
    monitoring: "Advanced telemetry",
    isPopular: true,
    cta: "Review Specifications",
    ctaMessage:
      "Hello. I require technical details for the Standard Architecture package.",
  },
  {
    id: "power",
    name: "High-Capacity Architecture",
    priceRange: "₦8M – ₦12M",
    system: "10kW + 20kWh Storage",
    bestFor: "Large residential or commercial",
    powers: "Comprehensive facility load",
    backup: "18-24 hours estimated",
    warranty: "25yr module, 10yr storage",
    monitoring: "Advanced telemetry + SLA",
    isPopular: false,
    cta: "Review Specifications",
    ctaMessage:
      "Hello. I require technical details for the High-Capacity Architecture package.",
  },
  {
    id: "enterprise",
    name: "Custom Engineering",
    priceRange: "Variable",
    system: "25kW+ Configurable",
    bestFor: "Industrial or complex facilities",
    powers: "Calculated facility load",
    backup: "Engineered to requirement",
    warranty: "25yr module, 10yr storage",
    monitoring: "Dedicated system management",
    isPopular: false,
    cta: "Request Consultation",
    ctaMessage:
      "Hello. I need to schedule a consultation for a custom engineered system.",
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
  rating: number;
  initials: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote:
      "Our facility's energy costs have dropped significantly since the 10kW system installation. The infrastructure is solid and performs exactly as specified.",
    name: "C. Okafor",
    title: "Property Owner",
    location: "Lekki",
    rating: 5,
    initials: "CO",
  },
  {
    id: 2,
    quote:
      "The engineering team demonstrated a high level of technical competence. The equipment quality and installation standards have met our operational requirements.",
    name: "A. Bello",
    title: "Operations Director",
    location: "Victoria Island",
    rating: 5,
    initials: "AB",
  },
  {
    id: 3,
    quote:
      "Project execution was efficient and professional. The team completed the deployment within the scheduled timeframe and provided thorough operational handover.",
    name: "T. Adeyemi",
    title: "Property Owner",
    location: "Ikoyi",
    rating: 5,
    initials: "TA",
  },
  {
    id: 4,
    quote:
      "Implementing this solar solution has stabilized our office power supply, effectively mitigating the disruptions we previously experienced with the local grid.",
    name: "N. Eze",
    title: "Managing Director",
    location: "Yaba",
    rating: 5,
    initials: "NE",
  },
  {
    id: 5,
    quote:
      "Their commitment to post-installation support and systematic maintenance has been a critical factor in the long-term reliability of our power infrastructure.",
    name: "B. Fashola",
    title: "Facility Manager",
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
    question: "What is the typical investment for a system deployment?",
    answer:
      "System costs range from ₦2.5M for baseline configurations to upwards of ₦12M for comprehensive setups. Exact pricing is determined following a rigorous load analysis and site evaluation.",
  },
  {
    id: 2,
    question: "What is the standard deployment timeline?",
    answer:
      "Residential implementations typically require 2-3 days, whereas commercial frameworks may take 3-7 days. The timeline encompasses structural mounting, electrical integration, and system commissioning.",
  },
  {
    id: 3,
    question: "How is performance impacted by adverse weather?",
    answer:
      "Photovoltaic modules generate power from irradiance, maintaining 50-70% yield during overcast conditions. System architecture includes adequate storage capacity to buffer intermittent generation.",
  },
  {
    id: 4,
    question: "Are structured payment options available?",
    answer:
      "Standard terms require a 60% initial disbursement with the remaining 40% upon successful commissioning. Structured financing options are available for larger deployments subject to approval.",
  },
  {
    id: 5,
    question: "What are the warranty specifications?",
    answer:
      "We provide a 25-year performance warranty on photovoltaic modules and 5-10 years on storage cells. Implementation workmanship is covered by a 2-year guarantee.",
  },
  {
    id: 6,
    question: "Can the system support HVAC and heavy loads?",
    answer:
      "Yes. Our higher-capacity architectures are engineered to support substantial loads, including HVAC units and industrial equipment, based on accurate initial load profiling.",
  },
  {
    id: 7,
    question: "What are the maintenance requirements?",
    answer:
      "Optimal performance requires scheduled module cleaning and annual technical diagnostics. Our systems include telemetry capabilities for proactive fault detection.",
  },
  {
    id: 8,
    question: "What is the initial engagement procedure?",
    answer:
      "Initial engagement involves a site survey and load analysis, followed by the presentation of an engineered design proposal and technical specifications.",
  },
];

// ============================================================
// BRAND STORY CONTENT
// ============================================================
export const BRAND_STORY = {
  origin: {
    title: "Engineering Perspective",
    paragraphs: [
      "Uwana Energy was established to address fundamental deficiencies in local power infrastructure.",
      "Recognizing the inefficiencies of decentralized fossil-fuel generation, our objective was to implement systematic, high-reliability energy alternatives.",
      "We focus on rigorous engineering standards and premium component selection to deliver resilient power architectures.",
    ],
    image: "/images/about-origin.png",
  },
  promise: {
    title: "Technical Standard",
    paragraphs: [
      "Our deployment methodology mandates the use of Tier-1 photovoltaic modules, advanced lithium storage, and industrial-grade components.",
      "We adhere strictly to international electrical codes to ensure system safety and operational longevity.",
      "We view each installation as a long-term infrastructure project, supported by ongoing technical management.",
    ],
    image: "/images/about-promise.png",
  },
} as const;

export const DIFFERENTIATORS = [
  {
    icon: "Wrench" as const,
    title: "Integrated Execution",
    description:
      "Comprehensive project management from initial design through implementation and lifecycle support.",
  },
  {
    icon: "Banknote" as const,
    title: "Structured Financing",
    description:
      "Phased payment structures designed to facilitate capital-intensive infrastructure upgrades.",
  },
  {
    icon: "ShieldCheck" as const,
    title: "Component Integrity",
    description:
      "Exclusive utilization of internationally certified hardware to mitigate degradation and failure risks.",
  },
  {
    icon: "PhoneCall" as const,
    title: "Technical Support SLA",
    description:
      "Dedicated response protocols ensuring rapid diagnostics and issue resolution.",
  },
  {
    icon: "MapPin" as const,
    title: "Local Operations",
    description:
      "Headquartered in Lagos, providing localized logistical advantages and rapid deployment capabilities.",
  },
  {
    icon: "Zap" as const,
    title: "Environmental Resilience",
    description:
      "Systems engineered with appropriate IP ratings to withstand elevated temperatures and particulate exposure.",
  },
] as const;

// ============================================================
// FOOTER LINKS
// ============================================================
export const FOOTER_LINKS = {
  quickLinks: [
    { label: "Overview", href: "#hero" },
    { label: "Capabilities", href: "#services" },
    { label: "Methodology", href: "#how-it-works" },
    { label: "Analysis", href: "#calculator" },
    { label: "Portfolio", href: "#projects" },
    { label: "Corporate", href: "#about" },
    { label: "Technical FAQ", href: "#faq" },
  ],
  services: [
    { label: "Residential Architecture", href: "#services" },
    { label: "Commercial Architecture", href: "#services" },
    { label: "Industrial Frameworks", href: "#services" },
    { label: "Storage Systems", href: "#services" },
    { label: "Lifecycle Management", href: "#services" },
  ],
} as const;

// ============================================================
// SOCIAL LINKS — set href to "" to hide the icon in the footer
// ============================================================
export const SOCIAL_LINKS = [
  {
    label: "WhatsApp",
    icon: "MessageCircle" as const,
    href: `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(COMPANY.whatsappDefaultMessage)}`,
  },
  {
    label: "Instagram",
    icon: "Instagram" as const,
    href: "", // add handle: "https://instagram.com/uwanaenergy"
  },
  {
    label: "LinkedIn",
    icon: "Linkedin" as const,
    href: "", // add handle: "https://linkedin.com/company/uwanaenergy"
  },
  {
    label: "Twitter",
    icon: "Twitter" as const,
    href: "", // add handle: "https://twitter.com/uwanaenergy"
  },
] as const;

// ============================================================
// HELPERS
// ============================================================
export function getWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message || COMPANY.whatsappDefaultMessage);
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${text}`;
}

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}
