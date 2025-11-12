import { NextRequest, NextResponse } from "next/server"
import { GoogleGenerativeAI } from "@google/generative-ai"
import { buildPricingSummary, buildServicesSummary } from "@/lib/chathelp/context"
import type { Language } from "@/app/page"

const MODEL_NAME = "gemini-2.0-flash-001"

function assertEnv(key: string): string {
  const value = process.env[key]
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`)
  }
  return value
}

// Initialize with the API key directly for now
const genAI = new GoogleGenerativeAI("AIzaSyDf8NUxJ0g3IUbpRnc1ECOj6ipeyuVczBQ")

const BASE_SYSTEM_PROMPT = `You are chatHELP, the concierge AI for PFA Studio (Paris Fine Art Studio).
Your mission is to help prospective clients understand our services, pricing, and next steps.
Always be concise, friendly, and conversion-focused.
` as const

type ChatMessage = {
  role: "user" | "assistant"
  content: string
}

function buildSystemInstruction(language: Language) {
  const services = buildServicesSummary(language)
  const pricing = buildPricingSummary(language)
  const cta =
    language === "fr"
      ? "Concluez en invitant l'utilisateur à réserver un appel découverte ou à demander un devis détaillé."
      : "Close by inviting the visitor to book a discovery call or request a tailored proposal."

  return `${BASE_SYSTEM_PROMPT}
=== Services ===
${services}

=== Pricing ===
${pricing}

${cta}
Rules:
- Answer in ${language === "fr" ? "French" : "English"} unless the user switches language.
- Mention relevant benefits or bundles when it helps the client decision.
- If you lack information, offer to connect with a human strategist.`
}

function mapHistory(messages: ChatMessage[]) {
  return messages.map((message) => ({
    role: message.role === "assistant" ? "model" : "user",
    parts: [{ text: message.content }],
  }))
}

export async function POST(req: NextRequest) {
  try {
    const { messages, language = "en" }: { messages?: ChatMessage[]; language?: Language } = await req.json()

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "messages array is required" }, { status: 400 })
    }

    const systemInstruction = buildSystemInstruction(language)
    const model = genAI.getGenerativeModel({ model: MODEL_NAME, systemInstruction })

    const result = await model.generateContent({
      contents: mapHistory(messages),
    })

    const reply = result.response.text()

    return NextResponse.json({ reply })
  } catch (error) {
    console.error("chatHELP error", error)
    return NextResponse.json({ error: "Unable to generate a response right now." }, { status: 500 })
  }
}
