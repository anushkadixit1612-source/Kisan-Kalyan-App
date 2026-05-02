"use client"

import { useState, useEffect } from "react"
import { useTranslation } from "react-i18next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { 
  Tractor, 
  Search, 
  Filter, 
  MapPin, 
  Phone, 
  IndianRupee,
  Clock,
  CheckCircle2,
  XCircle,
  Plus,
  SlidersHorizontal,
  X
} from "lucide-react"
import { cn } from "@/lib/utils"

type EquipmentType = "tractors" | "harvesters" | "ploughs" | "sprayers" | "seeders" | "pumps"
type PriceType = "perDay" | "perHour"

interface Equipment {
  id: number
  name: string
  type: EquipmentType
  rentalPrice: number
  priceType: PriceType
  location: string
  ownerName: string
  ownerPhone: string
  available: boolean
}

const equipmentData: Equipment[] = [
  { id: 1, name: "Mahindra 575 DI", type: "tractors", rentalPrice: 2500, priceType: "perDay", location: "Punjab", ownerName: "Rajinder Singh", ownerPhone: "+91 98765 43210", available: true },
  { id: 2, name: "John Deere Harvester", type: "harvesters", rentalPrice: 5000, priceType: "perDay", location: "Haryana", ownerName: "Sukhdev Kumar", ownerPhone: "+91 98765 43211", available: true },
  { id: 3, name: "MB Plough 3 Furrow", type: "ploughs", rentalPrice: 800, priceType: "perDay", location: "Gujarat", ownerName: "Patel Bhavan", ownerPhone: "+91 98765 43212", available: false },
  { id: 4, name: "Power Sprayer 20L", type: "sprayers", rentalPrice: 200, priceType: "perHour", location: "Maharashtra", ownerName: "Ashok Patil", ownerPhone: "+91 98765 43213", available: true },
  { id: 5, name: "Seed Drill Machine", type: "seeders", rentalPrice: 1500, priceType: "perDay", location: "Karnataka", ownerName: "Ramesh Gowda", ownerPhone: "+91 98765 43214", available: true },
  { id: 6, name: "Submersible Pump 5HP", type: "pumps", rentalPrice: 150, priceType: "perHour", location: "Tamil Nadu", ownerName: "Murugan K", ownerPhone: "+91 98765 43215", available: true },
  { id: 7, name: "Swaraj 744 FE", type: "tractors", rentalPrice: 2200, priceType: "perDay", location: "Madhya Pradesh", ownerName: "Vikram Sharma", ownerPhone: "+91 98765 43216", available: true },
  { id: 8, name: "Mini Rice Harvester", type: "harvesters", rentalPrice: 3500, priceType: "perDay", location: "Bihar", ownerName: "Ajay Yadav", ownerPhone: "+91 98765 43217", available: false },
  { id: 9, name: "Rotavator 6ft", type: "ploughs", rentalPrice: 1200, priceType: "perDay", location: "Uttar Pradesh", ownerName: "Ramesh Verma", ownerPhone: "+91 98765 43218", available: true },
  { id: 10, name: "Knapsack Sprayer 16L", type: "sprayers", rentalPrice: 100, priceType: "perDay", location: "Rajasthan", ownerName: "Mohan Lal", ownerPhone: "+91 98765 43219", available: true },
]

const equipmentTypes: EquipmentType[] = ["tractors", "harvesters", "ploughs", "sprayers", "seeders", "pumps"]

const equipmentIcons: Record<EquipmentType, typeof Tractor> = {
  tractors: Tractor,
  harvesters: Tractor,
  ploughs: Tractor,
  sprayers: Tractor,
  seeders: Tractor,
  pumps: Tractor,
}

export default function EquipmentPage() {
  const { t } = useTranslation()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState<string>("all")
  const [showAvailableOnly, setShowAvailableOnly] = useState(false)
  const [minPrice, setMinPrice] = useState("")
  const [maxPrice, setMaxPrice] = useState("")
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  // Form state for adding equipment
  const [newEquipment, setNewEquipment] = useState({
    name: "",
    type: "tractors" as EquipmentType,
    rentalPrice: "",
    priceType: "perDay" as PriceType,
    location: "",
  })

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  const filteredEquipment = equipmentData.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = selectedType === "all" || item.type === selectedType
    const matchesAvailability = !showAvailableOnly || item.available
    const matchesMinPrice = !minPrice || item.rentalPrice >= parseInt(minPrice)
    const matchesMaxPrice = !maxPrice || item.rentalPrice <= parseInt(maxPrice)
    return matchesSearch && matchesType && matchesAvailability && matchesMinPrice && matchesMaxPrice
  })

  const activeFiltersCount = [
    selectedType !== "all",
    showAvailableOnly,
    minPrice !== "",
    maxPrice !== "",
  ].filter(Boolean).length

  const clearFilters = () => {
    setSelectedType("all")
    setShowAvailableOnly(false)
    setMinPrice("")
    setMaxPrice("")
  }

  const handleAddEquipment = () => {
    // In real app, this would send to API
    setIsAddDialogOpen(false)
    setNewEquipment({
      name: "",
      type: "tractors",
      rentalPrice: "",
      priceType: "perDay",
      location: "",
    })
  }

  return (
    <main className="min-h-screen pb-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary via-primary to-primary/80 px-4 pb-8 pt-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-foreground/20 backdrop-blur">
                <Tractor className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-primary-foreground md:text-3xl">
                  {t("farmEquipment")}
                </h1>
                <p className="text-primary-foreground/80">{t("equipmentRental")}</p>
              </div>
            </div>
            
            {/* Add Equipment Button */}
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                  <Plus className="h-4 w-4" />
                  <span className="hidden sm:inline">{t("listEquipment")}</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>{t("listEquipment")}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t("equipmentName")}</label>
                    <Input
                      placeholder={t("enterEquipmentName")}
                      value={newEquipment.name}
                      onChange={(e) => setNewEquipment({ ...newEquipment, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t("equipmentType")}</label>
                    <Select
                      value={newEquipment.type}
                      onValueChange={(v) => setNewEquipment({ ...newEquipment, type: v as EquipmentType })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {equipmentTypes.map((type) => (
                          <SelectItem key={type} value={type}>{t(type)}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">{t("rentalPrice")}</label>
                      <Input
                        type="number"
                        placeholder={t("enterRentalPrice")}
                        value={newEquipment.rentalPrice}
                        onChange={(e) => setNewEquipment({ ...newEquipment, rentalPrice: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">{t("priceType")}</label>
                      <Select
                        value={newEquipment.priceType}
                        onValueChange={(v) => setNewEquipment({ ...newEquipment, priceType: v as PriceType })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="perDay">{t("perDay")}</SelectItem>
                          <SelectItem value="perHour">{t("perHour")}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t("location")}</label>
                    <Input
                      placeholder={t("enterLocation")}
                      value={newEquipment.location}
                      onChange={(e) => setNewEquipment({ ...newEquipment, location: e.target.value })}
                    />
                  </div>
                  <Button className="w-full" onClick={handleAddEquipment}>
                    {t("listForRent")}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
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
              <div className="mt-6 space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("equipmentType")}</label>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger>
                      <SelectValue placeholder={t("allEquipment")} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{t("allEquipment")}</SelectItem>
                      {equipmentTypes.map((type) => (
                        <SelectItem key={type} value={type}>{t(type)}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("priceRange")}</label>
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
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="availableOnly"
                    checked={showAvailableOnly}
                    onChange={(e) => setShowAvailableOnly(e.target.checked)}
                    className="h-4 w-4 rounded border-border"
                  />
                  <label htmlFor="availableOnly" className="text-sm font-medium">
                    {t("available")} only
                  </label>
                </div>
                {activeFiltersCount > 0 && (
                  <Button variant="outline" onClick={clearFilters} className="w-full gap-2">
                    <X className="h-4 w-4" />
                    {t("clearFilters")}
                  </Button>
                )}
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
                <label className="text-sm font-medium">{t("equipmentType")}</label>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger>
                    <SelectValue placeholder={t("allEquipment")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t("allEquipment")}</SelectItem>
                    {equipmentTypes.map((type) => (
                      <SelectItem key={type} value={type}>{t(type)}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">{t("priceRange")}</label>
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
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={showAvailableOnly}
                    onChange={(e) => setShowAvailableOnly(e.target.checked)}
                    className="h-4 w-4 rounded border-border"
                  />
                  <span className="text-sm font-medium">{t("available")} only</span>
                </label>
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
          {filteredEquipment.length} equipment found
        </div>

        {/* Equipment Grid */}
        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="mb-4 h-6 w-3/4 rounded bg-secondary" />
                  <div className="mb-2 h-4 w-1/2 rounded bg-secondary" />
                  <div className="h-4 w-2/3 rounded bg-secondary" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEquipment.map((item) => {
              const Icon = equipmentIcons[item.type]
              return (
                <Card
                  key={item.id}
                  className={cn(
                    "overflow-hidden transition-all duration-200 hover:shadow-lg",
                    !item.available && "opacity-75"
                  )}
                >
                  <CardHeader className="border-b border-border bg-gradient-to-r from-secondary/50 to-secondary/30 pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-base">{item.name}</CardTitle>
                          <Badge variant="outline" className="mt-1 text-xs">
                            {t(item.type)}
                          </Badge>
                        </div>
                      </div>
                      <Badge
                        className={cn(
                          "text-xs",
                          item.available
                            ? "bg-primary/10 text-primary hover:bg-primary/20"
                            : "bg-destructive/10 text-destructive hover:bg-destructive/20"
                        )}
                      >
                        {item.available ? (
                          <><CheckCircle2 className="mr-1 h-3 w-3" />{t("available")}</>
                        ) : (
                          <><XCircle className="mr-1 h-3 w-3" />{t("rented")}</>
                        )}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="mb-4 space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <IndianRupee className="h-4 w-4 text-primary" />
                        <span className="font-semibold text-foreground">
                          ₹{item.rentalPrice.toLocaleString()}
                        </span>
                        <span className="text-muted-foreground">
                          {t(item.priceType)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        {item.location}
                      </div>
                    </div>
                    <Button
                      className="w-full gap-2"
                      variant={item.available ? "default" : "secondary"}
                      disabled={!item.available}
                    >
                      <Phone className="h-4 w-4" />
                      {t("contactOwner")}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {!isLoading && filteredEquipment.length === 0 && (
          <div className="py-16 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
              <Tractor className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-lg font-medium text-foreground">{t("noEquipmentFound")}</p>
            <Button variant="outline" onClick={clearFilters} className="mt-4">
              {t("clearFilters")}
            </Button>
          </div>
        )}
      </div>
    </main>
  )
}
