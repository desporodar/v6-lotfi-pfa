"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import Services from "@/components/services"
import Portfolio from "@/components/portfolio"
import Dashboard from "@/components/dashboard"
import Projects from "@/components/projects"
import Pricing from "@/components/pricing"
import About from "@/components/about"
import AiAgent from "@/components/ai-agent"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import ChatHelp from "@/components/chat-help"

export type Language = "en" | "fr"

export default function Home() {
  const [theme, setTheme] = useState("light")
  const [language, setLanguage] = useState<Language>("en")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") {
      return
    }

    let cancelled = false

    const applyPreferences = () => {
      if (cancelled) {
        return
      }

      const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches
      const saved = window.localStorage.getItem("theme")
      const savedLang = (window.localStorage.getItem("language") as Language) || "en"
      const initialTheme = saved || (isDark ? "dark" : "light")

      setTheme(initialTheme)
      setLanguage(savedLang)
      document.documentElement.classList.toggle("dark", initialTheme === "dark")
      setMounted(true)
    }

    const raf = window.requestAnimationFrame(applyPreferences)

    return () => {
      cancelled = true
      window.cancelAnimationFrame(raf)
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light"
    setTheme(newTheme)
    localStorage.setItem("theme", newTheme)
    document.documentElement.classList.toggle("dark", newTheme === "dark")
  }

  const toggleLanguage = () => {
    const newLang = language === "en" ? "fr" : "en"
    setLanguage(newLang)
    localStorage.setItem("language", newLang)
  }

  if (!mounted) return null

  return (
    <div className="overflow-hidden">
      <Header theme={theme} toggleTheme={toggleTheme} language={language} toggleLanguage={toggleLanguage} />
      <Hero language={language} />
      <Services language={language} />
      <Portfolio language={language} />
      <Dashboard language={language} />
      <Projects language={language} />
      <Pricing language={language} />
      <About language={language} />
      <AiAgent language={language} />
      <Contact language={language} />
      <Footer language={language} />
      <ChatHelp language={language} />
    </div>
  )
}
