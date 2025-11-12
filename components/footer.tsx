"use client"

import Link from "next/link"
import { Linkedin, Instagram, Twitter, ArrowUp } from "lucide-react"
import type { Language } from "@/app/page"

interface FooterProps {
  language: Language
}

const translations = {
  en: {
    tagline: "Digital creativity redefined for the modern world.",
    navigation: "Navigation",
    services: "Services",
    followUs: "Follow Us",
    home: "Home",
    work: "Work",
    about: "About",
    contact: "Contact",
    pricing: "Pricing",
    design: "Design",
    development: "Development",
    branding: "Branding",
    strategy: "Strategy",
    copyright: "© 2025 PFA | Paris Fine Art. All rights reserved.",
    privacy: "Privacy",
    terms: "Terms",
  },
  fr: {
    tagline: "La créativité numérique redéfinie pour le monde moderne.",
    navigation: "Navigation",
    services: "Services",
    followUs: "Nous Suivre",
    home: "Accueil",
    work: "Travaux",
    about: "À Propos",
    contact: "Contact",
    pricing: "Tarifs",
    design: "Design",
    development: "Développement",
    branding: "Marque",
    strategy: "Stratégie",
    copyright: "© 2025 PFA | Paris Fine Art. Tous droits réservés.",
    privacy: "Confidentialité",
    terms: "Conditions",
  },
}

export default function Footer({ language }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const t = translations[language]

  return (
    <footer className="relative bg-card/50 border-t border-border py-16 px-6 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl animate-blob" />
        <div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl animate-blob"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="animate-fadeInUp">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pfa-logo-2XAcxsPRUeT6TXHdXAA23wEKKEJTHP.png"
                alt="PFA"
                className="w-12 h-12 object-contain"
              />
              <span className="font-bold text-lg bg-gradient-to-r from-accent-red to-accent-blue bg-clip-text text-transparent">
                PFA
              </span>
            </div>
            <p className="text-foreground/60 leading-relaxed font-medium">{t.tagline}</p>
          </div>

          {/* Quick Links */}
          <div className="animate-fadeInUp stagger-2">
            <h3 className="font-bold text-lg mb-4">{t.navigation}</h3>
            <ul className="space-y-3 text-foreground/60">
              {[
                { label: t.home, href: "#" },
                { label: t.work, href: "#work" },
                { label: t.about, href: "#about" },
                { label: t.contact, href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-accent-blue transition-colors font-medium">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="animate-fadeInUp stagger-3">
            <h3 className="font-bold text-lg mb-4">{t.services}</h3>
            <ul className="space-y-3 text-foreground/60">
              {[t.design, t.development, t.branding, t.strategy].map((service) => (
                <li key={service} className="font-medium">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="animate-fadeInUp stagger-4">
            <h3 className="font-bold text-lg mb-4">{t.followUs}</h3>
            <div className="flex gap-3">
              {[
                {
                  icon: Linkedin,
                  href: "https://linkedin.com",
                  label: "LinkedIn",
                  color: "from-accent-blue to-accent-purple",
                },
                {
                  icon: Instagram,
                  href: "https://instagram.com",
                  label: "Instagram",
                  color: "from-accent-red to-accent-orange",
                },
                {
                  icon: Twitter,
                  href: "https://twitter.com",
                  label: "Twitter",
                  color: "from-accent-blue to-accent-green",
                },
              ].map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${social.color} hover:shadow-lg transition-all hover:scale-110 flex items-center justify-center text-white`}
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-foreground/60 font-medium">{t.copyright}</p>
          <div className="flex gap-6">
            {[
              { label: t.privacy, href: "#" },
              { label: t.terms, href: "#" },
              { label: t.contact, href: "#contact" },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-foreground/60 hover:text-accent-blue transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <button
            onClick={scrollToTop}
            className="ml-auto group p-3 rounded-xl bg-gradient-to-br from-accent-red to-accent-blue text-white hover:shadow-lg transition-all hover:scale-110 hover:-translate-y-1"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  )
}
