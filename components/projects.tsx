"use client"

import { useRef, useEffect, useState } from "react"
import { ExternalLink, ArrowUpRight } from "lucide-react"
import type { Language } from "@/app/page"

interface ProjectsProps {
  language: Language
}

const translations = {
  en: {
    latestProjects: "Latest Projects",
    projects: "Featured Projects",
    projectsDesc: "Explore our most recent and impactful design work",
    viewProject: "View Project",
  },
  fr: {
    latestProjects: "Derniers Projets",
    projects: "Projets Phares",
    projectsDesc: "Explorez nos travaux de design les plus récents et impactants",
    viewProject: "Voir le projet",
  },
}

const projectsData = [
  {
    id: 1,
    title: "Web Design Agency",
    category: "Web Design",
    description: "Modern agency showcase",
    image: "/web-design-agency-portfolio-website.jpg",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    id: 2,
    title: "SaaS Dashboard",
    category: "UI/UX",
    description: "Analytics platform",
    image: "/saas-dashboard-analytics-interface.jpg",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: 3,
    title: "E-Commerce Store",
    category: "Web Design",
    description: "Shopping experience",
    image: "/ecommerce-store-website-interface.jpg",
    gradient: "from-green-500 to-teal-500",
  },
]

export default function Projects({ language }: ProjectsProps) {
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

    containerRef.current?.querySelectorAll(".project-card").forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const t = translations[language]

  return (
    <section className="py-32 px-6 relative overflow-hidden bg-gradient-to-b from-background via-purple-500/5 to-background">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -right-40 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl animate-blob" />
        <div
          className="absolute bottom-40 -left-40 w-96 h-96 bg-accent-cyan/5 rounded-full blur-3xl animate-blob"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-20 animate-fadeInUp">
          <span className="inline-block px-4 py-2 rounded-full text-sm font-bold text-accent-purple bg-accent-purple/10 border border-accent-purple/30 mb-4">
            {t.latestProjects}
          </span>
          <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-accent-purple via-accent-blue to-accent-cyan bg-clip-text text-transparent">
            {t.projects}
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">{t.projectsDesc}</p>
        </div>

        <div ref={containerRef} className="grid md:grid-cols-3 gap-6">
          {projectsData.map((project, index) => (
            <div
              key={project.id}
              data-index={index}
              className={`project-card group relative rounded-2xl p-[2px] bg-gradient-to-br ${project.gradient} cursor-pointer transition-all duration-500 transform ${inView.includes(index) ? "animate-scaleIn" : "opacity-0"}`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[calc(theme(borderRadius.2xl)-2px)] border border-border/50 bg-card/70 dark:bg-card/40">
                <div className="aspect-video overflow-hidden bg-gradient-to-br from-secondary to-card relative">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-2xl font-bold mb-1">{project.title}</h3>
                        <p className="text-sm text-foreground/70">{project.category}</p>
                      </div>
                      <div
                        className={`w-10 h-10 rounded-lg bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
                      >
                        <ArrowUpRight className="w-5 h-5 text-white dark:text-foreground" />
                      </div>
                    </div>
                    <p className="text-sm text-foreground/70 mb-4">{project.description}</p>
                    <button
                      className={`w-full px-4 py-2 rounded-lg bg-gradient-to-r ${project.gradient} text-white dark:text-foreground text-sm font-bold hover:shadow-lg transition-all hover:scale-105 flex items-center justify-center gap-2`}
                    >
                      {t.viewProject} <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
