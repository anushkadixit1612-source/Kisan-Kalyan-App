"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Cloud, Droplets, Sun, Thermometer, Wind } from "lucide-react"
import { useTranslation } from "react-i18next"

export function WeatherCard() {
  const { t } = useTranslation()

  const weatherData = {
    temperature: 32,
    humidity: 68,
    rainfall: 12,
    condition: "Partly Cloudy",
  }

  return (
    <Card className="overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl">
      <CardHeader className="bg-gradient-to-r from-primary/20 to-primary/10 pb-4">
        <CardTitle className="flex items-center gap-2 text-primary">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Cloud className="h-5 w-5" />
          </div>
          {t("weather")}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="mb-6 flex items-center justify-center">
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-accent/20 blur-xl" />
            <Sun className="relative h-20 w-20 animate-pulse text-accent drop-shadow-lg" />
            <Cloud className="absolute -right-2 bottom-0 h-10 w-10 text-muted-foreground" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="flex flex-col items-center rounded-xl bg-gradient-to-br from-secondary to-secondary/50 p-4 shadow-sm transition-transform hover:scale-105">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <Thermometer className="h-5 w-5 text-primary" />
            </div>
            <span className="text-2xl font-bold text-foreground">{weatherData.temperature}°C</span>
            <span className="text-xs text-muted-foreground">{t("temperature")}</span>
          </div>

          <div className="flex flex-col items-center rounded-xl bg-gradient-to-br from-secondary to-secondary/50 p-4 shadow-sm transition-transform hover:scale-105">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <Droplets className="h-5 w-5 text-primary" />
            </div>
            <span className="text-2xl font-bold text-foreground">{weatherData.humidity}%</span>
            <span className="text-xs text-muted-foreground">{t("humidity")}</span>
          </div>

          <div className="flex flex-col items-center rounded-xl bg-gradient-to-br from-secondary to-secondary/50 p-4 shadow-sm transition-transform hover:scale-105">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <Wind className="h-5 w-5 text-primary" />
            </div>
            <span className="text-2xl font-bold text-foreground">{weatherData.rainfall}mm</span>
            <span className="text-xs text-muted-foreground">{t("rainfall")}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
