"use client"

import { WeatherCard } from "@/components/dashboard/weather-card"
import { CropPricesCard } from "@/components/dashboard/crop-prices-card"
import { useTranslation } from "react-i18next"
import { Sprout, Users, TrendingUp, ShoppingCart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useState, useEffect } from "react"
import { DashboardSkeleton } from "@/components/ui/loading-skeleton"

export default function DashboardPage() {
  const { t } = useTranslation()
  const [isLoading, setIsLoading] = useState(true)

  const stats = [
    { icon: Sprout, value: "2,450", labelKey: "activeFarmers", gradient: "from-emerald-500 to-green-600" },
    { icon: ShoppingCart, value: "1,280", labelKey: "cropsListed", gradient: "from-amber-500 to-yellow-600" },
    { icon: TrendingUp, value: "₹45L", labelKey: "totalSales", gradient: "from-teal-500 to-cyan-600" },
    { icon: Users, value: "890", labelKey: "buyers", gradient: "from-lime-500 to-green-600" },
  ]

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <DashboardSkeleton />
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section with Gradient */}
      <div className="bg-gradient-to-br from-primary via-primary to-primary/80 px-4 pb-20 pt-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-balance text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl">
            {t("welcome")} <span className="inline-block animate-bounce">🌾</span>
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-primary-foreground/80">
            {t("todaysPrices")}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="mx-auto max-w-7xl px-4">
        <div className="-mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card
                key={index}
                className="group border-none shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <CardContent className="flex items-center gap-4 p-5">
                  <div className={`rounded-xl bg-gradient-to-br ${stat.gradient} p-3 shadow-md transition-transform group-hover:scale-110`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground md:text-3xl">{stat.value}</p>
                    <p className="text-xs text-muted-foreground md:text-sm">{t(stat.labelKey)}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-6 lg:grid-cols-2">
          <WeatherCard />
          <CropPricesCard />
        </div>
      </div>
    </main>
  )
}
