"use client"

import { useState } from "react"
import { Check, ArrowRight } from "lucide-react"
import type { Language } from "@/app/page"
import CountUp from "@/components/ui/count-up"

interface PricingProps {
  language: Language
}

const translations = {
  en: {
    pricing: "Pricing Plans",
    pricingDesc: "Choose the perfect plan for your project needs",
    perMonth: "per month",
    starter: "Starter",
    starterDesc: "Perfect for small projects",
    professional: "Professional",
    professionalDesc: "For growing businesses",
    enterprise: "Enterprise",
    enterpriseDesc: "Custom solutions",
    getStarted: "Get Started",
    features: {
      pages: "Up to 5 pages",
      designs: "3 design revisions",
      support: "Email support",
      mobile: "Mobile responsive",
      seo: "Basic SEO",
      analytics: "Analytics setup",
      forms: "Contact forms",
      hosting: "1 year hosting",
      pages2: "Up to 20 pages",
      designs2: "Unlimited revisions",
      support2: "Priority support",
      mobile2: "Mobile optimized",
      seo2: "Advanced SEO",
      analytics2: "Full analytics",
      forms2: "Advanced forms",
      hosting2: "2 years hosting",
      custom: "Custom development",
      dedicated: "Dedicated team",
      support3: "24/7 support",
      maintenance: "Ongoing maintenance",
      training: "Team training",
      api: "API integration",
      compliance: "GDPR compliant",
      sla: "99.9% SLA",
    },
  },
  fr: {
    pricing: "Plans Tarifaires",
    pricingDesc: "Choisissez le plan parfait pour vos besoins",
    perMonth: "par mois",
    starter: "Démarrage",
    starterDesc: "Parfait pour les petits projets",
    professional: "Professionnel",
    professionalDesc: "Pour les entreprises en croissance",
    enterprise: "Entreprise",
    enterpriseDesc: "Solutions personnalisées",
    getStarted: "Commencer",
    features: {
      pages: "Jusqu'à 5 pages",
      designs: "3 révisions de design",
      support: "Support par email",
      mobile: "Responsive mobile",
      seo: "SEO basique",
      analytics: "Configuration d'analyse",
      forms: "Formulaires de contact",
      hosting: "1 an d'hébergement",
      pages2: "Jusqu'à 20 pages",
      designs2: "Révisions illimitées",
      support2: "Support prioritaire",
      mobile2: "Mobile optimisé",
      seo2: "SEO avancé",
      analytics2: "Analyse complète",
      forms2: "Formulaires avancés",
      hosting2: "2 ans d'hébergement",
      custom: "Développement personnalisé",
      dedicated: "Équipe dédiée",
      support3: "Support 24/7",
      maintenance: "Maintenance continue",
      training: "Formation d'équipe",
      api: "Intégration API",
      compliance: "Conforme RGPD",
      sla: "SLA 99,9%",
    },
  },
}

export default function Pricing({ language }: PricingProps) {
  const t = translations[language]
  const [selectedPlan, setSelectedPlan] = useState<"starter" | "professional" | "enterprise">("professional")

  type Plan = {
    id: "starter" | "professional" | "enterprise"
    name: string
    description: string
    features: string[]
    price?: number
    customPrice?: string
    highlighted?: boolean
  }

  const planGradients: Record<Plan["id"], string> = {
    starter: "from-accent-red/70 via-accent-purple/50 to-accent-blue/60",
    professional: "from-accent-blue/70 via-accent-green/50 to-accent-purple/60",
    enterprise: "from-accent-green/70 via-accent-gold/50 to-accent-red/60",
  }

  const plans: Plan[] = [
    {
      id: "starter",
      name: t.starter,
      description: t.starterDesc,
      price: 1499,
      features: [t.features.pages, t.features.designs, t.features.support, t.features.mobile, t.features.seo],
    },
    {
      id: "professional",
      name: t.professional,
      description: t.professionalDesc,
      price: 3999,
      features: [
        t.features.pages2,
        t.features.designs2,
        t.features.support2,
        t.features.mobile2,
        t.features.seo2,
        t.features.analytics2,
        t.features.forms2,
        t.features.hosting2,
      ],
      highlighted: true,
    },
    {
      id: "enterprise",
      name: t.enterprise,
      description: t.enterpriseDesc,
      customPrice: "Custom",
      features: [
        t.features.custom,
        t.features.dedicated,
        t.features.support3,
        t.features.maintenance,
        t.features.training,
        t.features.api,
        t.features.compliance,
        t.features.sla,
      ],
    },
  ]

  return (
    <section id="pricing" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -right-40 w-96 h-96 bg-accent-green/5 rounded-full blur-3xl animate-blob" />
        <div
          className="absolute bottom-40 -left-40 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl animate-blob"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-20 animate-fadeInUp">
          <span className="inline-block px-4 py-2 rounded-full text-sm font-bold text-accent-green bg-accent-green/10 border border-accent-green/30 mb-4">
            {t.pricing}
          </span>
          <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-accent-red via-accent-blue to-accent-green bg-clip-text text-transparent">
            {t.pricing}
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">{t.pricingDesc}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <div
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id as "starter" | "professional" | "enterprise")}
              className={`group relative rounded-2xl p-[2px] bg-gradient-to-br ${planGradients[plan.id]} transition-all duration-500 cursor-pointer animate-fadeInUp stagger-${index + 1} ${
                plan.highlighted ? "shadow-2xl md:scale-105" : "hover:shadow-xl"
              }`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="relative h-full w-full rounded-[calc(theme(borderRadius.2xl)-2px)] border border-border/60 bg-card/70 dark:bg-card/40 p-8">
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-accent-blue to-accent-purple text-white dark:text-foreground text-xs font-bold shadow-lg">
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-sm text-foreground/60">{plan.description}</p>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline gap-2">
                    {typeof plan.price === "number" ? (
                      <>
                        <span className="text-4xl font-black">
                          €
                          <CountUp to={plan.price} duration={1.6} separator=" " />
                        </span>
                        <span className="text-foreground/60">{t.perMonth}</span>
                      </>
                    ) : (
                      <span className="text-4xl font-black">{plan.customPrice}</span>
                    )}
                  </div>
                </div>

                <button
                  className={`w-full px-6 py-3 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 mb-8 group/btn border ${
                    plan.highlighted
                      ? "bg-foreground/10 text-foreground hover:bg-foreground/20 border-accent-blue/60 shadow-lg"
                      : "bg-foreground/5 text-foreground hover:bg-foreground/10 border-border/60"
                  }`}
                >
                  {t.getStarted}
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>

                <div className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 animate-fadeInUp"
                      style={{ animationDelay: `${0.3 + i * 0.05}s` }}
                    >
                      <Check className="w-5 h-5 text-accent-green flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground/80">{feature}</span>
                    </div>
                  ))}
                </div>

                {plan.highlighted && (
                  <div className="absolute -bottom-1 -right-1 w-20 h-20 bg-gradient-to-br from-accent-blue to-accent-purple rounded-full blur-2xl opacity-20" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
