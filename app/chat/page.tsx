"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useTranslation } from "react-i18next"
import { Send, Bot, User, Check, CheckCheck, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface Message {
  id: number
  text: string
  sender: "user" | "bot"
  timestamp: Date
  status: "sent" | "delivered" | "read"
  suggestions?: string[]
}

export default function ChatPage() {
  const { t, i18n } = useTranslation()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: i18n.language === "hi" 
        ? "नमस्ते! मैं किसान कल्याण AI सहायक हूं। मैं आपकी मदद कर सकता हूं:\n\n🌤️ मौसम की जानकारी\n💰 फसल के भाव\n📋 सरकारी योजनाएं\n🌾 खेती संबंधी सलाह\n\nआप क्या जानना चाहते हैं?"
        : "Hello! I'm the Kisan Kalyan AI assistant. I can help you with:\n\n🌤️ Weather information\n💰 Crop prices\n📋 Government schemes\n🌾 Farming advice\n\nWhat would you like to know?",
      sender: "bot",
      timestamp: new Date(),
      status: "read",
      suggestions: i18n.language === "hi" 
        ? ["मौसम बताओ", "गेहूं का भाव", "सरकारी योजनाएं"]
        : ["Check weather", "Crop prices", "Government schemes"]
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  const sendMessage = async (messageText: string) => {
    if (!messageText.trim()) return

    const userMessage: Message = {
      id: messages.length + 1,
      text: messageText,
      sender: "user",
      timestamp: new Date(),
      status: "sent",
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")

    // Update to delivered
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === userMessage.id ? { ...m, status: "delivered" } : m))
      )
    }, 300)

    // Show typing indicator
    setIsTyping(true)

    try {
      const response = await fetch("/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: messageText,
          language: i18n.language 
        }),
      })

      const data = await response.json()

      setIsTyping(false)
      
      const botMessage: Message = {
        id: messages.length + 2,
        text: data.message || (i18n.language === "hi" 
          ? "क्षमा करें, कुछ गड़बड़ हुई। कृपया फिर से प्रयास करें।"
          : "Sorry, something went wrong. Please try again."),
        sender: "bot",
        timestamp: new Date(),
        status: "read",
        suggestions: data.suggestions,
      }
      
      setMessages((prev) => [
        ...prev.map((m) => (m.id === userMessage.id ? { ...m, status: "read" } : m)),
        botMessage,
      ])
    } catch {
      setIsTyping(false)
      const errorMessage: Message = {
        id: messages.length + 2,
        text: i18n.language === "hi"
          ? "कनेक्शन में समस्या है। कृपया बाद में प्रयास करें।"
          : "Connection issue. Please try again later.",
        sender: "bot",
        timestamp: new Date(),
        status: "read",
      }
      setMessages((prev) => [...prev, errorMessage])
    }
  }

  const handleSend = () => {
    sendMessage(inputValue)
  }

  const handleSuggestionClick = (suggestion: string) => {
    sendMessage(suggestion)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <main className="flex h-[calc(100vh-4rem)] flex-col bg-gradient-to-b from-secondary/30 to-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary via-primary to-primary/90 px-4 py-4 shadow-lg">
        <div className="mx-auto flex max-w-4xl items-center gap-3">
          <div className="relative">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
              <Bot className="h-7 w-7 text-primary-foreground" />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-primary bg-emerald-400">
              <Sparkles className="h-3 w-3 text-emerald-900" />
            </div>
          </div>
          <div>
            <h1 className="flex items-center gap-2 text-lg font-bold text-primary-foreground">
              {i18n.language === "hi" ? "AI चैटबॉट" : "AI Chatbot"}
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-medium">
                {i18n.language === "hi" ? "किसान सहायक" : "Farming Assistant"}
              </span>
            </h1>
            <p className="text-sm text-primary-foreground/70">
              {isTyping 
                ? (i18n.language === "hi" ? "टाइप कर रहा है..." : "Typing...") 
                : (i18n.language === "hi" ? "ऑनलाइन • तुरंत जवाब" : "Online • Instant responses")}
            </p>
          </div>
        </div>
      </div>

      {/* Chat Container */}
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col overflow-hidden px-4 py-4">
        <Card className="flex flex-1 flex-col overflow-hidden border-none bg-transparent shadow-none">
          {/* Messages Area */}
          <CardContent className="flex-1 overflow-y-auto p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id}>
                  <div
                    className={cn(
                      "flex gap-2",
                      message.sender === "user" ? "flex-row-reverse" : "flex-row"
                    )}
                  >
                    {/* Avatar */}
                    {message.sender === "bot" && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/80 shadow-md">
                        <Bot className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}

                    {/* Message Bubble */}
                    <div
                      className={cn(
                        "relative max-w-[80%] rounded-2xl px-4 py-2.5 shadow-md",
                        message.sender === "user"
                          ? "rounded-br-md bg-gradient-to-br from-primary to-primary/90 text-primary-foreground"
                          : "rounded-bl-md bg-card text-foreground"
                      )}
                    >
                      {/* Message tail */}
                      <div
                        className={cn(
                          "absolute top-0 h-3 w-3",
                          message.sender === "user"
                            ? "-right-1.5 border-l-[6px] border-t-[6px] border-l-transparent border-t-primary"
                            : "-left-1.5 border-r-[6px] border-t-[6px] border-r-transparent border-t-card"
                        )}
                      />

                      <p className="whitespace-pre-line text-sm leading-relaxed">{message.text}</p>

                      {/* Timestamp & Status */}
                      <div
                        className={cn(
                          "mt-1 flex items-center justify-end gap-1",
                          message.sender === "user"
                            ? "text-primary-foreground/70"
                            : "text-muted-foreground"
                        )}
                      >
                        <span className="text-[10px]">{formatTime(message.timestamp)}</span>
                        {message.sender === "user" && (
                          <span className="text-[10px]">
                            {message.status === "sent" && <Check className="h-3 w-3" />}
                            {message.status === "delivered" && <CheckCheck className="h-3 w-3" />}
                            {message.status === "read" && (
                              <CheckCheck className="h-3 w-3 text-sky-300" />
                            )}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* User Avatar */}
                    {message.sender === "user" && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent/80 shadow-md">
                        <User className="h-4 w-4 text-accent-foreground" />
                      </div>
                    )}
                  </div>

                  {/* Suggestions */}
                  {message.sender === "bot" && message.suggestions && message.suggestions.length > 0 && (
                    <div className="ml-10 mt-2 flex flex-wrap gap-2">
                      {message.suggestions.map((suggestion, idx) => (
                        <Button
                          key={idx}
                          variant="outline"
                          size="sm"
                          className="h-auto rounded-full border-primary/30 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/10"
                          onClick={() => handleSuggestionClick(suggestion)}
                        >
                          {suggestion}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex gap-2">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/80 shadow-md">
                    <Bot className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <div className="rounded-2xl rounded-bl-md bg-card px-4 py-3 shadow-md">
                    <div className="flex gap-1">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:-0.3s]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:-0.15s]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/60" />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </CardContent>

          {/* Input Area */}
          <div className="border-t border-border bg-card/80 p-4 backdrop-blur-sm">
            <div className="flex gap-3">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder={i18n.language === "hi" ? "अपना संदेश लिखें..." : t("typeMessage")}
                className="h-12 flex-1 rounded-full border-2 bg-background px-5 shadow-sm transition-all focus:border-primary focus:shadow-md"
              />
              <Button
                onClick={handleSend}
                size="icon"
                className="h-12 w-12 rounded-full shadow-lg transition-all hover:scale-105 hover:shadow-xl"
                disabled={!inputValue.trim() || isTyping}
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
            <p className="mt-2 text-center text-xs text-muted-foreground">
              {i18n.language === "hi" 
                ? "मौसम, फसल भाव, योजनाएं या खेती के बारे में पूछें"
                : "Ask about weather, crop prices, schemes, or farming tips"}
            </p>
          </div>
        </Card>
      </div>
    </main>
  )
}
