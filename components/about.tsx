"use client"

import { useRef, useEffect, useState } from "react"
import type { Language } from "@/app/page"

interface AboutProps {
  language: Language
}

const translations = {
  en: {
    aboutUs: "About Us",
    title1: "Paris Fine Art",
    title2: "Studio",
    desc1:
      "We are an international premium digital creation studio specializing in crafting modern, aesthetic, and high-performance websites for entrepreneurs, brands, creatives, and associations worldwide.",
    desc2:
      "We blend artistic vision with cutting-edge technology to create digital experiences that not only look stunning but also drive real, measurable results for your business.",
    projects: "Projects",
    satisfaction: "Satisfaction",
    years: "Years",
    team: "Team",
  },
  fr: {
    aboutUs: "À Propos",
    title1: "Paris Fine Art",
    title2: "Studio",
    desc1:
      "Nous sommes un studio international de création numérique premium spécialisé dans la création de sites web modernes, esthétiques et haute performance pour les entrepreneurs, marques, créatifs et associations du monde entier.",
    desc2:
      "Nous mélangeons la vision artistique avec la technologie de pointe pour créer des expériences numériques qui non seulement ont une apparence magnifique, mais génèrent aussi des résultats réels et mesurables pour votre entreprise.",
    projects: "Projets",
    satisfaction: "Satisfaction",
    years: "Années",
    team: "Équipe",
  },
}

export default function About({ language }: AboutProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    ref.current && observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const t = translations[language]

  return (
    <section
      id="about"
      className="py-40 px-6 relative overflow-hidden bg-gradient-to-b from-background via-green-500/5 to-background"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-60 -right-60 w-[600px] h-[600px] bg-accent-blue/8 rounded-full blur-3xl animate-blob" />
        <div
          className="absolute -bottom-60 -left-60 w-[600px] h-[600px] bg-accent-red/8 rounded-full blur-3xl animate-blob"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div ref={ref} className={`transform transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div
              className={`transform transition-all duration-1000 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"}`}
            >
              <span className="inline-block px-6 py-3 rounded-full text-base font-bold text-accent-green bg-accent-green/10 border border-accent-green/30 mb-6">
                {t.aboutUs}
              </span>
              <h2 className="text-6xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight">
                <span className="bg-gradient-to-r from-accent-red to-accent-blue bg-clip-text text-transparent">
                  {t.title1}
                </span>
                <br />
                <span className="text-foreground">{t.title2}</span>
              </h2>
              <p className="text-xl text-foreground/70 mb-6 leading-relaxed font-medium">{t.desc1}</p>
              <p className="text-xl text-foreground/70 mb-12 leading-relaxed font-medium">{t.desc2}</p>

              <div className="grid grid-cols-2 gap-8">
                {[
                  { number: "50+", label: t.projects },
                  { number: "100%", label: t.satisfaction },
                  { number: "8+", label: t.years },
                  { number: "20+", label: t.team },
                ].map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`p-6 rounded-2xl bg-card/50 border-2 border-border hover:border-accent-blue/60 transition-all hover:bg-card/80 transform hover:scale-110 hover:-translate-y-2 animate-fadeInUp stagger-${i + 1} shadow-lg`}
                    style={{ animationDelay: `${0.5 + i * 0.1}s` }}
                  >
                    <div className="text-4xl font-black bg-gradient-to-r from-accent-red to-accent-green bg-clip-text text-transparent">
                      {stat.number}
                    </div>
                    <p className="text-base text-foreground/60 font-semibold">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={`transform transition-all duration-1000 ${isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"}`}
            >
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2 group relative rounded-3xl overflow-hidden border-3 border-border hover:border-accent-blue/70 transition-all duration-300 shadow-2xl">
                  <img
                    src="/creative-team-collaboration-workshop.jpg"
                    alt="Team Collaboration"
                    className="w-full h-80 object-cover group-hover:scale-125 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {["/modern-office-workspace-design.jpg", "/creative-digital-design-process.jpg"].map((src, i) => (
                  <div
                    key={i}
                    className="group relative rounded-3xl overflow-hidden border-3 border-border hover:border-accent-green/70 transition-all duration-300 shadow-2xl"
                  >
                    <img
                      src={src || "/placeholder.svg"}
                      alt={`About Us ${i + 1}`}
                      className="w-full h-64 object-cover group-hover:scale-125 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                ))}

                <div className="group relative rounded-3xl overflow-hidden border-3 border-border hover:border-accent-red/70 transition-all duration-300 shadow-2xl h-64">
                  <img
                    src="/team-meeting-brainstorming-session.jpg"
                    alt="Team Meeting"
                    className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
