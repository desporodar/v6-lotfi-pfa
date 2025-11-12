"use client"

import { useMemo } from "react"
import dynamic from "next/dynamic"

const LiquidEther = dynamic(() => import("@/components/LiquidEther"), {
  ssr: false,
})

export default function SiteBackground() {
  const colors = useMemo(() => ["#5227FF", "#FF9FFC", "#B19EEF"], [])

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      <LiquidEther className="absolute inset-0" colors={colors} autoIntensity={1.6} />
      <div className="absolute inset-0 bg-gradient-to-br from-background/70 via-background/40 to-background/70" />
    </div>
  )
}
