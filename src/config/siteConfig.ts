// src/config/siteConfig.ts
// Centralized configuration for Chad Stough's functional medicine coaching site.
// ALL content sourced from client intake form — zero fabrication.

export const siteConfig = {
  // ─── Coach Identity ───────────────────────────────────────────────────────
  coach: {
    name: "Chad Stough",
    firstName: "Chad",
    title: "Certified Functional Medicine Coach, MPAS, PA-C",
    email: "",
    phone: "",
    location: "",
  },

  // ─── Site Metadata ────────────────────────────────────────────────────────
  site: {
    name: "Chad Stough, MPAS, PA-C — Certified Functional Medicine Coach",
    description:
      "I am a Certified Functional Medicine Coach, MPAS, PA-C helping busy professionals and corporate executives diagnosed with prediabetes or type 2 diabetes achieve lasting metabolic health through the Trailblaze Matrix Method.",
    ogImage: "/images/og-default.jpg",
  },

  // ─── Brand Colors ─────────────────────────────────────────────────────────
  brand: {
    primary: "#1B4332",
    accent: "#B8860B",
    mint: "#2D6A4F",
    cream: "#FAF8F0",
  },

  // ─── Images ───────────────────────────────────────────────────────────────
  images: {
    portrait: "/images/generated/section-bg-wellness.jpg",
    hero: "/images/generated/hero-variant-1.jpg",
    ogDefault: "/images/og-default.jpg",
  },

  // ─── Social Media ─────────────────────────────────────────────────────────
  social: [] as Array<{ name: string; url: string; iconPath: string; iconSvg: string }>,

  // ─── Stats & Credentials ──────────────────────────────────────────────────
  stats: {
    yearsExperience: "",
    certifications: 3,
    processSteps: 0,
  },

  statsBar: [] as Array<{ number: string; label: string; icon: string }>,

  credentialBadges: [
    { abbr: "PA-C", full: "Physician Assistant-Certified" },
    { abbr: "CFMC", full: "Certified Functional Medicine Coach" },
    { abbr: "CMHBSC", full: "Certified Metabolic Health and Blood Sugar Coach" },
  ],

  // ─── Certifications (used in AboutPreview & about.astro) ─────────────────
  certifications: [
    {
      title: "Physician Assistant-Certified (PA-C)",
      label: "PA-C",
      description: "Licensed Physician Assistant with a Master of Physician Assistant Studies (MPAS), bridging conventional medicine with functional health coaching",
      variant: "default" as const,
    },
    {
      title: "Certified Functional Medicine Coach (CFMC)",
      label: "CFMC",
      description: "Certified Functional Medicine Coach focused on root-cause investigation, addressing insulin resistance and chronic inflammation",
      variant: "default" as const,
    },
    {
      title: "Certified Metabolic Health and Blood Sugar Coach",
      label: "Metabolic Health",
      description: "Specialized certification in metabolic health optimization and blood sugar management for prediabetes and type 2 diabetes",
      variant: "outline" as const,
    },
  ],

  // ─── Bio / Story ──────────────────────────────────────────────────────────
  bio: {
    pullquote:
      "Without your health you can't enjoy your wealth!",
    storyPreview:
      "I became a Certified Functional Medicine Coach with a desire to be part of providing a solution for those affected by prediabetes/type 2 diabetes. This condition is near and dear to me and affects so many people, and I want to do what I can to help people enjoy life and live it to its fullest.",
    storyParagraphs: [
      "I became a Certified Functional Medicine Coach with a desire to be part of providing a solution for those affected by prediabetes/type 2 diabetes. This condition is near and dear to me and affects so many people, and I want to do what I can to help people enjoy life and live it to its fullest.",
      "My perspective is unique being a physician assistant as well and connecting your conventional care with your provider to functional/root cause investigation, such as addressing insulin resistance and chronic inflammation.",
      "Being a busy professional or corporate executive can consume your time and it's easy to lose focus on your health. As a millionaire once said, 'Without your health you can't enjoy your wealth!' Wealth can be money, relationships, family, job, creating memories, or life's pleasures.",
      "Let's Trailblaze a pathway to great health together!",
    ],
    differentiator:
      "What makes this program effective is that it's all about YOU. It provides solutions to your problems and delivers results. This is not a cookie-cutter program that everyone is on the same journey. We are trailblazing your path to live your best life. The Trailblaze Matrix Method examines each individual and their symptoms, body systems, antecedents, triggers, and mediators and it paints a whole picture and shows us where we need to direct our focus on root cause healing. It's a journey. It's an interconnected matrix that is unique to you and that is your story. With my background in conventional medicine as a physician assistant and having the lens of a functional medicine coach it provides a unique approach to bridge the two areas and address the root cause of the problem. A conventional medicine visit addresses symptoms and they prescribe medication whereas the functional medicine coach approach is focusing on addressing the underlying issues and making changes so you truly achieve long-term healing.",
    holisticAspects: ["Metabolic Health", "Insulin Resistance", "Blood Sugar", "Root Cause Healing", "Functional Medicine", "Conventional Medicine Bridge"],
    holisticQuote:
      "Without your health you can't enjoy your wealth!",
  },

  // ─── Services ─────────────────────────────────────────────────────────────
  servicesPreview: [
    {
      title: "Free Discovery Call",
      description:
        "Book a free call with me first to discuss your health goals and determine if the Trailblaze Matrix Method is the right fit for your journey to metabolic health.",
      icon: `<svg class="w-10 h-10" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456Z" /></svg>`,
      price: "FREE",
      priceNote: "No commitment required",
      popular: false,
      href: "/contact",
    },
    {
      title: "Trailblaze Matrix Method — Standard Program",
      description:
        "A 1:1 bio-individual metabolic optimization system for busy professionals and corporate executives. 3 months of personalized coaching including deep dive sessions, bi-weekly check-ins, and lab review.",
      icon: `<svg class="w-10 h-10" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>`,
      price: "$1,197 – $1,797",
      priceNote: "3 months | Payment plans available",
      popular: true,
      href: "/contact",
    },
    {
      title: "VIP Intensive",
      description:
        "An accelerated deep-dive experience limited to 4 clients per month. Includes an initial session plus up to 8 hours of intensive work, followed by two follow-up sessions.",
      icon: `<svg class="w-10 h-10" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" /></svg>`,
      price: "$2,500",
      priceNote: "Limited to 4 clients/month",
      popular: false,
      href: "/contact",
    },
  ],

  servicesDetail: [
    {
      id: "discovery-call",
      title: "Free Discovery Call",
      subtitle: "Your First Step to Metabolic Health",
      price: "FREE",
      duration: "",
      description:
        "Book a free call with me first to discuss your health concerns, your goals, and whether the Trailblaze Matrix Method is the right fit for your journey. No pressure, no commitment — just a real conversation about your path to better health.",
      features: [
        "Discuss your health goals and metabolic concerns",
        "Understand the Trailblaze Matrix Method approach",
        "Determine if we're a good fit to work together",
        "No commitment required",
      ],
      idealFor:
        "Busy professionals and corporate executives aged 25-65 who have been diagnosed with prediabetes or type 2 diabetes and want to explore a root-cause approach to metabolic health.",
      icon: `<svg class="w-12 h-12" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" /></svg>`,
    },
    {
      id: "standard-program",
      title: "Trailblaze Matrix Method — Standard Program",
      subtitle: "A 1:1 Bio-Individual Metabolic Optimization System",
      price: "$1,197 – $1,797",
      duration: "3 months",
      description:
        "The Trailblaze Matrix Method is a 1:1 bio-individual metabolic optimization system designed for busy professionals and corporate executives. Over 3 months, I work with you to examine your unique symptoms, body systems, antecedents, triggers, and mediators to paint a whole picture and direct our focus on root cause healing.",
      features: [
        "Initial 60-90 minute deep dive session",
        "6 bi-weekly sessions by phone or telehealth",
        "Email/text/chat support option",
        "Personalized protocol creation and adjustments",
        "Lab review",
        "3 months total program duration",
        "Optional Trailblaze Continuum monthly maintenance afterward",
        "Payment plans offered",
      ],
      idealFor:
        "Busy professionals and corporate executives aged 25-65 diagnosed with prediabetes or type 2 diabetes who want a personalized, root-cause approach to metabolic health.",
      icon: `<svg class="w-12 h-12" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>`,
    },
    {
      id: "vip-intensive",
      title: "VIP Intensive",
      subtitle: "Accelerated Deep-Dive Experience",
      price: "$2,500",
      duration: "Limited to 4 clients/month",
      description:
        "The VIP Intensive is an accelerated deep-dive experience for those who want concentrated, high-touch support. You'll get an initial deep dive session followed by up to 8 hours of intensive work on another day, plus two follow-up sessions to ensure lasting results.",
      features: [
        "60-90 minute initial deep dive session",
        "Up to 8 hours of intensive work on a dedicated day",
        "45-60 minute follow-up session at 2 weeks",
        "45-60 minute follow-up session at 1 month",
        "Lab review included",
        "Personalized protocol creation",
        "Trailblaze Continuum monthly maintenance option available after",
        "Limited to 4 clients per month",
      ],
      idealFor:
        "Executives and high-performers who want an accelerated, intensive approach to metabolic optimization and prefer concentrated sessions over a longer program.",
      icon: `<svg class="w-12 h-12" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" /></svg>`,
    },
    {
      id: "continuum-maintenance",
      title: "Trailblaze Continuum",
      subtitle: "Ongoing Monthly Maintenance",
      price: "$97 – $247/month",
      duration: "Monthly (ongoing)",
      description:
        "The Trailblaze Continuum is an optional monthly maintenance program available after completing either the Standard Program or VIP Intensive. It provides continued support, accountability, and protocol adjustments to ensure you maintain your metabolic health gains long-term.",
      features: [
        "Monthly check-in sessions",
        "Ongoing protocol adjustments",
        "Continued support and accountability",
        "Flexible monthly commitment",
        "Available after Standard Program or VIP Intensive",
      ],
      idealFor:
        "Clients who have completed the Standard Program or VIP Intensive and want continued support to maintain their metabolic health improvements.",
      icon: `<svg class="w-12 h-12" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182M21.015 4.356v4.992" /></svg>`,
    },
  ],

  // ─── Services CTA ─────────────────────────────────────────────────────────
  servicesCta: "Book a free call to learn which program is right for you",

  // ─── Testimonials ─────────────────────────────────────────────────────────
  testimonials: [] as Array<{ name: string; role: string; outcome: string; content: string }>,

  // ─── Who I Work With ──────────────────────────────────────────────────────
  whoIWorkWithTraits: [
    "Busy professionals and corporate executives aged 25-65",
    "Those diagnosed with prediabetes or type 2 diabetes",
    "People struggling with insulin resistance and chronic inflammation",
    "Executives who have lost focus on health due to demanding careers",
    "Anyone seeking a root-cause approach rather than just managing symptoms with medication",
    "Those wanting to bridge conventional medicine with functional/root cause investigation",
  ],

  // ─── Process Steps ────────────────────────────────────────────────────────
  processSteps: [] as Array<{ number: string; title: string; description: string; icon: string }>,

  approachItems: [] as Array<{ icon: string; title: string; description: string }>,

  // ─── FAQ ──────────────────────────────────────────────────────────────────
  faq: [
    {
      question: "I can't afford it — is this worth the investment?",
      answer:
        "I understand the concern about cost. The Standard Program ranges from $1,197 to $1,797 with payment plans available, and the VIP Intensive is $2,500. Consider this: managing prediabetes or type 2 diabetes long-term with medications, doctor visits, and potential complications costs far more — both financially and in quality of life. This program is an investment in addressing the root cause so you can achieve long-term healing and truly enjoy your wealth, relationships, family, and life's pleasures.",
    },
    {
      question: "I've tried everything already — how is this different?",
      answer:
        "I hear this often, and I get it. What makes the Trailblaze Matrix Method different is that it's all about YOU — this is not a cookie-cutter program. I examine your unique symptoms, body systems, antecedents, triggers, and mediators to paint a whole picture of what's happening. With my background as a physician assistant and my lens as a functional medicine coach, I bridge conventional medicine and root-cause investigation. A conventional medicine visit addresses symptoms and prescribes medication, whereas my approach focuses on addressing the underlying issues and making changes so you truly achieve long-term healing.",
    },
    {
      question: "Will this really work for me?",
      answer:
        "The Trailblaze Matrix Method is a 1:1 bio-individual system — meaning every aspect is tailored specifically to you. We're not following a generic plan; we're trailblazing YOUR path based on your unique story, your body, and your goals. I also connect your functional medicine journey with your conventional care provider to ensure a comprehensive approach. While I can't guarantee specific outcomes, my unique perspective as both a physician assistant and functional medicine coach gives you the best of both worlds to address the root cause of your metabolic health challenges.",
    },
  ],

  // ─── Booking / Scheduling ─────────────────────────────────────────────────
  booking: {
    calendlyUrl: "",
  },

  // ─── SchemaOrg defaults ───────────────────────────────────────────────────
  schema: {
    name: "Chad Stough, MPAS, PA-C — Certified Functional Medicine Coach",
    description:
      "Certified Functional Medicine Coach, MPAS, PA-C helping busy professionals and corporate executives diagnosed with prediabetes or type 2 diabetes achieve lasting metabolic health through the Trailblaze Matrix Method.",
    jobTitle: "Certified Functional Medicine Coach, MPAS, PA-C",
    priceRange: "$$$",
    fallbackUrl: "https://chad-stough.accredipro-sites.com",
    knowsAbout: [
      "Functional Medicine",
      "Metabolic Health",
      "Prediabetes",
      "Type 2 Diabetes",
      "Insulin Resistance",
      "Chronic Inflammation",
      "Blood Sugar Management",
      "Root Cause Healing",
      "Physician Assistant",
      "Conventional Medicine Integration",
    ],
  },
} as const;
