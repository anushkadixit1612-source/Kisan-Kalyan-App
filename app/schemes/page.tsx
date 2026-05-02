"use client"

import { useState, useEffect } from "react"
import { useTranslation } from "react-i18next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Landmark,
  Search,
  Gift,
  Shield,
  Banknote,
  Tractor,
  CheckCircle2,
  ExternalLink,
  Users,
  ChevronRight
} from "lucide-react"
import { cn } from "@/lib/utils"

type SchemeCategory = "subsidies" | "insurance" | "loans" | "equipmentSupport"

interface Scheme {
  id: number
  name: string
  description: string
  category: SchemeCategory
  eligibility: string[]
  benefits: string[]
  applyUrl: string
}

const schemesData: Scheme[] = [
  {
    id: 1,
    name: "PM-KISAN Samman Nidhi",
    description: "Direct income support of Rs. 6,000 per year to small and marginal farmers",
    category: "subsidies",
    eligibility: [
      "Small and marginal farmers",
      "Landholding up to 2 hectares",
      "Valid Aadhaar and bank account"
    ],
    benefits: [
      "Rs. 6,000 per year in 3 installments",
      "Direct bank transfer",
      "No middlemen involved"
    ],
    applyUrl: "https://pmkisan.gov.in"
  },
  {
    id: 2,
    name: "Pradhan Mantri Fasal Bima Yojana",
    description: "Comprehensive crop insurance scheme protecting against natural calamities",
    category: "insurance",
    eligibility: [
      "All farmers including sharecroppers",
      "Loanee and non-loanee farmers",
      "Valid land records required"
    ],
    benefits: [
      "Low premium rates (2% for Kharif, 1.5% for Rabi)",
      "Coverage against natural calamities",
      "Post-harvest losses covered"
    ],
    applyUrl: "https://pmfby.gov.in"
  },
  {
    id: 3,
    name: "Kisan Credit Card (KCC)",
    description: "Easy credit access for farmers to meet their agricultural needs",
    category: "loans",
    eligibility: [
      "Individual farmers, joint borrowers",
      "Tenant farmers and sharecroppers",
      "Valid land documents"
    ],
    benefits: [
      "Loan up to Rs. 3 lakh at 4% interest",
      "Flexible repayment options",
      "No collateral for loans up to Rs. 1.6 lakh"
    ],
    applyUrl: "https://www.nabard.org"
  },
  {
    id: 4,
    name: "Sub-Mission on Agricultural Mechanization",
    description: "Financial assistance for purchase of agricultural machinery",
    category: "equipmentSupport",
    eligibility: [
      "Individual farmers",
      "Farmer groups and cooperatives",
      "Custom hiring centres"
    ],
    benefits: [
      "Subsidy up to 50% on machinery",
      "Support for custom hiring centres",
      "Training on machine operation"
    ],
    applyUrl: "https://farmech.dac.gov.in"
  },
  {
    id: 5,
    name: "Soil Health Card Scheme",
    description: "Free soil testing and nutrient recommendations for farmers",
    category: "subsidies",
    eligibility: [
      "All farmers across India",
      "No income or land limit",
      "Free of cost"
    ],
    benefits: [
      "Free soil health card",
      "Crop-wise fertilizer recommendations",
      "Improved soil productivity"
    ],
    applyUrl: "https://soilhealth.dac.gov.in"
  },
  {
    id: 6,
    name: "PM Kisan Maan Dhan Yojana",
    description: "Pension scheme for small and marginal farmers",
    category: "insurance",
    eligibility: [
      "Age between 18-40 years",
      "Small and marginal farmers",
      "Not covered under other pension schemes"
    ],
    benefits: [
      "Rs. 3,000 monthly pension after 60",
      "Government matches contribution",
      "Family pension available"
    ],
    applyUrl: "https://pmkmy.gov.in"
  },
  {
    id: 7,
    name: "Interest Subvention Scheme",
    description: "Reduced interest rates on short-term crop loans",
    category: "loans",
    eligibility: [
      "Farmers availing crop loans",
      "Loan up to Rs. 3 lakh",
      "Timely repayment required for additional benefit"
    ],
    benefits: [
      "Interest subsidy of 2%",
      "Additional 3% for timely repayment",
      "Effective rate of 4% per annum"
    ],
    applyUrl: "https://rbi.org.in"
  },
  {
    id: 8,
    name: "e-NAM (National Agriculture Market)",
    description: "Online trading platform for agricultural commodities",
    category: "subsidies",
    eligibility: [
      "All farmers can register",
      "Traders and commission agents",
      "FPOs and cooperatives"
    ],
    benefits: [
      "Better price discovery",
      "Direct payment to bank",
      "Access to wider market"
    ],
    applyUrl: "https://enam.gov.in"
  },
]

const categoryIcons: Record<SchemeCategory, typeof Gift> = {
  subsidies: Gift,
  insurance: Shield,
  loans: Banknote,
  equipmentSupport: Tractor,
}

const categoryColors: Record<SchemeCategory, string> = {
  subsidies: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
  insurance: "bg-blue-500/10 text-blue-600 border-blue-200",
  loans: "bg-amber-500/10 text-amber-600 border-amber-200",
  equipmentSupport: "bg-purple-500/10 text-purple-600 border-purple-200",
}

const categories: SchemeCategory[] = ["subsidies", "insurance", "loans", "equipmentSupport"]

export default function SchemesPage() {
  const { t } = useTranslation()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [isLoading, setIsLoading] = useState(true)
  const [expandedScheme, setExpandedScheme] = useState<number | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  const filteredSchemes = schemesData.filter((scheme) => {
    const matchesSearch = 
      scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      scheme.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || scheme.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <main className="min-h-screen pb-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary via-primary to-primary/80 px-4 pb-8 pt-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-foreground/20 backdrop-blur">
              <Landmark className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-primary-foreground md:text-3xl">
                {t("governmentSchemes")}
              </h1>
              <p className="text-primary-foreground/80">{t("schemesDescription")}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4">
        {/* Search & Filter Bar */}
        <div className="-mt-4 mb-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder={t("searchSchemes")}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-12 bg-card pl-10 shadow-lg transition-shadow focus:shadow-xl"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="h-12 w-full bg-card shadow-lg sm:w-48">
              <SelectValue placeholder={t("allSchemes")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("allSchemes")}</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>{t(cat)}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Category Quick Filters */}
        <div className="mb-6 flex flex-wrap gap-2">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("all")}
            className="gap-2"
          >
            <Landmark className="h-4 w-4" />
            {t("allSchemes")}
          </Button>
          {categories.map((cat) => {
            const Icon = categoryIcons[cat]
            return (
              <Button
                key={cat}
                variant={selectedCategory === cat ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(cat)}
                className="gap-2"
              >
                <Icon className="h-4 w-4" />
                {t(cat)}
              </Button>
            )
          })}
        </div>

        {/* Results count */}
        <div className="mb-4 text-sm text-muted-foreground">
          {filteredSchemes.length} schemes found
        </div>

        {/* Schemes Grid */}
        {isLoading ? (
          <div className="grid gap-4 md:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="mb-4 h-6 w-3/4 rounded bg-secondary" />
                  <div className="mb-2 h-4 w-full rounded bg-secondary" />
                  <div className="h-4 w-2/3 rounded bg-secondary" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredSchemes.map((scheme) => {
              const Icon = categoryIcons[scheme.category]
              const isExpanded = expandedScheme === scheme.id
              
              return (
                <Card
                  key={scheme.id}
                  className="overflow-hidden transition-all duration-300 hover:shadow-lg"
                >
                  <CardHeader className="border-b border-border pb-4">
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg",
                        categoryColors[scheme.category]
                      )}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <CardTitle className="text-base leading-tight">{scheme.name}</CardTitle>
                          <Badge variant="outline" className={cn("text-xs", categoryColors[scheme.category])}>
                            {t(scheme.category)}
                          </Badge>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                          {scheme.description}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="mb-3 w-full justify-between"
                      onClick={() => setExpandedScheme(isExpanded ? null : scheme.id)}
                    >
                      {t("learnMore")}
                      <ChevronRight className={cn(
                        "h-4 w-4 transition-transform",
                        isExpanded && "rotate-90"
                      )} />
                    </Button>

                    {isExpanded && (
                      <div className="animate-in slide-in-from-top-2 space-y-4">
                        {/* Eligibility */}
                        <div className="rounded-lg bg-secondary/50 p-3">
                          <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            <Users className="h-4 w-4" />
                            {t("eligibility")}
                          </div>
                          <ul className="space-y-1">
                            {scheme.eligibility.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm">
                                <CheckCircle2 className="mt-0.5 h-3 w-3 flex-shrink-0 text-primary" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Benefits */}
                        <div className="rounded-lg bg-primary/5 p-3">
                          <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            <Gift className="h-4 w-4" />
                            {t("benefits")}
                          </div>
                          <ul className="space-y-1">
                            {scheme.benefits.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm">
                                <CheckCircle2 className="mt-0.5 h-3 w-3 flex-shrink-0 text-primary" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    <Button
                      className="mt-3 w-full gap-2"
                      onClick={() => window.open(scheme.applyUrl, "_blank")}
                    >
                      <ExternalLink className="h-4 w-4" />
                      {t("applyNow")}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {!isLoading && filteredSchemes.length === 0 && (
          <div className="py-16 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
              <Landmark className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-lg font-medium text-foreground">{t("noSchemesFound")}</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("all")
              }}
              className="mt-4"
            >
              {t("clearFilters")}
            </Button>
          </div>
        )}
      </div>
    </main>
  )
}
