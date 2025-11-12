"use client"

import { useEffect, useState } from "react"
import { ArrowRight } from "lucide-react"
import SplitText from "@/components/ui/split-text"
import type { Language } from "@/app/page"

interface HeroProps {
  language: Language
}

const translations = {
  en: {
    welcome: "Welcome to PFA Studio",
    create: "Create",
    inspire: "Inspire",
    transform: "Transform",
    description:
      "We craft exceptional digital experiences for entrepreneurs, brands, and creatives worldwide. Modern design meets innovative technology to deliver extraordinary results.",
    startProject: "Start Your Project",
    exploreWork: "Explore Our Work",
    design: "Design",
    designDesc: "Stunning visuals",
    performance: "Performance",
    performanceDesc: "Lightning fast",
    innovation: "Innovation",
    innovationDesc: "Cutting edge",
  },
  fr: {
    welcome: "Bienvenue au studio PFA",
    create: "Créer",
    inspire: "Inspirer",
    transform: "Transformer",
    description:
      "Nous créons des expériences numériques exceptionnelles pour les entrepreneurs, les marques et les créatifs du monde entier. Le design moderne rencontre la technologie innovante pour fournir des résultats extraordinaires.",
    startProject: "Démarrer votre projet",
    exploreWork: "Explorez nos travaux",
    design: "Design",
    designDesc: "Visuels époustouflants",
    performance: "Performance",
    performanceDesc: "Ultrarapide",
    innovation: "Innovation",
    innovationDesc: "Technologie de pointe",
  },
}

export default function Hero({ language }: HeroProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") {
      return
    }

    const raf = window.requestAnimationFrame(() => setIsVisible(true))

    return () => {
      window.cancelAnimationFrame(raf)
    }
  }, [])

  const t = translations[language]

  return (
    <section className="min-h-screen flex items-center justify-center pt-24 overflow-hidden relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-64 -right-32 w-[540px] h-[540px] bg-accent-purple/30 blur-3xl opacity-50 animate-blob" />
        <div className="absolute -bottom-72 -left-40 w-[640px] h-[640px] bg-accent-blue/40 blur-3xl opacity-40 animate-blob" style={{ animationDelay: "1.5s" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/60" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div
          className={`transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
          <div className="relative mb-12 pt-16">
            <span className="absolute left-1/2 top-0 -translate-x-1/2 px-6 py-3 rounded-full text-sm font-bold text-accent-red bg-accent-red/10 border border-accent-red/30 animate-bounce-in shadow-lg inline-flex">
              {t.welcome}
            </span>

            <SplitText
              key={language}
              text={`${t.create}
${t.inspire}
${t.transform}`}
              tag="h1"
              splitType="lines"
              className="text-8xl md:text-10xl lg:text-[140px] font-black mb-8 leading-tight tracking-tighter text-balance whitespace-pre-line"
              textAlign="center"
              from={{ opacity: 0, y: 80 }}
              to={{ opacity: 1, y: 0 }}
              delay={80}
              duration={0.8}
              ease="power3.out"
            />
          </div>

          <p className="text-xl md:text-2xl text-foreground/70 mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
            {t.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <button className="group px-10 py-5 rounded-2xl border-2 border-foreground/20 dark:border-white/20 bg-foreground/10 dark:bg-transparent text-foreground dark:text-white hover:bg-foreground/15 dark:hover:bg-white/10 transition-all font-bold text-lg hover:scale-110 hover:-translate-y-2 flex items-center justify-center gap-3">
              {t.startProject}
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </button>
            <button className="group px-10 py-5 rounded-2xl border-2 border-foreground/20 dark:border-white/20 bg-foreground/10 dark:bg-transparent text-foreground dark:text-white hover:bg-foreground/15 dark:hover:bg-white/10 transition-all font-bold text-lg hover:scale-110 hover:-translate-y-2">
              {t.exploreWork}
            </button>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              image: "https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=200&h=200&q=80",
              alt: language === "fr" ? "Designer travaillant sur une palette de couleurs" : "Designer working on color palette",
              title: t.design,
              desc: t.designDesc,
            },
            {
              image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=200&h=200&q=80",
              alt: language === "fr" ? "Serveurs haute performance" : "High performance servers",
              title: t.performance,
              desc: t.performanceDesc,
            },
            {
              image: "https://images.unsplash.com/photo-1523966211575-eb4a01e7dd51?auto=format&fit=crop&w=200&h=200&q=80",
              alt: language === "fr" ? "Equipe innovante travaillant sur un projet futuriste" : "Innovative team working on futuristic project",
              title: t.innovation,
              desc: t.innovationDesc,
            },
          ].map((item, i) => (
            <div
              key={item.title}
              className={`group relative h-64 overflow-hidden rounded-3xl p-[2px] bg-gradient-to-br from-accent-purple/40 via-accent-blue/35 to-accent-green/40 transition-all hover:shadow-2xl hover:-translate-y-4 animate-fadeInUp stagger-${i + 1}`}
              style={{ animationDelay: `${0.3 + i * 0.1}s` }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[calc(theme(borderRadius.3xl)-2px)] bg-background/90 dark:bg-background/50">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${item.image})` }}
                  role="img"
                  aria-label={item.alt}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/40 to-transparent" />
                <div className="relative z-10 h-full flex flex-col justify-end p-8 gap-2">
                  <h3 className="text-2xl font-bold">{item.title}</h3>
                  <p className="text-base text-foreground/70">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
