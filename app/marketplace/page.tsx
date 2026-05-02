"use client"

import { CropCard, type QualityType, type CropCategory } from "@/components/marketplace/crop-card"
import { useTranslation } from "react-i18next"
import { Input } from "@/components/ui/input"
import { Search, Filter, X, SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CropCardSkeleton } from "@/components/ui/loading-skeleton"
import { cn } from "@/lib/utils"

interface CropData {
  name: string
  price: number
  quantity: number
  location: string
  quality: QualityType
  mspPrice: number
  category: CropCategory
}

const cropsData: CropData[] = [
  { name: "Basmati Rice", price: 4500, quantity: 50, location: "Punjab", quality: "premium", mspPrice: 2183, category: "grains" },
  { name: "Organic Wheat", price: 2800, quantity: 100, location: "Haryana", quality: "organic", mspPrice: 2275, category: "grains" },
  { name: "Premium Cotton", price: 7200, quantity: 30, location: "Gujarat", quality: "premium", mspPrice: 6620, category: "fibers" },
  { name: "Fresh Tomatoes", price: 2500, quantity: 25, location: "Karnataka", quality: "standard", mspPrice: 2000, category: "vegetables" },
  { name: "Red Onions", price: 1800, quantity: 80, location: "Maharashtra", quality: "standard", mspPrice: 1500, category: "vegetables" },
  { name: "Yellow Corn", price: 2100, quantity: 60, location: "Madhya Pradesh", quality: "standard", mspPrice: 2090, category: "grains" },
  { name: "Alphonso Mango", price: 8500, quantity: 15, location: "Maharashtra", quality: "premium", mspPrice: 5000, category: "fruits" },
  { name: "Fresh Potatoes", price: 1200, quantity: 120, location: "Uttar Pradesh", quality: "standard", mspPrice: 1000, category: "vegetables" },
  { name: "Organic Rice", price: 3800, quantity: 40, location: "Tamil Nadu", quality: "organic", mspPrice: 2183, category: "grains" },
  { name: "Sweet Corn", price: 2400, quantity: 35, location: "Bihar", quality: "organic", mspPrice: 2090, category: "grains" },
]

const categories: CropCategory[] = ["grains", "vegetables", "fruits", "fibers"]
const qualities: QualityType[] = ["premium", "standard", "organic"]

export default function MarketplacePage() {
  const { t } = useTranslation()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedQuality, setSelectedQuality] = useState<string>("all")
  const [minPrice, setMinPrice] = useState<string>("")
  const [maxPrice, setMaxPrice] = useState<string>("")
  const [isLoading, setIsLoading] = useState(true)
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  const filteredCrops = cropsData.filter((crop) => {
    const matchesSearch = crop.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || crop.category === selectedCategory
    const matchesQuality = selectedQuality === "all" || crop.quality === selectedQuality
    const matchesMinPrice = !minPrice || crop.price >= parseInt(minPrice)
    const matchesMaxPrice = !maxPrice || crop.price <= parseInt(maxPrice)
    return matchesSearch && matchesCategory && matchesQuality && matchesMinPrice && matchesMaxPrice
  })

  const activeFiltersCount = [
    selectedCategory !== "all",
    selectedQuality !== "all",
    minPrice !== "",
    maxPrice !== "",
  ].filter(Boolean).length

  const clearFilters = () => {
    setSelectedCategory("all")
    setSelectedQuality("all")
    setMinPrice("")
    setMaxPrice("")
  }

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">{t("cropType")}</label>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger>
            <SelectValue placeholder={t("allCrops")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("allCrops")}</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>{t(cat)}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Quality Filter */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">{t("quality")}</label>
        <Select value={selectedQuality} onValueChange={setSelectedQuality}>
          <SelectTrigger>
            <SelectValue placeholder={t("allCrops")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("allCrops")}</SelectItem>
            {qualities.map((q) => (
              <SelectItem key={q} value={q}>{t(q)}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">{t("priceRange")}</label>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder={t("minPrice")}
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="flex-1"
          />
          <Input
            type="number"
            placeholder={t("maxPrice")}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="flex-1"
          />
        </div>
      </div>

      {/* Clear Filters */}
      {activeFiltersCount > 0 && (
        <Button variant="outline" onClick={clearFilters} className="w-full gap-2">
          <X className="h-4 w-4" />
          {t("clearFilters")}
        </Button>
      )}
    </div>
  )

  return (
    <main className="min-h-screen pb-8">
      {/* Header with gradient */}
      <div className="bg-gradient-to-br from-primary via-primary to-primary/80 px-4 pb-8 pt-6">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-2xl font-bold text-primary-foreground md:text-3xl">
            {t("marketplace")}
          </h1>
          <p className="mt-1 text-primary-foreground/80">{t("availableCrops")}</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4">
        {/* Search & Filter Bar */}
        <div className="-mt-4 mb-6 flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder={t("searchCrops")}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-12 bg-card pl-10 shadow-lg transition-shadow focus:shadow-xl"
            />
          </div>
          
          {/* Mobile Filter Button */}
          <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
            <SheetTrigger asChild>
              <Button size="lg" variant="outline" className="relative h-12 bg-card shadow-lg md:hidden">
                <SlidersHorizontal className="h-5 w-5" />
                {activeFiltersCount > 0 && (
                  <Badge className="absolute -right-2 -top-2 h-5 w-5 p-0 text-xs">
                    {activeFiltersCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>{t("filterBy")}</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <FilterContent />
              </div>
            </SheetContent>
          </Sheet>

          {/* Desktop Filter Button */}
          <Button
            size="lg"
            variant="outline"
            className={cn(
              "relative hidden h-12 gap-2 bg-card shadow-lg transition-all hover:shadow-xl md:flex",
              activeFiltersCount > 0 && "border-primary"
            )}
            onClick={() => setIsFilterOpen(!isFilterOpen)}
          >
            <Filter className="h-5 w-5" />
            {t("filterBy")}
            {activeFiltersCount > 0 && (
              <Badge className="ml-1">{activeFiltersCount}</Badge>
            )}
          </Button>
        </div>

        {/* Desktop Filters Panel */}
        {isFilterOpen && (
          <div className="mb-6 hidden animate-in slide-in-from-top-2 rounded-xl border border-border bg-card p-6 shadow-lg md:block">
            <div className="grid gap-6 md:grid-cols-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">{t("cropType")}</label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder={t("allCrops")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t("allCrops")}</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>{t(cat)}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">{t("quality")}</label>
                <Select value={selectedQuality} onValueChange={setSelectedQuality}>
                  <SelectTrigger>
                    <SelectValue placeholder={t("allCrops")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t("allCrops")}</SelectItem>
                    {qualities.map((q) => (
                      <SelectItem key={q} value={q}>{t(q)}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">{t("priceRange")}</label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    placeholder={t("minPrice")}
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                  />
                  <Input
                    type="number"
                    placeholder={t("maxPrice")}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-end">
                {activeFiltersCount > 0 && (
                  <Button variant="outline" onClick={clearFilters} className="w-full gap-2">
                    <X className="h-4 w-4" />
                    {t("clearFilters")}
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Results count */}
        <div className="mb-4 text-sm text-muted-foreground">
          {filteredCrops.length} {filteredCrops.length === 1 ? "crop" : "crops"} found
        </div>

        {/* Crops Grid */}
        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <CropCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCrops.map((crop, index) => (
              <CropCard
                key={index}
                name={crop.name}
                price={crop.price}
                quantity={crop.quantity}
                location={crop.location}
                quality={crop.quality}
                mspPrice={crop.mspPrice}
                category={crop.category}
              />
            ))}
          </div>
        )}

        {!isLoading && filteredCrops.length === 0 && (
          <div className="py-16 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-lg font-medium text-foreground">{t("noCropsFound")}</p>
            <Button variant="outline" onClick={clearFilters} className="mt-4">
              {t("clearFilters")}
            </Button>
          </div>
        )}
      </div>
    </main>
  )
}
