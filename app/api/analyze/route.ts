import { NextRequest, NextResponse } from "next/server"

// Mock crop disease database
const cropDiseases = [
  {
    crop: "Rice",
    diseases: [
      { name: "Bacterial Leaf Blight", suggestions: ["Apply copper-based fungicides", "Ensure proper drainage", "Use resistant varieties"] },
      { name: "Rice Blast", suggestions: ["Apply tricyclazole fungicide", "Maintain proper spacing", "Avoid excess nitrogen"] },
    ]
  },
  {
    crop: "Wheat",
    diseases: [
      { name: "Rust Disease", suggestions: ["Apply propiconazole fungicide", "Remove infected plants", "Use resistant varieties"] },
      { name: "Powdery Mildew", suggestions: ["Apply sulfur-based fungicides", "Improve air circulation", "Avoid overhead irrigation"] },
    ]
  },
  {
    crop: "Cotton",
    diseases: [
      { name: "Bollworm Infestation", suggestions: ["Apply neem-based pesticides", "Use pheromone traps", "Practice crop rotation"] },
      { name: "Leaf Curl Virus", suggestions: ["Control whitefly population", "Remove infected plants", "Use virus-free seeds"] },
    ]
  },
  {
    crop: "Tomato",
    diseases: [
      { name: "Early Blight", suggestions: ["Apply mancozeb fungicide", "Remove lower infected leaves", "Mulch around plants"] },
      { name: "Late Blight", suggestions: ["Apply chlorothalonil", "Avoid overhead watering", "Improve air circulation"] },
    ]
  },
  {
    crop: "Potato",
    diseases: [
      { name: "Late Blight", suggestions: ["Apply metalaxyl fungicide", "Avoid wet conditions", "Use certified seed potatoes"] },
    ]
  },
  {
    crop: "Mango",
    diseases: [
      { name: "Anthracnose", suggestions: ["Apply copper oxychloride", "Prune affected branches", "Avoid waterlogging"] },
      { name: "Powdery Mildew", suggestions: ["Apply sulfur dust", "Maintain tree hygiene", "Apply wettable sulfur spray"] },
    ]
  },
]

const healthySuggestions = [
  "Continue regular watering schedule",
  "Apply balanced fertilizers as needed",
  "Monitor for any pest activity",
  "Maintain proper plant spacing",
  "Keep the field weed-free",
]

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const image = formData.get("image") as File | null

    if (!image) {
      return NextResponse.json(
        { error: "No image provided" },
        { status: 400 }
      )
    }

    // Simulate analysis delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Random selection for demo purposes
    const isHealthy = Math.random() > 0.4
    const randomCrop = cropDiseases[Math.floor(Math.random() * cropDiseases.length)]
    const randomDisease = randomCrop.diseases[Math.floor(Math.random() * randomCrop.diseases.length)]
    const confidence = Math.floor(Math.random() * 20) + 80 // 80-99%

    if (isHealthy) {
      return NextResponse.json({
        cropName: randomCrop.crop,
        disease: null,
        confidence,
        suggestions: healthySuggestions.slice(0, 3),
        isHealthy: true,
      })
    }

    return NextResponse.json({
      cropName: randomCrop.crop,
      disease: randomDisease.name,
      confidence,
      suggestions: randomDisease.suggestions,
      isHealthy: false,
    })
  } catch (error) {
    console.error("Analysis error:", error)
    return NextResponse.json(
      { error: "Analysis failed" },
      { status: 500 }
    )
  }
}
