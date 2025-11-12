import type { Language } from "@/app/page"

export type ServiceInfo = {
  id: string
  title: Record<Language, string>
  summary: Record<Language, string>
  keyBenefits: string[]
  startingPrice: string
}

export type PricingTier = {
  id: string
  name: Record<Language, string>
  description: Record<Language, string>
  price: string
  features: string[]
}

export const services: ServiceInfo[] = [
  {
    id: "design",
    title: {
      en: "Design",
      fr: "Design",
    },
    summary: {
      en: "Elegant, modern designs that capture your brand essence and engage your audience.",
      fr: "Des designs élégants et modernes qui capturent l'essence de votre marque et engagent votre audience.",
    },
    keyBenefits: [
      "Brand discovery workshop",
      "High-fidelity UI/UX screens",
      "Design system & component library",
    ],
    startingPrice: "€1 800",
  },
  {
    id: "development",
    title: {
      en: "Development",
      fr: "Développement",
    },
    summary: {
      en: "High-performance web applications built with the latest technologies and best practices.",
      fr: "Applications web haute performance construites avec les dernières technologies et meilleures pratiques.",
    },
    keyBenefits: [
      "Next.js / React implementation",
      "Responsive, accessible front-end",
      "CMS & automation integration",
    ],
    startingPrice: "€2 400",
  },
  {
    id: "optimization",
    title: {
      en: "Optimization",
      fr: "Optimisation",
    },
    summary: {
      en: "Lightning-fast load times and seamless user experiences across all devices.",
      fr: "Temps de chargement ultra-rapides et expériences fluide sur tous les appareils.",
    },
    keyBenefits: [
      "Performance audit & Core Web Vitals",
      "SEO & analytics instrumentation",
      "A/B testing roadmap",
    ],
    startingPrice: "€1 200",
  },
  {
    id: "growth",
    title: {
      en: "Growth",
      fr: "Croissance",
    },
    summary: {
      en: "Data-driven strategies to maximize conversions and scale your digital presence.",
      fr: "Stratégies axées sur les données pour maximiser les conversions et développer votre présence numérique.",
    },
    keyBenefits: [
      "Acquisition campaign planning",
      "Conversion-rate optimization",
      "Automation & CRM setup",
    ],
    startingPrice: "€950",
  },
]

export const pricingTiers: PricingTier[] = [
  {
    id: "starter",
    name: {
      en: "Starter",
      fr: "Starter",
    },
    description: {
      en: "Perfect for emerging brands needing a polished one-page presence.",
      fr: "Idéal pour les nouvelles marques ayant besoin d'une présence élégante en une page.",
    },
    price: "€1 250",
    features: [
      "Single-page Next.js site",
      "Custom hero design",
      "Basic analytics setup",
      "2 rounds of revisions",
    ],
  },
  {
    id: "professional",
    name: {
      en: "Professional",
      fr: "Professionnel",
    },
    description: {
      en: "Multi-section experience with CMS, ideal for growing teams.",
      fr: "Expérience multi-sections avec CMS, idéal pour les équipes en croissance.",
    },
    price: "€2 900",
    features: [
      "Up to 7 custom sections",
      "CMS integration (Sanity / Contentful)",
      "Animation & interaction layer",
      "Performance optimization sprint",
    ],
  },
  {
    id: "enterprise",
    name: {
      en: "Signature",
      fr: "Signature",
    },
    description: {
      en: "Full-funnel digital revamp with growth support and analytics.",
      fr: "Refonte digitale complète avec accompagnement growth et analytics.",
    },
    price: "€4 800+",
    features: [
      "Product discovery + strategy",
      "Custom component library",
      "Automation & CRM workflows",
      "Launch campaign & optimization",
    ],
  },
]

export function buildServicesSummary(language: Language): string {
  return services
    .map((service) => {
      const benefits = service.keyBenefits.map((item) => `  - ${item}`).join("\n")
      return `• ${service.title[language]} (from ${service.startingPrice})\n${service.summary[language]}\n${benefits}`
    })
    .join("\n\n")
}

export function buildPricingSummary(language: Language): string {
  return pricingTiers
    .map((tier) => {
      const features = tier.features.map((item) => `  - ${item}`).join("\n")
      return `• ${tier.name[language]} — ${tier.price}\n${tier.description[language]}\n${features}`
    })
    .join("\n\n")
}
