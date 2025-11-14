"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { X, Send, Loader2, Heart, AlertCircle, Clock, Trash2, Settings } from 'lucide-react'
import { getPsychologyResponse } from "@/lib/psychology-ai-service"
import { PsychologyHistoryDetail } from "./psychology-history-detail"
import { EmergencyModeModal } from "./emergency-mode-modal"
import type { Agent } from "./dashboard"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

interface HistoryItem {
  id: string
  question: string
  answer: string
  timestamp: Date
}

interface PsychologyModalProps {
  isOpen: boolean
  onClose: () => void
}

export function PsychologyModal({ isOpen, onClose }: PsychologyModalProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Olá! Sou EmpathAI, sua assistente de bem-estar mental. Estou aqui para apoiar sua saúde emocional e equilíbrio no trabalho. Como você está se sentindo hoje? 💙",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [selectedHistoryItem, setSelectedHistoryItem] = useState<HistoryItem | null>(null)
  const [showEmergencySettings, setShowEmergencySettings] = useState(false)
  const [isEmergencyMode, setIsEmergencyMode] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const psychologist: Agent = {
    id: "psychologist",
    name: "EmpathAI",
    title: "Assistente de Bem-Estar Mental",
    description: "Apoio em saúde mental e bem-estar emocional",
    icon: "💙",
    color: "from-violet-500 to-purple-500",
    specialty: "Saúde mental, estresse e equilíbrio vida-trabalho",
  }

  useEffect(() => {
    const savedHistory = localStorage.getItem("psychology-history")
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory)
        setHistory(
          parsed.map((item: any) => ({
            ...item,
            timestamp: new Date(item.timestamp),
          })),
        )
      } catch (e) {
        console.log("Failed to parse history")
      }
    }
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const addToHistory = (question: string, answer: string) => {
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      question,
      answer,
      timestamp: new Date(),
    }
    const updatedHistory = [newItem, ...history].slice(0, 50)
    setHistory(updatedHistory)
    localStorage.setItem("psychology-history", JSON.stringify(updatedHistory))
  }

  const handleActivateEmergency = () => {
    setIsEmergencyMode(true)
    setShowEmergencySettings(false)
    const emergencyMessage = `🚨 MODO DE EMERGÊNCIA ATIVADO

Estou aqui para você AGORA. Vamos trabalhar juntas nesta situação.

**Primeiro, vamos acalmá-lo:**

1️⃣ **Respiração de Resgate (AGORA - 2 minutos)**
   • Inspire profundamente pelo nariz (4 contagens)
   • Segure (7 contagens)
   • Expire lentamente pela boca (8 contagens)
   • Repita 4 vezes

2️⃣ **Você não está sozinho**
   • Digite como se sente AGORA
   • Vamos resolver JUNTAS

3️⃣ **Recursos Imediatos**
   • CVV (prevenção ao suicídio): 188
   • Disque Saúde: 136
   • SAMU: 192

Como você está se sentindo agora? Descreva em detalhes.`

    const assistantMessage: Message = {
      id: Date.now().toString(),
      role: "assistant",
      content: emergencyMessage,
      timestamp: new Date(),
    }

    setMessages([assistantMessage])
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    const userInput = input
    setInput("")
    setIsLoading(true)

    try {
      const response = await getPsychologyResponse(userInput, isEmergencyMode)

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
      addToHistory(userInput, response)
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        role: "assistant",
        content: "Desculpe, houve um erro ao processar sua mensagem. Tente novamente.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleClearHistory = () => {
    if (window.confirm("Tem certeza que deseja limpar todo o histórico?")) {
      setHistory([])
      localStorage.removeItem("psychology-history")
      setShowHistory(false)
    }
  }

  const handleClearChat = () => {
    if (window.confirm("Tem certeza que deseja limpar a conversa atual?")) {
      setIsEmergencyMode(false)
      setMessages([
        {
          id: "1",
          role: "assistant",
          content:
            "Olá! Sou EmpathAI, sua assistente de bem-estar mental. Estou aqui para apoiar sua saúde emocional e equilíbrio no trabalho. Como você está se sentindo hoje? 💙",
          timestamp: new Date(),
        },
      ])
    }
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-40 transition-opacity" onClick={onClose} />

      {selectedHistoryItem && (
        <PsychologyHistoryDetail item={selectedHistoryItem} onClose={() => setSelectedHistoryItem(null)} />
      )}

      <EmergencyModeModal
        isOpen={showEmergencySettings}
        onClose={() => setShowEmergencySettings(false)}
        onActivateEmergency={handleActivateEmergency}
      />

      {/* Modal */}
      <div className={`fixed bottom-20 right-4 w-96 max-h-[500px] bg-card rounded-lg shadow-2xl border z-50 flex flex-col overflow-hidden md:bottom-24 md:right-6 transition-all ${isEmergencyMode ? "border-red-500/50" : "border-border"}`}>
        {/* Header */}
        <div
          className={`p-4 bg-gradient-to-r border-b border-border flex items-center justify-between transition-all ${
            isEmergencyMode ? "from-red-500/10 to-orange-500/10" : "from-violet-500/10 to-purple-500/10"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className={`text-2xl transition-all ${isEmergencyMode ? "animate-pulse" : ""}`}>
              {isEmergencyMode ? "🚨" : "💙"}
            </span>
            <div>
              <h3 className="font-semibold text-card-foreground">EmpathAI</h3>
              <p className="text-xs text-muted-foreground">{isEmergencyMode ? "Modo de Emergência" : "Bem-estar Mental"}</p>
            </div>
            <div className={`ml-auto flex items-center gap-2 ${isEmergencyMode ? "text-red-500" : "text-violet-500"}`}>
              <Heart className="w-4 h-4" />
              <span className="text-xs font-medium">{isEmergencyMode ? "Crise" : "Suporte"}</span>
            </div>
          </div>
          <div className="flex gap-1">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="p-1 hover:bg-muted rounded-lg transition text-muted-foreground hover:text-foreground"
            >
              <Clock className="w-5 h-5" />
            </button>
            <button
              onClick={() => setShowEmergencySettings(true)}
              className="p-1 hover:bg-muted rounded-lg transition text-muted-foreground hover:text-foreground"
            >
              <Settings className="w-5 h-5" />
            </button>
            <button
              onClick={handleClearChat}
              className="p-1 hover:bg-muted rounded-lg transition text-muted-foreground hover:text-foreground"
            >
              <Trash2 className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              className="p-1 hover:bg-muted rounded-lg transition text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {showHistory && (
          <div className="border-b border-border bg-muted/50 max-h-40 overflow-y-auto p-3 space-y-2">
            {history.length === 0 ? (
              <p className="text-xs text-muted-foreground text-center py-2">Nenhum histórico ainda</p>
            ) : (
              history.map((item) => (
                <div
                  key={item.id}
                  className={`bg-card p-2 rounded border border-border/50 text-xs cursor-pointer hover:bg-card/80 transition ${isEmergencyMode ? "border-red-500/20" : ""}`}
                >
                  <p className={`font-medium mb-1 ${isEmergencyMode ? "text-red-500" : "text-violet-500"}`}>
                    {item.question}
                  </p>
                  <p className="text-muted-foreground line-clamp-1">{item.answer}</p>
                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => setSelectedHistoryItem(item)}
                      className={`text-xs px-2 py-1 rounded transition ${
                        isEmergencyMode
                          ? "bg-red-500/10 text-red-600 hover:bg-red-500/20"
                          : "bg-violet-500/10 text-violet-600 hover:bg-violet-500/20"
                      }`}
                    >
                      Ver Tudo
                    </button>
                    <button
                      onClick={() => setInput(item.question)}
                      className={`text-xs px-2 py-1 rounded text-white transition ${isEmergencyMode ? "bg-red-500 hover:bg-red-600" : "bg-violet-500 hover:bg-violet-600"}`}
                    >
                      Reenviar
                    </button>
                  </div>
                </div>
              ))
            )}
            {history.length > 0 && (
              <button
                onClick={handleClearHistory}
                className="w-full text-xs bg-red-500/10 text-red-600 px-2 py-1 rounded hover:bg-red-500/20 transition mt-2"
              >
                Limpar Tudo
              </button>
            )}
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-card/50">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xs px-4 py-2 rounded-lg ${
                  message.role === "user"
                    ? `text-white rounded-br-none ${isEmergencyMode ? "bg-red-500" : "bg-violet-500"}`
                    : "bg-muted text-muted-foreground rounded-bl-none flex items-start gap-2"
                }`}
              >
                {message.role === "assistant" && (
                  <Heart className={`w-4 h-4 flex-shrink-0 mt-0.5 ${isEmergencyMode ? "text-red-500" : "text-violet-500"}`} />
                )}
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-muted rounded-lg px-4 py-2 rounded-bl-none flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                <span className="text-sm text-muted-foreground">EmpathAI está respondendo...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-border bg-card">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isEmergencyMode ? "Conte-me como você se sente..." : "Compartilhe seus sentimentos..."}
              disabled={isLoading}
              className="flex-1 px-4 py-2 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 disabled:opacity-50 transition-all"
              style={{
                focusRingColor: isEmergencyMode ? "rgb(239, 68, 68)" : "rgb(168, 85, 247)",
              }}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className={`p-2 rounded-lg text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition ${isEmergencyMode ? "bg-red-500" : "bg-violet-500"}`}
            >
              <Send size={20} />
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            Conversa confidencial e segura
          </p>
        </form>
      </div>
    </>
  )
}
