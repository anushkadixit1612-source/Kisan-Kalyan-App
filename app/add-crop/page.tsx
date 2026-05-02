"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useTranslation } from "react-i18next"
import { Field, FieldLabel, FieldGroup } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PlusCircle, Leaf, IndianRupee, Package, MapPin, Check, Award, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

export default function AddCropPage() {
  const { t } = useTranslation()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    quantity: "",
    location: "",
    quality: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      setTimeout(() => {
        setIsSubmitted(false)
        setFormData({ name: "", price: "", quantity: "", location: "", quality: "" })
      }, 2000)
    }, 1000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <main className="min-h-screen pb-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary via-primary to-primary/80 px-4 pb-10 pt-6">
        <div className="mx-auto max-w-7xl">
          <h1 className="flex items-center gap-3 text-2xl font-bold text-primary-foreground md:text-3xl">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <PlusCircle className="h-6 w-6" />
            </div>
            {t("addNewCrop")}
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-4">
        <Card className="-mt-6 overflow-hidden shadow-xl">
          <CardHeader className="border-b border-border bg-gradient-to-r from-secondary/50 to-transparent">
            <CardTitle className="flex items-center gap-2 text-foreground">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Leaf className="h-5 w-5 text-primary" />
              </div>
              {t("addCrop")}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit}>
              <FieldGroup>
                <Field>
                  <FieldLabel className="flex items-center gap-2">
                    <Leaf className="h-4 w-4 text-primary" />
                    {t("cropName")}
                  </FieldLabel>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t("enterCropName")}
                    required
                    className="h-12 transition-shadow focus:shadow-md"
                  />
                </Field>

                <Field>
                  <FieldLabel className="flex items-center gap-2">
                    <IndianRupee className="h-4 w-4 text-primary" />
                    {t("pricePerQuintal")}
                  </FieldLabel>
                  <Input
                    name="price"
                    type="number"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder={t("enterPrice")}
                    required
                    className="h-12 transition-shadow focus:shadow-md"
                  />
                </Field>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field>
                    <FieldLabel className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-primary" />
                      {t("quantityQuintals")}
                    </FieldLabel>
                    <Input
                      name="quantity"
                      type="number"
                      value={formData.quantity}
                      onChange={handleChange}
                      placeholder={t("enterQuantity")}
                      required
                      className="h-12 transition-shadow focus:shadow-md"
                    />
                  </Field>

                  <Field>
                    <FieldLabel className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-primary" />
                      {t("quality")}
                    </FieldLabel>
                    <Select
                      value={formData.quality}
                      onValueChange={(value) => setFormData({ ...formData, quality: value })}
                    >
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder={t("quality")} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="premium">{t("premium")}</SelectItem>
                        <SelectItem value="standard">{t("standard")}</SelectItem>
                        <SelectItem value="organic">{t("organic")}</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                </div>

                <Field>
                  <FieldLabel className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    {t("location")}
                  </FieldLabel>
                  <Input
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder={t("enterLocation")}
                    required
                    className="h-12 transition-shadow focus:shadow-md"
                  />
                </Field>
              </FieldGroup>

              <Button
                type="submit"
                size="lg"
                className={cn(
                  "mt-6 w-full gap-2 shadow-lg transition-all hover:shadow-xl",
                  isSubmitted && "bg-emerald-600 hover:bg-emerald-600"
                )}
                disabled={isSubmitting || isSubmitted}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    {t("loading")}
                  </>
                ) : isSubmitted ? (
                  <>
                    <Check className="h-5 w-5" />
                    Submitted Successfully!
                  </>
                ) : (
                  <>
                    <PlusCircle className="h-5 w-5" />
                    {t("submit")}
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
