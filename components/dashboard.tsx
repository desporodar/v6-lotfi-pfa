"use client"

import { useRef, useEffect, useState } from "react"
import { TrendingUp, Users, Target, Zap, BarChart3, PieChartIcon } from "lucide-react"
import type { Language } from "@/app/page"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import CountUp from "@/components/ui/count-up"

interface DashboardProps {
  language: Language
}

const translations = {
  en: {
    strategicInsights: "Strategic Insights",
    dashboard: "Performance Dashboard",
    dashboardDesc: "Our data-driven approach ensures your project achieves maximum ROI with measurable results",
    clientGrowth: "Client Growth",
    projectsCompleted: "Projects Completed",
    conversionRate: "Conversion Rate",
    teamEfficiency: "Team Efficiency",
    strategy: "Our Strategy",
    strategyDesc: "We combine creative excellence with strategic planning to deliver results that matter",
    strategyPoints: [
      { title: "Discovery", desc: "Deep dive into your brand, market, and goals" },
      { title: "Strategy", desc: "Data-driven roadmap tailored to your vision" },
      { title: "Design", desc: "Aesthetic excellence that drives engagement" },
      { title: "Development", desc: "High-performance technology implementation" },
      { title: "Optimization", desc: "Continuous improvement and scaling" },
      { title: "Growth", desc: "Long-term partnerships and success" },
    ],
  },
  fr: {
    strategicInsights: "Aperçus Stratégiques",
    dashboard: "Tableau de Bord de Performance",
    dashboardDesc:
      "Notre approche basée sur les données garantit que votre projet atteigne un ROI maximal avec des résultats mesurables",
    clientGrowth: "Croissance des Clients",
    projectsCompleted: "Projets Complétés",
    conversionRate: "Taux de Conversion",
    teamEfficiency: "Efficacité de l'Équipe",
    strategy: "Notre Stratégie",
    strategyDesc:
      "Nous combinons l'excellence créative avec la planification stratégique pour livrer des résultats qui comptent",
    strategyPoints: [
      { title: "Découverte", desc: "Plongée profonde dans votre marque, marché et objectifs" },
      { title: "Stratégie", desc: "Feuille de route basée sur les données adaptée à votre vision" },
      { title: "Design", desc: "Excellence esthétique qui génère l'engagement" },
      { title: "Développement", desc: "Implémentation technologique haute performance" },
      { title: "Optimisation", desc: "Amélioration continue et mise à l'échelle" },
      { title: "Croissance", desc: "Partenariats à long terme et succès" },
    ],
  },
}

const growthData = [
  { month: "Jan", value: 40 },
  { month: "Feb", value: 65 },
  { month: "Mar", value: 78 },
  { month: "Apr", value: 92 },
  { month: "May", value: 110 },
  { month: "Jun", value: 135 },
]

const projectsData = [
  { category: "Design", value: 35, fill: "#e63946" },
  { category: "Development", value: 28, fill: "#1d3557" },
  { category: "Strategy", value: 22, fill: "#06d6a0" },
  { category: "Optimization", value: 15, fill: "#f1c40f" },
]

const metricsData = [
  { name: "Week 1", efficiency: 75, performance: 68 },
  { name: "Week 2", efficiency: 82, performance: 75 },
  { name: "Week 3", efficiency: 88, performance: 82 },
  { name: "Week 4", efficiency: 95, performance: 90 },
]

export default function Dashboard({ language }: DashboardProps) {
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

  const t = translations[language]

  return (
    <section
      id="dashboard"
      className="py-32 px-6 relative overflow-hidden bg-gradient-to-b from-background via-purple-500/5 to-background"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl animate-blob" />
        <div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-green/5 rounded-full blur-3xl animate-blob"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div ref={ref} className={`transform transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          {/* Header */}
          <div className="text-center mb-16 animate-fadeInUp">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-bold text-accent-purple bg-accent-purple/10 border border-accent-purple/30 mb-4">
              {t.strategicInsights}
            </span>
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-accent-purple to-accent-blue bg-clip-text text-transparent">
              {t.dashboard}
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto font-medium">{t.dashboardDesc}</p>
          </div>

          {/* Charts Grid */}
          <div className="grid lg:grid-cols-3 gap-6 mb-16">
            {/* Growth Chart */}
            <div className="lg:col-span-2 rounded-3xl p-[2px] bg-gradient-to-br from-accent-purple/60 via-accent-blue/40 to-accent-green/60 transition-all duration-500 hover:shadow-2xl">
              <Card className="bg-card/60 border border-border/60 rounded-[calc(theme(borderRadius.3xl)-2px)] backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-accent-red" />
                    {t.clientGrowth}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={growthData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgb(100,100,100)" opacity={0.1} />
                      <XAxis dataKey="month" stroke="currentColor" />
                      <YAxis stroke="currentColor" />
                      <Tooltip
                        contentStyle={{ backgroundColor: "rgb(30,30,30)", border: "1px solid rgb(100,100,100)" }}
                      />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="#e63946"
                        strokeWidth={2}
                        dot={{ fill: "#e63946", r: 4 }}
                        activeDot={{ r: 6 }}
                        name="Growth (%)"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Metrics Card */}
            <div className="flex flex-col gap-4">
              {[
                {
                  icon: Target,
                  label: t.projectsCompleted,
                  value: 150,
                  suffix: "+",
                  gradient: "from-accent-red to-accent-purple",
                },
                {
                  icon: Zap,
                  label: t.conversionRate,
                  value: 85,
                  suffix: "%",
                  gradient: "from-accent-blue to-accent-green",
                },
                {
                  icon: Users,
                  label: t.teamEfficiency,
                  value: 98,
                  suffix: "%",
                  gradient: "from-accent-green to-accent-gold",
                },
              ].map((item, i) => {
                const Icon = item.icon
                return (
                  <div
                    key={i}
                    className={`rounded-2xl p-[2px] bg-gradient-to-br ${item.gradient} transition-all duration-500 hover:shadow-2xl`}
                  >
                    <Card className="border border-border/60 bg-card/70 rounded-[calc(theme(borderRadius.2xl)-2px)] backdrop-blur-sm">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-12 h-12 rounded-lg bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white`}
                          >
                            <Icon className="w-6 h-6" />
                          </div>
                          <div>
                            <p className="text-sm text-foreground/70 font-medium">{item.label}</p>
                            <p className="text-2xl font-black bg-gradient-to-r from-accent-red to-accent-blue bg-clip-text text-transparent">
                              <CountUp to={item.value} duration={1.6} />
                              {item.suffix}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Performance & Distribution */}
          <div className="grid lg:grid-cols-2 gap-6 mb-16">
            {/* Performance Metrics */}
            <div className="rounded-3xl p-[2px] bg-gradient-to-br from-accent-blue/60 via-accent-purple/40 to-accent-green/60 transition-all duration-500 hover:shadow-2xl">
              <Card className="bg-card/60 border border-border/60 rounded-[calc(theme(borderRadius.3xl)-2px)] backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-accent-blue" />
                    Performance Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={metricsData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgb(100,100,100)" opacity={0.1} />
                      <XAxis dataKey="name" stroke="currentColor" />
                      <YAxis stroke="currentColor" />
                      <Tooltip
                        contentStyle={{ backgroundColor: "rgb(30,30,30)", border: "1px solid rgb(100,100,100)" }}
                      />
                      <Legend />
                      <Bar dataKey="efficiency" fill="#06d6a0" name="Efficiency" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="performance" fill="#1d3557" name="Performance" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Project Distribution */}
            <div className="rounded-3xl p-[2px] bg-gradient-to-br from-accent-green/60 via-accent-blue/40 to-accent-purple/60 transition-all duration-500 hover:shadow-2xl">
              <Card className="bg-card/60 border border-border/60 rounded-[calc(theme(borderRadius.3xl)-2px)] backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChartIcon className="w-5 h-5 text-accent-green" />
                    Project Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                      <Pie
                        data={projectsData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={{ fill: "currentColor" }}
                        outerRadius={80}
                        dataKey="value"
                      >
                        {projectsData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ backgroundColor: "rgb(30,30,30)", border: "1px solid rgb(100,100,100)" }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Strategy Section */}
          <div className="rounded-[32px] p-[2px] bg-gradient-to-br from-accent-purple/60 via-accent-blue/40 to-accent-green/60 overflow-hidden transition-all duration-500 hover:shadow-2xl">
            <div className="bg-card/60 border border-border/60 rounded-[30px] p-12 relative group backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/10 to-accent-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <h3 className="text-4xl font-black mb-2 bg-gradient-to-r from-accent-purple to-accent-blue bg-clip-text text-transparent">
                  {t.strategy}
                </h3>
                <p className="text-lg text-foreground/70 mb-10 font-medium max-w-2xl">{t.strategyDesc}</p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {t.strategyPoints.map((point, i) => (
                    <div
                      key={i}
                      className="rounded-2xl p-[2px] bg-gradient-to-br from-accent-purple/50 via-accent-blue/40 to-accent-green/40 transition-all duration-500 hover:shadow-xl"
                    >
                      <div className="p-6 rounded-[calc(theme(borderRadius.2xl)-2px)] bg-background/60 border border-border/50 backdrop-blur-sm group/item">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center text-white font-bold text-sm flex-shrink-0 group-hover/item:scale-110 transition-transform">
                            {i + 1}
                          </div>
                          <h4 className="text-lg font-bold text-foreground">{point.title}</h4>
                        </div>
                        <p className="text-sm text-foreground/70 leading-relaxed">{point.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
