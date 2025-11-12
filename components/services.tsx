"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Code, Palette, Zap, TrendingUp } from "lucide-react"
import type { Language } from "@/app/page"

interface ServicesProps {
  language: Language
}

const translations = {
  en: {
    whatWeOffer: "What We Offer",
    services: "Our Services",
    servicesDesc: "Comprehensive digital solutions tailored to elevate your brand and drive exceptional results",
    design: "Design",
    designDesc: "Elegant, modern designs that capture your brand essence and engage your audience.",
    development: "Development",
    developmentDesc: "High-performance web applications built with latest technologies and best practices.",
    optimization: "Optimization",
    optimizationDesc: "Lightning-fast load times and seamless user experiences across all devices.",
    growth: "Growth",
    growthDesc: "Data-driven strategies to maximize conversions and scale your digital presence.",
  },
  fr: {
    whatWeOffer: "Ce que nous offrons",
    services: "Nos Services",
    servicesDesc:
      "Solutions numériques complètes adaptées pour élever votre marque et générer des résultats exceptionnels",
    design: "Design",
    designDesc: "Des designs élégants et modernes qui capturent l'essence de votre marque et engagent votre audience.",
    development: "Développement",
    developmentDesc:
      "Applications web haute performance construites avec les dernières technologies et meilleures pratiques.",
    optimization: "Optimisation",
    optimizationDesc: "Temps de chargement ultrarapides et expériences utilisateur fluides sur tous les appareils.",
    growth: "Croissance",
    growthDesc:
      "Stratégies axées sur les données pour maximiser les conversions et développer votre présence numérique.",
  },
}

const serviceColors = [
  { gradient: "from-accent-red to-accent-purple", bg: "bg-red-500/10" },
  { gradient: "from-accent-blue to-accent-green", bg: "bg-blue-500/10" },
  { gradient: "from-accent-green to-accent-gold", bg: "bg-green-500/10" },
  { gradient: "from-accent-gold to-accent-red", bg: "bg-yellow-500/10" },
]

export default function Services({ language }: ServicesProps) {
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

    containerRef.current?.querySelectorAll(".service-card").forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const t = translations[language]
  const serviceData = [
    {
      icon: Palette,
      title: t.design,
      description: t.designDesc,
      image: "/modern-web-design-interface-ui-ux.jpg",
      alt: language === "fr" ? "Exemple de conception web moderne" : "Modern web design interface",
    },
    {
      icon: Code,
      title: t.development,
      description: t.developmentDesc,
      image: "/software-development-coding-workspace.jpg",
      alt: language === "fr" ? "Développeur travaillant sur un projet web" : "Developer coding workspace",
    },
    {
      icon: Zap,
      title: t.optimization,
      description: t.optimizationDesc,
      image: "/performance-optimization-dashboard-analytics.jpg",
      alt: language === "fr" ? "Tableau de bord d'optimisation des performances" : "Performance optimization dashboard",
    },
    {
      icon: TrendingUp,
      title: t.growth,
      description: t.growthDesc,
      image: "/business-growth-strategy-marketing-analytics.jpg",
      alt: language === "fr" ? "Équipe analysant la croissance marketing" : "Team reviewing growth analytics",
    },
  ]

  return (
    <section
      id="services"
      className="py-40 px-6 relative overflow-hidden bg-gradient-to-b from-background via-blue-500/5 to-background"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 right-20 w-96 h-96 bg-accent-purple/8 rounded-full blur-3xl animate-blob" />
        <div
          className="absolute bottom-20 left-20 w-96 h-96 bg-accent-green/8 rounded-full blur-3xl animate-blob"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-24 animate-fadeInUp">
          <span className="inline-block px-6 py-3 rounded-full text-base font-bold text-accent-blue bg-accent-blue/10 border border-accent-blue/30 mb-6">
            {t.whatWeOffer}
          </span>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-black mb-8 bg-gradient-to-r from-accent-red via-accent-purple to-accent-blue bg-clip-text text-transparent">
            {t.services}
          </h2>
          <p className="text-xl text-foreground/60 max-w-3xl mx-auto font-medium">{t.servicesDesc}</p>
        </div>

        <div ref={containerRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {serviceData.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                data-index={index}
                className={`service-card group relative rounded-3xl p-[2px] bg-gradient-to-br ${serviceColors[index].gradient} transition-all duration-500 transform hover:shadow-2xl hover:-translate-y-4 ${inView.includes(index) ? "animate-fadeInUp" : "opacity-0"}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-full w-full rounded-[calc(theme(borderRadius.3xl)-2px)] border border-border/50 bg-card/60 dark:bg-card/40 backdrop-blur-sm">
                  <div
                    className={`absolute inset-0 rounded-[calc(theme(borderRadius.3xl)-2px)] bg-gradient-to-br ${serviceColors[index].gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                  />

                  <div className="relative z-10 p-10">
                    <div className="relative mb-8 rounded-2xl overflow-hidden shadow-xl">
                      <div className="absolute inset-0 blur-2xl opacity-60 bg-gradient-to-br from-background/40 to-background/10" />
                      <div className="relative h-44 w-full">
                        <Image
                          src={service.image}
                          alt={service.alt}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                          sizes="(min-width: 1024px) 240px, (min-width: 768px) 45vw, 80vw"
                          priority={index === 0}
                        />
                      </div>
                    </div>
                    <div
                      className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${serviceColors[index].gradient} mb-8 flex items-center justify-center text-white dark:text-foreground group-hover:scale-150 group-hover:rotate-y transition-all duration-300 shadow-lg`}
                    >
                      <Icon className="w-10 h-10" />
                    </div>
                    <h3 className="text-3xl font-bold mb-4">{service.title}</h3>
                    <p className="text-foreground/70 leading-relaxed text-lg">{service.description}</p>

                    <div className="mt-8 flex items-center gap-3 text-accent-blue font-semibold group-hover:gap-4 transition-all text-lg">
                      Learn more
                      <span className="group-hover:translate-x-2 transition-transform">→</span>
                    </div>
                  </div>
                </div>

                <div
                  className={`absolute top-6 right-6 w-12 h-12 rounded-lg bg-gradient-to-br ${serviceColors[index].gradient} opacity-0 group-hover:opacity-50 transition-opacity duration-300 blur-lg`}
                />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
