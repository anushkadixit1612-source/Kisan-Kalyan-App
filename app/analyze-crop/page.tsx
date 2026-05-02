"use client"

import { useState, useRef, useCallback } from "react"
import { useTranslation } from "react-i18next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Upload, 
  Camera, 
  Leaf, 
  AlertTriangle, 
  Lightbulb, 
  CheckCircle2,
  Loader2,
  ImageIcon,
  X
} from "lucide-react"
import { cn } from "@/lib/utils"

interface AnalysisResult {
  cropName: string
  disease: string | null
  confidence: number
  suggestions: string[]
  isHealthy: boolean
}

export default function AnalyzeCropPage() {
  const { t } = useTranslation()
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
      setResult(null)
    }
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFileSelect(file)
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleAnalyze = async () => {
    if (!selectedFile) return

    setIsAnalyzing(true)
    
    try {
      const formData = new FormData()
      formData.append("image", selectedFile)
      
      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      })
      
      const data = await response.json()
      setResult(data)
    } catch (error) {
      console.error("Analysis failed:", error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const clearImage = () => {
    setSelectedImage(null)
    setSelectedFile(null)
    setResult(null)
  }

  return (
    <main className="min-h-screen pb-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary via-primary to-primary/80 px-4 pb-8 pt-6">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-foreground/20 backdrop-blur">
              <Leaf className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-primary-foreground md:text-3xl">
                {t("cropAnalysis")}
              </h1>
              <p className="text-primary-foreground/80">{t("uploadOrCapture")}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Upload Section */}
          <Card className="-mt-4 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Upload className="h-5 w-5 text-primary" />
                {t("uploadImage")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!selectedImage ? (
                <div
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onClick={() => fileInputRef.current?.click()}
                  className={cn(
                    "flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 transition-all duration-200",
                    isDragging
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary hover:bg-secondary/50"
                  )}
                >
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                    <ImageIcon className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <p className="mb-2 text-center text-sm font-medium text-foreground">
                    {t("dragDropImage")}
                  </p>
                  <p className="text-center text-xs text-muted-foreground">
                    {t("supportedFormats")}
                  </p>
                </div>
              ) : (
                <div className="relative">
                  <img
                    src={selectedImage}
                    alt="Selected crop"
                    className="h-64 w-full rounded-xl object-cover"
                  />
                  <Button
                    size="icon"
                    variant="destructive"
                    className="absolute right-2 top-2 h-8 w-8"
                    onClick={clearImage}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) handleFileSelect(file)
                }}
              />

              <div className="mt-4 flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1 gap-2"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="h-4 w-4" />
                  {t("uploadImage")}
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 gap-2"
                  onClick={() => cameraInputRef.current?.click()}
                >
                  <Camera className="h-4 w-4" />
                  {t("captureImage")}
                </Button>
                <input
                  ref={cameraInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) handleFileSelect(file)
                  }}
                />
              </div>

              <Button
                className="mt-4 w-full gap-2"
                disabled={!selectedImage || isAnalyzing}
                onClick={handleAnalyze}
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {t("analyzing")}
                  </>
                ) : (
                  <>
                    <Leaf className="h-4 w-4" />
                    {t("analyzeButton")}
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Results Section */}
          <Card className={cn("-mt-4 shadow-lg", !result && "opacity-60")}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                {result?.isHealthy ? (
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                )}
                {t("analysisResults")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!result ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                    <Leaf className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {t("uploadOrCapture")}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Crop Name */}
                  <div className="rounded-lg bg-secondary/50 p-4">
                    <div className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {t("detectedCrop")}
                    </div>
                    <div className="flex items-center gap-2 text-lg font-semibold text-foreground">
                      <Leaf className="h-5 w-5 text-primary" />
                      {result.cropName}
                    </div>
                  </div>

                  {/* Disease Status */}
                  <div className={cn(
                    "rounded-lg p-4",
                    result.isHealthy ? "bg-primary/10" : "bg-amber-500/10"
                  )}>
                    <div className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {result.isHealthy ? t("noDisease") : t("diseaseDetected")}
                    </div>
                    <div className={cn(
                      "flex items-center gap-2 text-lg font-semibold",
                      result.isHealthy ? "text-primary" : "text-amber-600"
                    )}>
                      {result.isHealthy ? (
                        <>
                          <CheckCircle2 className="h-5 w-5" />
                          {t("healthyCrop")}
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="h-5 w-5" />
                          {result.disease}
                        </>
                      )}
                    </div>
                  </div>

                  {/* Confidence */}
                  <div className="rounded-lg bg-secondary/50 p-4">
                    <div className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {t("confidence")}
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-primary/80 transition-all duration-500"
                          style={{ width: `${result.confidence}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-foreground">
                        {result.confidence}%
                      </span>
                    </div>
                  </div>

                  {/* Suggestions */}
                  <div className="rounded-lg bg-secondary/50 p-4">
                    <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      <Lightbulb className="h-4 w-4" />
                      {t("suggestions")}
                    </div>
                    <ul className="space-y-2">
                      {result.suggestions.map((suggestion, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-sm text-foreground"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                          {suggestion}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
