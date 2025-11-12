"use client"

import { useState, useRef, useEffect } from "react"
import { Send, MessageCircle, X } from "lucide-react"
import type { Language } from "@/app/page"

interface AIAgentProps {
  language: Language
}

const translations = {
  en: {
    chatWithAI: "Chat with AI",
    askQuestion: "Ask me anything about PFA...",
    send: "Send",
    welcome: "Hi! I'm the PFA AI Assistant. How can I help you today?",
    placeholder: "Type your question...",
  },
  fr: {
    chatWithAI: "Discuter avec l'IA",
    askQuestion: "Posez-moi une question sur PFA...",
    send: "Envoyer",
    welcome: "Bonjour! Je suis l'assistant IA de PFA. Comment puis-je vous aider aujourd'hui?",
    placeholder: "Tapez votre question...",
  },
}

export default function AIAgent({ language }: AIAgentProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Array<{ type: "user" | "ai"; content: string }>>([
    { type: "ai", content: translations[language].welcome },
  ])
  const [input, setInput] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return

    // Add user message
    setMessages((prev) => [...prev, { type: "user", content: input }])

    // Simulate AI response
    setTimeout(() => {
      const responses =
        language === "en"
          ? [
              "That's a great question! We specialize in creating stunning digital experiences.",
              "At PFA, we combine design excellence with cutting-edge technology.",
              "Our team is ready to help bring your vision to life!",
              "Would you like to know more about our services?",
            ]
          : [
              "C'est une excellente question! Nous nous spécialisons dans la création d'expériences numériques magnifiques.",
              "Chez PFA, nous combinons l'excellence du design avec la technologie de pointe.",
              "Notre équipe est prête à vous aider à concrétiser votre vision!",
              "Aimeriez-vous en savoir plus sur nos services?",
            ]

      const randomResponse = responses[Math.floor(Math.random() * responses.length)]
      setMessages((prev) => [...prev, { type: "ai", content: randomResponse }])
    }, 500)

    setInput("")
  }

  const t = translations[language]

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-40 w-16 h-16 rounded-full bg-gradient-to-br from-accent-cyan to-accent-purple text-foreground dark:text-white shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center group animate-bounce"
        aria-label="Open chat"
      >
        <MessageCircle className="w-6 h-6 group-hover:scale-125 transition-transform" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-8 z-50 w-96 h-[500px] bg-background border-2 border-accent-cyan rounded-2xl shadow-2xl flex flex-col animate-slideInUp">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border bg-gradient-to-r from-accent-cyan/20 to-accent-purple/20">
            <h3 className="font-bold text-foreground dark:text-white text-lg">{t.chatWithAI}</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-foreground/10 rounded-lg transition-all"
              aria-label="Close chat"
            >
              <X className="w-5 h-5 text-foreground dark:text-white" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"} animate-fadeInUp`}>
                <div
                  className={`max-w-xs px-4 py-2 rounded-2xl ${
                    msg.type === "user"
                      ? "bg-accent-cyan/90 text-foreground dark:text-white rounded-br-none"
                      : "bg-card border border-border text-foreground rounded-bl-none"
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder={t.placeholder}
              className="flex-1 px-4 py-2 rounded-xl bg-secondary border border-border focus:outline-none focus:border-accent-cyan transition-all text-sm"
            />
            <button
              onClick={handleSend}
              className="p-2 rounded-xl bg-gradient-to-r from-accent-cyan/90 to-accent-purple/90 text-foreground dark:text-white hover:scale-105 transition-all"
              aria-label="Send message"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
