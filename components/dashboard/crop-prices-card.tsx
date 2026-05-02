"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, IndianRupee, ArrowRight } from "lucide-react"
import { useTranslation } from "react-i18next"
import Link from "next/link"
import { cn } from "@/lib/utils"

const cropPrices = [
  { name: "Rice", price: 2150, change: 2.5, trending: "up" },
  { name: "Wheat", price: 2425, change: -1.2, trending: "down" },
  { name: "Cotton", price: 6500, change: 3.8, trending: "up" },
  { name: "Sugarcane", price: 315, change: 0.5, trending: "up" },
  { name: "Soybean", price: 4200, change: -0.8, trending: "down" },
]

export function CropPricesCard() {
  const { t } = useTranslation()

  return (
    <Card className="overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl">
      <CardHeader className="flex flex-row items-center justify-between bg-gradient-to-r from-accent/30 to-accent/10 pb-4">
        <CardTitle className="flex items-center gap-2 text-accent-foreground">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/20">
            <IndianRupee className="h-5 w-5" />
          </div>
          {t("cropPrices")}
        </CardTitle>
        <Link href="/marketplace">
          <Button variant="ghost" size="sm" className="gap-1 text-primary transition-all hover:gap-2">
            {t("viewAll")}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {cropPrices.map((crop, index) => (
            <div
              key={index}
              className="group flex items-center justify-between px-6 py-4 transition-all hover:bg-secondary/50"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-lg transition-transform group-hover:scale-110">
                  {crop.name === "Rice" && "🌾"}
                  {crop.name === "Wheat" && "🌾"}
                  {crop.name === "Cotton" && "🌿"}
                  {crop.name === "Sugarcane" && "🎋"}
                  {crop.name === "Soybean" && "🫘"}
                </div>
                <div>
                  <p className="font-medium text-foreground">{crop.name}</p>
                  <p className="text-sm text-muted-foreground">{t("perQuintal")}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="flex items-center justify-end gap-1 text-lg font-bold text-foreground">
                  <IndianRupee className="h-4 w-4" />
                  {crop.price.toLocaleString()}
                </p>
                <p
                  className={cn(
                    "flex items-center justify-end gap-1 text-sm font-medium",
                    crop.trending === "up" ? "text-emerald-600" : "text-red-500"
                  )}
                >
                  {crop.trending === "up" ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  {crop.change > 0 ? "+" : ""}
                  {crop.change}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
