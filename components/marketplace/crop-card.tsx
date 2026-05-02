"use client"

import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { IndianRupee, MapPin, Package, Phone, Eye, TrendingUp, TrendingDown, Minus } from "lucide-react"
import { useTranslation } from "react-i18next"
import { cn } from "@/lib/utils"

export type QualityType = "premium" | "standard" | "organic"
export type CropCategory = "grains" | "vegetables" | "fruits" | "fibers"

interface CropCardProps {
  name: string
  price: number
  quantity: number
  location: string
  quality: QualityType
  mspPrice: number
  category: CropCategory
  image?: string
  onViewDetails?: () => void
  onContactSeller?: () => void
}

const qualityColors: Record<QualityType, string> = {
  premium: "bg-gradient-to-r from-amber-500 to-yellow-500 text-white",
  standard: "bg-gradient-to-r from-slate-500 to-slate-600 text-white",
  organic: "bg-gradient-to-r from-emerald-500 to-green-600 text-white",
}

const cropEmojis: Record<string, string> = {
  rice: "🌾",
  wheat: "🌾",
  cotton: "🌿",
  tomato: "🍅",
  potato: "🥔",
  onion: "🧅",
  corn: "🌽",
  mango: "🥭",
  default: "🌱",
}

function getCropEmoji(name: string): string {
  const lowerName = name.toLowerCase()
  for (const [key, emoji] of Object.entries(cropEmojis)) {
    if (lowerName.includes(key)) return emoji
  }
  return cropEmojis.default
}

function getPriceComparison(price: number, mspPrice: number) {
  const diff = ((price - mspPrice) / mspPrice) * 100
  if (diff > 5) return { status: "above", diff: Math.abs(diff).toFixed(0) }
  if (diff < -5) return { status: "below", diff: Math.abs(diff).toFixed(0) }
  return { status: "at", diff: "0" }
}

export function CropCard({
  name,
  price,
  quantity,
  location,
  quality,
  mspPrice,
  onViewDetails,
  onContactSeller,
}: CropCardProps) {
  const { t } = useTranslation()
  const priceComparison = getPriceComparison(price, mspPrice)

  const gradientColors = [
    "from-emerald-400 to-green-500",
    "from-amber-400 to-yellow-500",
    "from-teal-400 to-cyan-500",
    "from-lime-400 to-green-500",
    "from-orange-400 to-amber-500",
  ]
  const colorIndex = name.charCodeAt(0) % gradientColors.length
  const gradientClass = gradientColors[colorIndex]

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Crop Image/Icon Area */}
      <div className={`relative h-36 bg-gradient-to-br ${gradientClass}`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-6xl drop-shadow-lg transition-transform duration-300 group-hover:scale-110">
            {getCropEmoji(name)}
          </span>
        </div>
        
        {/* Quality Badge */}
        <Badge className={cn("absolute left-2 top-2 shadow-md", qualityColors[quality])}>
          {t(quality)}
        </Badge>
        
        {/* Quantity Badge */}
        <Badge className="absolute right-2 top-2 bg-card/90 text-foreground shadow-md backdrop-blur-sm">
          {quantity} {t("quintals")}
        </Badge>
      </div>

      <CardContent className="p-4">
        <h3 className="mb-3 text-lg font-semibold text-foreground">{name}</h3>

        <div className="space-y-3">
          {/* Price */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <IndianRupee className="h-4 w-4 text-primary" />
            </div>
            <div>
              <span className="text-2xl font-bold text-foreground">
                {price.toLocaleString()}
              </span>
              <span className="ml-1 text-sm text-muted-foreground">/ {t("perQuintal")}</span>
            </div>
          </div>

          {/* MSP Reference */}
          <div className="flex items-center justify-between rounded-lg bg-secondary/50 px-3 py-2">
            <span className="text-xs text-muted-foreground">{t("mspReference")}: ₹{mspPrice.toLocaleString()}</span>
            <Badge
              variant="outline"
              className={cn(
                "gap-1 text-xs",
                priceComparison.status === "above" && "border-emerald-500 text-emerald-600",
                priceComparison.status === "below" && "border-red-500 text-red-600",
                priceComparison.status === "at" && "border-blue-500 text-blue-600"
              )}
            >
              {priceComparison.status === "above" && <TrendingUp className="h-3 w-3" />}
              {priceComparison.status === "below" && <TrendingDown className="h-3 w-3" />}
              {priceComparison.status === "at" && <Minus className="h-3 w-3" />}
              {priceComparison.diff}% {t(priceComparison.status === "above" ? "aboveMsp" : priceComparison.status === "below" ? "belowMsp" : "atMsp")}
            </Badge>
          </div>

          {/* Quantity & Location */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Package className="h-4 w-4" />
              <span>{quantity} {t("quintals")}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" />
              <span>{location}</span>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 border-t border-border bg-secondary/30 p-4">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 gap-2 transition-all hover:shadow-md"
          onClick={onViewDetails}
        >
          <Eye className="h-4 w-4" />
          {t("viewDetails")}
        </Button>
        <Button
          size="sm"
          className="flex-1 gap-2 shadow-md transition-all hover:shadow-lg"
          onClick={onContactSeller}
        >
          <Phone className="h-4 w-4" />
          {t("contactSeller")}
        </Button>
      </CardFooter>
    </Card>
  )
}
