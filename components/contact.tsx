"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Mail, Phone, MapPin, Send } from "lucide-react"
import type { Language } from "@/app/page"

interface ContactProps {
  language: Language
}

const translations = {
  en: {
    getInTouch: "Get In Touch",
    workTogether: "Let's Work Together",
    workTogetherDesc: "Have a project in mind? Get in touch and let's create something extraordinary",
    email: "Email",
    phone: "Phone",
    location: "Location",
    emailValue: "hello@pfa-studio.com",
    phoneValue: "+33 1 XX XX XX XX",
    locationValue: "Paris, France",
    name: "Your Name",
    emailPlaceholder: "Your Email",
    message: "Your Message",
    send: "Send Message",
    sent: "Message Sent! ✓",
    thanks: "Thank you! We'll get back to you soon.",
  },
  fr: {
    getInTouch: "Nous Contacter",
    workTogether: "Travaillons Ensemble",
    workTogetherDesc: "Vous avez un projet en tête? Contactez-nous et créons quelque chose d'extraordinaire",
    email: "Email",
    phone: "Téléphone",
    location: "Localisation",
    emailValue: "hello@pfa-studio.com",
    phoneValue: "+33 1 XX XX XX XX",
    locationValue: "Paris, France",
    name: "Votre Nom",
    emailPlaceholder: "Votre Email",
    message: "Votre Message",
    send: "Envoyer le Message",
    sent: "Message Envoyé! ✓",
    thanks: "Merci! Nous vous recontacterons bientôt.",
  },
}

export default function Contact({ language }: ContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setIsSubmitted(true)
    setFormData({ name: "", email: "", message: "" })
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  const t = translations[language]

  return (
    <section
      id="contact"
      className="py-32 px-6 relative overflow-hidden bg-gradient-to-b from-background via-orange-500/5 to-background"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -right-40 w-96 h-96 bg-accent-red/5 rounded-full blur-3xl animate-blob" />
        <div
          className="absolute bottom-40 -left-40 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl animate-blob"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div ref={ref} className={`transform transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <div className="text-center mb-16 animate-fadeInUp">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-bold text-accent-purple bg-accent-purple/10 border border-accent-purple/30 mb-4">
              {t.getInTouch}
            </span>
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-accent-red via-accent-blue to-accent-green bg-clip-text text-transparent">
              {t.workTogether}
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto font-medium">{t.workTogetherDesc}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: Mail, label: t.email, value: t.emailValue, color: "from-accent-red to-accent-orange" },
              { icon: Phone, label: t.phone, value: t.phoneValue, color: "from-accent-blue to-accent-purple" },
              { icon: MapPin, label: t.location, value: t.locationValue, color: "from-accent-green to-accent-blue" },
            ].map((contact, i) => {
              const Icon = contact.icon
              return (
                <div
                  key={contact.label}
                  className={`group relative rounded-2xl p-[2px] bg-gradient-to-br ${contact.color} transition-all duration-500 transform hover:shadow-2xl hover:-translate-y-2 animate-fadeInUp stagger-${i + 1}`}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="relative z-10 h-full w-full rounded-[calc(theme(borderRadius.2xl)-2px)] bg-card/70 dark:bg-card/40 border border-border/50 p-8 backdrop-blur-sm">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${contact.color} mb-4 flex items-center justify-center text-white dark:text-foreground group-hover:scale-125 transition-transform duration-300`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <p className="text-sm text-foreground/60 mb-2 font-semibold">{contact.label}</p>
                    <p className="font-bold text-lg">{contact.value}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-accent-red to-accent-blue rounded-3xl blur-xl opacity-20 transition-opacity" />

            <div className="relative rounded-3xl p-[2px] bg-gradient-to-br from-accent-red/70 via-accent-blue/50 to-accent-purple/60">
              <div className="bg-card/70 dark:bg-card/40 border border-border/60 rounded-[calc(theme(borderRadius.3xl)-2px)] p-8 md:p-12 backdrop-blur-sm hover:border-accent-blue/70 transition-all duration-300">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <input
                  type="text"
                  placeholder={t.name}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="px-6 py-4 rounded-xl border border-border bg-background/50 focus:bg-background focus:outline-none focus:border-accent-blue transition-all duration-300 font-medium placeholder:text-foreground/40"
                />
                <input
                  type="email"
                  placeholder={t.emailPlaceholder}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="px-6 py-4 rounded-xl border border-border bg-background/50 focus:bg-background focus:outline-none focus:border-accent-blue transition-all duration-300 font-medium placeholder:text-foreground/40"
                />
              </div>
              <textarea
                placeholder={t.message}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={5}
                className="w-full px-6 py-4 rounded-xl border border-border bg-background/50 focus:bg-background focus:outline-none focus:border-accent-blue transition-all duration-300 mb-6 font-medium placeholder:text-foreground/40"
              />
              <button
                type="submit"
                className="w-full md:w-auto group px-8 py-4 bg-gradient-to-r from-accent-red to-accent-blue text-white dark:text-foreground font-bold rounded-xl hover:shadow-2xl transition-all hover:scale-105 hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                {isSubmitted ? t.sent : t.send}
                <Send
                  className={`w-5 h-5 group-hover:translate-x-1 transition-transform ${isSubmitted ? "scale-110" : ""}`}
                />
              </button>

              {isSubmitted && (
                <div className="mt-4 p-4 rounded-xl bg-accent-green/10 border border-accent-green/50 text-accent-green font-semibold text-center animate-bounce-in">
                  {t.thanks}
                </div>
              )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
