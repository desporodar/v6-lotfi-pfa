"use client"

import { useRef, useEffect, useState } from "react"
import { ExternalLink, ArrowUpRight } from "lucide-react"
import type { Language } from "@/app/page"

const portfolioItemKeys = [
  "ecommerce",
  "analytics",
  "branding",
  "mobile",
  "marketing",
  "interactive",
] as const

type PortfolioItemKey = (typeof portfolioItemKeys)[number]

type PortfolioItemContent = {
  title: string
  category: string
  description: string
  alt: string
}

const translations: Record<
  Language,
  {
    badge: string
    heading: string
    description: string
    viewProject: string
    items: Record<PortfolioItemKey, PortfolioItemContent>
  }
> = {
  en: {
    badge: "Our Works",
    heading: "Portfolio Showcase",
    description: "Transforming ideas into stunning digital realities",
    viewProject: "View Project",
    items: {
      ecommerce: {
        title: "E-Commerce Revolution",
        category: "Web Design",
        description: "Next-gen shopping experience",
        alt: "Luxury e-commerce website interface displayed on multiple devices",
      },
      analytics: {
        title: "Analytics Dashboard",
        category: "UI/UX Design",
        description: "Data visualization mastery",
        alt: "Analytics dashboard interface with charts and graphs",
      },
      branding: {
        title: "Brand Identity",
        category: "Branding",
        description: "Visual identity system",
        alt: "Collection of brand identity materials laid out on a desk",
      },
      mobile: {
        title: "Mobile Innovation",
        category: "App Design",
        description: "Mobile-first experience",
        alt: "Innovative mobile app interface on a smartphone",
      },
      marketing: {
        title: "Marketing Platform",
        category: "Web Design",
        description: "Conversion-focused design",
        alt: "Marketing website landing page displayed on a laptop",
      },
      interactive: {
        title: "Interactive Experience",
        category: "Interactive",
        description: "Immersive digital journey",
        alt: "Interactive 3D experience shown on multiple screens",
      },
    },
  },
  fr: {
    badge: "Nos réalisations",
    heading: "Vitrine Portfolio",
    description: "Transformer les idées en réalités numériques impressionnantes",
    viewProject: "Voir le projet",
    items: {
      ecommerce: {
        title: "Révolution e-commerce",
        category: "Design Web",
        description: "Expérience d'achat nouvelle génération",
        alt: "Interface de site e-commerce de luxe affichée sur plusieurs appareils",
      },
      analytics: {
        title: "Tableau de bord analytique",
        category: "Design UI/UX",
        description: "Maîtrise de la visualisation de données",
        alt: "Interface de tableau de bord analytique avec graphiques et courbes",
      },
      branding: {
        title: "Identité de marque",
        category: "Branding",
        description: "Système d'identité visuelle",
        alt: "Collection de supports d'identité de marque disposés sur un bureau",
      },
      mobile: {
        title: "Innovation mobile",
        category: "Design d'application",
        description: "Expérience mobile-first",
        alt: "Interface d'application mobile innovante sur un smartphone",
      },
      marketing: {
        title: "Plateforme marketing",
        category: "Design Web",
        description: "Design orienté conversion",
        alt: "Page d'accueil d'un site marketing affichée sur un ordinateur portable",
      },
      interactive: {
        title: "Expérience interactive",
        category: "Interactif",
        description: "Parcours numérique immersif",
        alt: "Expérience numérique 3D interactive présentée sur plusieurs écrans",
      },
    },
  },
}

const portfolioItems: Array<{ id: number; key: PortfolioItemKey; image: string; gradient: string }> = [
  {
    id: 1,
    key: "ecommerce",
    image: "/luxury-ecommerce-website-modern-design.jpg",
    gradient: "from-accent-red to-orange-500",
  },
  {
    id: 2,
    key: "analytics",
    image: "/analytics-dashboard-interface-design.jpg",
    gradient: "from-accent-blue to-accent-purple",
  },
  {
    id: 3,
    key: "branding",
    image: "/luxury-brand-identity-design-system.jpg",
    gradient: "from-accent-green to-accent-blue",
  },
  {
    id: 4,
    key: "mobile",
    image: "/mobile-app-ui-design-interface.jpg",
    gradient: "from-accent-purple to-accent-red",
  },
  {
    id: 5,
    key: "marketing",
    image: "/marketing-website-landing-page.jpg",
    gradient: "from-accent-red to-accent-green",
  },
  {
    id: 6,
    key: "interactive",
    image: "/interactive-3d-digital-experience.jpg",
    gradient: "from-accent-green to-yellow-500",
  },
]

export default function Portfolio({ language }: { language: Language }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState<number[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number.parseInt(entry.target.getAttribute("data-index") || "0")
            setInView((prev) => [...new Set([...prev, index])])
          }
        })
      },
      { threshold: 0.1 },
    )

    containerRef.current?.querySelectorAll(".portfolio-item").forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const t = translations[language]

  return (
    <section id="work" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -right-40 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl animate-blob" />
        <div
          className="absolute bottom-40 -left-40 w-96 h-96 bg-accent-red/5 rounded-full blur-3xl animate-blob"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-20 animate-fadeInUp">
          <span className="inline-block px-4 py-2 rounded-full text-sm font-bold text-accent-green bg-accent-green/10 border border-accent-green/30 mb-4">
            {t.badge}
          </span>
          <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-accent-red via-accent-blue to-accent-green bg-clip-text text-transparent">
            {t.heading}
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            {t.description}
          </p>
        </div>

        <div ref={containerRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, index) => (
            <div
              key={item.id}
              data-index={index}
              className={`portfolio-item group relative rounded-2xl overflow-hidden border border-border hover:border-accent-blue/50 cursor-pointer transition-all duration-500 transform ${inView.includes(index) ? "animate-scaleIn" : "opacity-0"}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {(() => {
                const content = t.items[item.key]

                return (
                  <>
                  <div className="aspect-video overflow-hidden bg-gradient-to-br from-secondary to-card relative">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={content.alt}
                      className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                    />
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <div className="transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-2xl font-bold mb-1">{content.title}</h3>
                          <p className="text-sm text-foreground/70">{content.category}</p>
                        </div>
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-red to-accent-blue flex items-center justify-center">
                          <ArrowUpRight className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      <p className="text-sm text-foreground/70 mb-4">{content.description}</p>
                      <button className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-accent-blue to-accent-green text-white text-sm font-bold hover:shadow-lg transition-all hover:scale-105 flex items-center justify-center gap-2">
                        {t.viewProject} <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Corner Accent */}
                  <div className="absolute top-4 right-4 w-12 h-12 rounded-lg bg-gradient-to-br from-accent-red to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
                  </>
                )
              })()}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
