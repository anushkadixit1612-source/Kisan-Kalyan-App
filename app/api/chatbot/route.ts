import { NextRequest, NextResponse } from "next/server"

// Intent detection patterns
const intents = {
  weather: [
    /weather/i, /mausam/i, /मौसम/i, /temperature/i, /rain/i, /बारिश/i, /वर्षा/i,
    /forecast/i, /climate/i, /hot/i, /cold/i, /humidity/i, /आर्द्रता/i
  ],
  cropPrice: [
    /price/i, /rate/i, /mandi/i, /bhav/i, /भाव/i, /मूल्य/i, /कीमत/i, /market/i,
    /msp/i, /sell/i, /बेचना/i, /wheat/i, /rice/i, /गेहूं/i, /चावल/i, /दाम/i
  ],
  schemes: [
    /scheme/i, /yojana/i, /योजना/i, /government/i, /सरकारी/i, /subsidy/i, /सब्सिडी/i,
    /pm.?kisan/i, /किसान/i, /loan/i, /ऋण/i, /insurance/i, /बीमा/i, /benefit/i, /लाभ/i
  ],
  farming: [
    /crop/i, /फसल/i, /seed/i, /बीज/i, /fertilizer/i, /खाद/i, /pest/i, /कीट/i,
    /disease/i, /रोग/i, /irrigation/i, /सिंचाई/i, /harvest/i, /कटाई/i, /plant/i,
    /sow/i, /बोना/i, /organic/i, /जैविक/i, /soil/i, /मिट्टी/i
  ],
  equipment: [
    /tractor/i, /ट्रैक्टर/i, /harvester/i, /equipment/i, /उपकरण/i, /machine/i,
    /rent/i, /किराया/i, /tool/i, /औजार/i, /pump/i, /पंप/i, /sprayer/i
  ],
  greeting: [
    /hello/i, /hi/i, /namaste/i, /नमस्ते/i, /good morning/i, /good evening/i,
    /hey/i, /हाय/i, /सुप्रभात/i, /शुभ/i
  ]
}

// Location extraction patterns
const locationPatterns = [
  /in\s+([a-zA-Z\s]+?)(?:\s*(?:city|district|state|weather|,|$))/i,
  /at\s+([a-zA-Z\s]+?)(?:\s*(?:city|district|state|weather|,|$))/i,
  /for\s+([a-zA-Z\s]+?)(?:\s*(?:city|district|state|weather|,|$))/i,
  /([a-zA-Z]+)\s+(?:weather|mausam|ka mausam)/i,
  /weather\s+(?:in|at|for)?\s*([a-zA-Z\s]+)/i,
]

// Common Indian cities for fallback detection
const indianCities = [
  "delhi", "mumbai", "bangalore", "bengaluru", "chennai", "kolkata", "hyderabad",
  "pune", "ahmedabad", "jaipur", "lucknow", "kanpur", "nagpur", "indore", "bhopal",
  "patna", "vadodara", "ghaziabad", "ludhiana", "agra", "nashik", "meerut", "rajkot",
  "varanasi", "srinagar", "chandigarh", "coimbatore", "madurai", "kochi", "visakhapatnam"
]

function extractLocation(message: string): string | null {
  const lowerMessage = message.toLowerCase()
  
  // Check for common Indian cities first
  for (const city of indianCities) {
    if (lowerMessage.includes(city)) {
      return city.charAt(0).toUpperCase() + city.slice(1)
    }
  }
  
  // Try pattern matching
  for (const pattern of locationPatterns) {
    const match = message.match(pattern)
    if (match && match[1]) {
      const location = match[1].trim()
      if (location.length > 2 && location.length < 50) {
        return location
      }
    }
  }
  
  return null
}

function detectIntent(message: string): string {
  for (const [intent, patterns] of Object.entries(intents)) {
    for (const pattern of patterns) {
      if (pattern.test(message)) {
        return intent
      }
    }
  }
  return "unknown"
}

async function getWeatherData(location: string): Promise<{
  success: boolean
  data?: {
    temp: number
    humidity: number
    description: string
    icon: string
    city: string
  }
  error?: string
}> {
  const apiKey = process.env.OPENWEATHERMAP_API_KEY
  
  if (!apiKey) {
    // Return mock data if no API key
    return {
      success: true,
      data: {
        temp: 28 + Math.floor(Math.random() * 10),
        humidity: 50 + Math.floor(Math.random() * 30),
        description: "Partly cloudy",
        icon: "02d",
        city: location
      }
    }
  }
  
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(location)},IN&units=metric&appid=${apiKey}`
    )
    
    if (!response.ok) {
      throw new Error("Location not found")
    }
    
    const data = await response.json()
    
    return {
      success: true,
      data: {
        temp: Math.round(data.main.temp),
        humidity: data.main.humidity,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        city: data.name
      }
    }
  } catch {
    return {
      success: false,
      error: "Could not fetch weather data"
    }
  }
}

// Crop prices data (mock data - in production would come from API)
const cropPrices: Record<string, { price: number; msp: number; trend: string }> = {
  wheat: { price: 2400, msp: 2275, trend: "up" },
  rice: { price: 2200, msp: 2183, trend: "stable" },
  cotton: { price: 6800, msp: 6620, trend: "up" },
  soybean: { price: 4500, msp: 4600, trend: "down" },
  maize: { price: 2100, msp: 2090, trend: "stable" },
  sugarcane: { price: 350, msp: 315, trend: "up" },
  mustard: { price: 5400, msp: 5450, trend: "stable" },
  groundnut: { price: 6000, msp: 6377, trend: "down" }
}

// Government schemes data
const schemesInfo = [
  { name: "PM-KISAN", benefit: "Rs. 6,000 per year direct income support" },
  { name: "PMFBY", benefit: "Crop insurance at low premium rates" },
  { name: "Kisan Credit Card", benefit: "Loans up to Rs. 3 lakh at 4% interest" },
  { name: "Soil Health Card", benefit: "Free soil testing and recommendations" }
]

interface ChatResponse {
  message: string
  suggestions?: string[]
}

function generateResponse(intent: string, message: string, lang: string): ChatResponse {
  const isHindi = lang === "hi"
  
  switch (intent) {
    case "greeting":
      return {
        message: isHindi 
          ? "नमस्ते! मैं किसान कल्याण AI सहायक हूं। मैं आपकी मदद कर सकता हूं:\n\n🌤️ मौसम की जानकारी\n💰 फसल के भाव\n📋 सरकारी योजनाएं\n🌾 खेती संबंधी सलाह\n\nआप क्या जानना चाहते हैं?"
          : "Hello! I'm the Kisan Kalyan AI assistant. I can help you with:\n\n🌤️ Weather information\n💰 Crop prices\n📋 Government schemes\n🌾 Farming advice\n\nWhat would you like to know?",
        suggestions: isHindi 
          ? ["मौसम बताओ", "गेहूं का भाव", "सरकारी योजनाएं"]
          : ["Check weather", "Crop prices", "Government schemes"]
      }
    
    case "cropPrice": {
      const cropMatch = Object.keys(cropPrices).find(crop => 
        message.toLowerCase().includes(crop)
      )
      
      if (cropMatch) {
        const crop = cropPrices[cropMatch]
        const trendIcon = crop.trend === "up" ? "📈" : crop.trend === "down" ? "📉" : "➡️"
        return {
          message: isHindi
            ? `📊 ${cropMatch.charAt(0).toUpperCase() + cropMatch.slice(1)} के आज के भाव:\n\n💰 मंडी भाव: ₹${crop.price}/क्विंटल\n🏛️ MSP: ₹${crop.msp}/क्विंटल\n${trendIcon} रुझान: ${crop.trend === "up" ? "बढ़ रहा है" : crop.trend === "down" ? "गिर रहा है" : "स्थिर"}\n\n${crop.price > crop.msp ? "✅ MSP से ऊपर - बेचने का अच्छा समय!" : "⚠️ MSP से नीचे - थोड़ा रुकें"}`
            : `📊 Today's ${cropMatch.charAt(0).toUpperCase() + cropMatch.slice(1)} prices:\n\n💰 Market Price: ₹${crop.price}/quintal\n🏛️ MSP: ₹${crop.msp}/quintal\n${trendIcon} Trend: ${crop.trend === "up" ? "Rising" : crop.trend === "down" ? "Falling" : "Stable"}\n\n${crop.price > crop.msp ? "✅ Above MSP - Good time to sell!" : "⚠️ Below MSP - Consider waiting"}`,
          suggestions: isHindi 
            ? ["और फसलों के भाव", "मंडी जानकारी", "बेचने की सलाह"]
            : ["More crop prices", "Mandi info", "Selling advice"]
        }
      }
      
      // General crop price info
      const topCrops = Object.entries(cropPrices)
        .slice(0, 4)
        .map(([name, data]) => `${name}: ₹${data.price}`)
        .join("\n")
      
      return {
        message: isHindi
          ? `📊 आज के प्रमुख फसल भाव (प्रति क्विंटल):\n\n${topCrops}\n\nकिसी विशेष फसल का भाव जानने के लिए फसल का नाम बताएं।`
          : `📊 Today's Major Crop Prices (per quintal):\n\n${topCrops}\n\nAsk about a specific crop for detailed pricing information.`,
        suggestions: isHindi
          ? ["गेहूं का भाव", "चावल का भाव", "कपास का भाव"]
          : ["Wheat price", "Rice price", "Cotton price"]
      }
    }
    
    case "schemes":
      return {
        message: isHindi
          ? `📋 किसानों के लिए प्रमुख सरकारी योजनाएं:\n\n${schemesInfo.map((s, i) => `${i + 1}. ${s.name}\n   ${s.benefit}`).join("\n\n")}\n\nविस्तृत जानकारी के लिए योजनाएं पेज देखें।`
          : `📋 Key Government Schemes for Farmers:\n\n${schemesInfo.map((s, i) => `${i + 1}. ${s.name}\n   ${s.benefit}`).join("\n\n")}\n\nVisit the Schemes page for detailed information.`,
        suggestions: isHindi
          ? ["PM-KISAN के बारे में", "फसल बीमा", "KCC के बारे में"]
          : ["About PM-KISAN", "Crop insurance", "About KCC"]
      }
    
    case "farming":
      return {
        message: isHindi
          ? "🌾 खेती संबंधी सहायता:\n\nमैं आपकी मदद कर सकता हूं:\n• फसल रोग की पहचान (फोटो अपलोड करें)\n• बुआई का सही समय\n• खाद और उर्वरक की सलाह\n• सिंचाई प्रबंधन\n\n'फसल विश्लेषण' पेज पर अपनी फसल की फोटो अपलोड करें।"
          : "🌾 Farming Assistance:\n\nI can help you with:\n• Crop disease identification (upload photo)\n• Optimal sowing time\n• Fertilizer recommendations\n• Irrigation management\n\nUpload your crop photo on the 'Analyze Crop' page for diagnosis.",
        suggestions: isHindi
          ? ["फसल विश्लेषण", "खाद की सलाह", "सिंचाई टिप्स"]
          : ["Crop analysis", "Fertilizer advice", "Irrigation tips"]
      }
    
    case "equipment":
      return {
        message: isHindi
          ? "🚜 कृषि उपकरण:\n\nआप 'उपकरण' पेज पर जाकर:\n• ट्रैक्टर, हार्वेस्टर किराए पर ले सकते हैं\n• अपने उपकरण किराए पर दे सकते हैं\n• नज़दीकी उपलब्ध उपकरण देख सकते हैं\n\nक्या आप कोई विशेष उपकरण ढूंढ रहे हैं?"
          : "🚜 Farm Equipment:\n\nVisit the 'Equipment' page to:\n• Rent tractors, harvesters, and more\n• List your equipment for rental\n• Browse nearby available equipment\n\nAre you looking for any specific equipment?",
        suggestions: isHindi
          ? ["ट्रैक्टर चाहिए", "उपकरण किराए पर देना है", "नज़दीकी उपकरण"]
          : ["Need tractor", "List equipment", "Nearby equipment"]
      }
    
    default:
      return {
        message: isHindi
          ? "मैं आपकी बात समझ नहीं पाया। कृपया इनमें से कोई विषय चुनें:\n\n🌤️ मौसम - जैसे 'दिल्ली का मौसम'\n💰 भाव - जैसे 'गेहूं का भाव बताओ'\n📋 योजनाएं - जैसे 'PM-KISAN के बारे में'\n🌾 खेती - जैसे 'फसल में कीड़े लगे हैं'"
          : "I didn't quite understand. Please try one of these topics:\n\n🌤️ Weather - e.g., 'Weather in Delhi'\n💰 Prices - e.g., 'What's wheat price today'\n📋 Schemes - e.g., 'Tell me about PM-KISAN'\n🌾 Farming - e.g., 'How to control pests'",
        suggestions: isHindi
          ? ["मौसम बताओ", "फसल के भाव", "सरकारी योजनाएं"]
          : ["Check weather", "Crop prices", "Government schemes"]
      }
  }
}

export async function POST(req: NextRequest) {
  try {
    const { message, language = "en" } = await req.json()
    
    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }
    
    const intent = detectIntent(message)
    const isHindi = language === "hi"
    
    // Handle weather intent specially
    if (intent === "weather") {
      const location = extractLocation(message) || "Delhi"
      const weatherResult = await getWeatherData(location)
      
      if (weatherResult.success && weatherResult.data) {
        const { temp, humidity, description, city } = weatherResult.data
        const response: ChatResponse = {
          message: isHindi
            ? `🌤️ ${city} का मौसम:\n\n🌡️ तापमान: ${temp}°C\n💧 आर्द्रता: ${humidity}%\n☁️ स्थिति: ${description}\n\n${temp > 35 ? "⚠️ गर्मी अधिक है, सिंचाई का ध्यान रखें।" : temp < 15 ? "❄️ ठंड है, फसलों को ढकें।" : "✅ खेती के लिए अनुकूल मौसम।"}`
            : `🌤️ Weather in ${city}:\n\n🌡️ Temperature: ${temp}°C\n💧 Humidity: ${humidity}%\n☁️ Conditions: ${description}\n\n${temp > 35 ? "⚠️ High temperature - ensure proper irrigation." : temp < 15 ? "❄️ Cold weather - protect your crops." : "✅ Favorable conditions for farming."}`,
          suggestions: isHindi
            ? ["कल का मौसम", "सिंचाई की सलाह", "फसल सुरक्षा"]
            : ["Tomorrow's forecast", "Irrigation advice", "Crop protection"]
        }
        
        return NextResponse.json(response)
      }
    }
    
    const response = generateResponse(intent, message, language)
    return NextResponse.json(response)
    
  } catch (error) {
    console.error("Chatbot error:", error)
    return NextResponse.json(
      { error: "Failed to process message" },
      { status: 500 }
    )
  }
}
