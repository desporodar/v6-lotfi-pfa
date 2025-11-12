"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Menu, X, Moon, Sun, Linkedin, Instagram, Twitter } from "lucide-react"
import type { Language } from "@/app/page"

interface HeaderProps {
  theme: string
  toggleTheme: () => void
  language: Language
  toggleLanguage: () => void
}

const translations = {
  en: {
    work: "Work",
    about: "About",
    services: "Services",
    contact: "Contact",
    pricing: "Pricing",
  },
  fr: {
    work: "Projets",
    about: "À Propos",
    services: "Services",
    contact: "Contact",
    pricing: "Tarifs",
  },
}

export default function Header({ theme, toggleTheme, language, toggleLanguage }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      setIsHidden(currentY > lastScrollY.current && currentY > 80 && !isOpen && !isMenuOpen)
      lastScrollY.current = currentY
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isOpen, isMenuOpen])

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setIsMenuOpen(false)
      }
    }

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClick)
    }

    return () => document.removeEventListener("mousedown", handleClick)
  }, [isMenuOpen])

  const t = translations[language]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-background/70 border-b-2 border-border transition-transform duration-300 ${
        isHidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent-red/5 rounded-full blur-3xl animate-blob" />
        <div
          className="absolute -bottom-20 -left-40 w-60 h-60 bg-accent-blue/5 rounded-full blur-3xl animate-blob"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo and Title */}
        <Link href="#" className="flex items-center gap-3 group animate-slideInLeft">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pfa-logo-2XAcxsPRUeT6TXHdXAA23wEKKEJTHP.png"
            alt="PFA Logo"
            className="w-14 h-14 object-contain transition-transform group-hover:scale-110"
          />
          <div className="hidden sm:flex flex-col">
            <span className="font-black text-xl bg-gradient-to-r from-accent-red via-accent-blue to-accent-green bg-clip-text text-transparent animate-gradient-shift">
              PFA
            </span>
            <span className="text-xs text-foreground/60 font-medium tracking-wide uppercase">Paris Fine Art</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {["work", "services", "pricing", "about", "contact"].map((item, i) => (
            <Link
              key={item}
              href={`#${item}`}
              className={`text-sm font-bold text-foreground/80 hover:text-accent-red transition-all duration-300 relative group animate-slideInDown stagger-${i + 1}`}
            >
              {t[item as keyof typeof t]}
              <span className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-accent-red to-accent-blue transition-all group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Social Links */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-accent-blue/10 hover:bg-accent-blue text-accent-blue hover:text-primary-foreground transition-all duration-300 hover:scale-110 animate-slideInRight"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-accent-red/10 hover:bg-accent-red text-accent-red hover:text-primary-foreground transition-all duration-300 hover:scale-110 animate-slideInRight stagger-2"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-accent-blue/10 hover:bg-accent-blue text-accent-blue hover:text-primary-foreground transition-all duration-300 hover:scale-110 animate-slideInRight stagger-3"
              aria-label="Twitter"
            >
              <Twitter className="w-4 h-4" />
            </a>
          </div>

          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="px-3 py-2 rounded-lg border border-foreground/10 hover:border-accent-blue text-foreground/80 hover:text-foreground transition-all text-sm font-bold"
            >
              Menu
            </button>

            {isMenuOpen && (
              <nav className="absolute right-0 mt-2 w-48 rounded-2xl border border-border bg-background shadow-xl overflow-hidden">
                <ul className="flex flex-col">
                  {[
                    { label: t.work, href: "#work" },
                    { label: t.services, href: "#services" },
                    { label: t.pricing, href: "#pricing" },
                    { label: t.about, href: "#about" },
                    { label: t.contact, href: "#contact" },
                  ].map((item, index) => (
                    <li
                      key={item.label}
                      className={`animate-fadeInUp stagger-${index + 1}`}
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <Link
                        href={item.href}
                        className="block px-4 py-3 text-sm text-foreground/80 hover:bg-foreground/10 hover:text-foreground transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>

          <button
            onClick={toggleLanguage}
            className="px-3 py-2 rounded-lg bg-accent-green/10 hover:bg-accent-green text-accent-green hover:text-primary-foreground transition-all duration-300 text-sm font-bold"
            aria-label="Toggle language"
          >
            {language === "en" ? "FR" : "EN"}
          </button>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 text-accent-blue dark:text-accent-green transition-all duration-300 animate-slideInRight hover:scale-110"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-foreground/10 transition-colors"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="md:hidden border-t border-border bg-background/95 animate-slideInDown">
          <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4">
            {["work", "services", "pricing", "about", "contact"].map((item, i) => (
              <Link
                key={item}
                href={`#${item}`}
                className={`text-sm font-bold text-foreground/80 hover:text-accent-red transition-colors py-2 animate-fadeInUp stagger-${i + 1}`}
                onClick={() => setIsOpen(false)}
              >
                {t[item as keyof typeof t]}
              </Link>
            ))}
            <div className="flex gap-3 mt-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-accent-blue/10 text-accent-blue hover:bg-accent-blue hover:text-primary-foreground transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-accent-red/10 text-accent-red hover:bg-accent-red hover:text-primary-foreground transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-accent-blue/10 text-accent-blue hover:bg-accent-blue hover:text-primary-foreground transition-all"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
