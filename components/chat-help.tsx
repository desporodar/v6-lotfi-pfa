"use client"

import { useEffect, useRef, useState } from "react"

export type ChatHelpMessage = {
  role: "user" | "assistant"
  content: string
}

interface ChatHelpProps {
  language: "en" | "fr"
}

export default function ChatHelp({ language }: ChatHelpProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatHelpMessage[]>([])
  const [input, setInput] = useState("")
  const [isSending, setIsSending] = useState(false)
  const bottomRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isOpen])

  const handleSubmit = async () => {
    if (!input.trim() || isSending) return

    const userMessage: ChatHelpMessage = { role: "user", content: input.trim() }
    const nextMessages = [...messages, userMessage]
    setMessages(nextMessages)
    setInput("")
    setIsSending(true)

    try {
      const response = await fetch("/api/chathelp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages, language }),
      })

      const data = await response.json()
      const reply = typeof data.reply === "string" && data.reply.length > 0 ? data.reply : null

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            reply ??
            (language === "fr"
              ? "Je rencontre un problème pour répondre. Pourriez-vous réessayer plus tard ou nous contacter directement ?"
              : "I’m having trouble responding right now. Please try again later or contact our team directly."),
        },
      ])
    } catch (error) {
      console.error("chatHELP fetch error", error)
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            language === "fr"
              ? "Une erreur est survenue. Rejoignez-nous via le formulaire de contact ou réessayez."
              : "Something went wrong. Please reach out through the contact form or try again.",
        },
      ])
    } finally {
      setIsSending(false)
    }
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div className="w-[320px] sm:w-[380px] rounded-3xl border border-border bg-background/90 shadow-2xl overflow-hidden">
          <header className="px-4 py-3 flex items-center justify-between bg-gradient-to-r from-accent-blue/15 to-accent-purple/15">
            <div>
              <p className="text-sm font-semibold text-foreground dark:text-white">Chat with IA</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full bg-foreground/10 hover:bg-foreground/20 transition-colors px-2 py-1 text-xs"
            >
              {language === "fr" ? "Fermer" : "Close"}
            </button>
          </header>

          <div className="max-h-[360px] overflow-y-auto px-4 py-3 space-y-3 text-sm">
            {messages.map((message, idx) => (
              <div
                key={idx}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <span
                  className={`inline-block rounded-2xl px-3 py-2 whitespace-pre-line leading-relaxed ${
                    message.role === "user"
                      ? "bg-accent-blue/90 text-foreground dark:text-white"
                      : "bg-card/80 border border-border text-foreground"
                  }`}
                >
                  {message.content}
                </span>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <div className="border-t border-border bg-card/50 p-3">
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full resize-none rounded-2xl border border-border bg-background/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue"
              rows={2}
              placeholder={
                language === "fr"
                  ? "Décrivez votre projet ou posez une question..."
                  : "Describe your project or ask a question..."
              }
              disabled={isSending}
            />
            <button
              onClick={handleSubmit}
              disabled={isSending}
              className="mt-2 w-full rounded-2xl bg-gradient-to-r from-accent-blue/90 to-accent-purple/90 text-foreground dark:text-white font-semibold py-2 disabled:opacity-60"
            >
              {isSending ? (language === "fr" ? "Envoi..." : "Sending...") : language === "fr" ? "Envoyer" : "Send"}
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="rounded-full bg-gradient-to-r from-accent-blue/90 to-accent-purple/90 text-foreground dark:text-white px-5 py-3 font-semibold shadow-xl hover:shadow-2xl transition-all"
      >
        {isOpen
          ? language === "fr"
            ? "Masquer chatHELP"
            : "Hide chatHELP"
          : language === "fr"
            ? "Discuter avec chatHELP"
            : "Chat with chatHELP"}
      </button>
    </div>
  )
}
