"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Send, Loader2, Sparkles, History, Trash2 } from "lucide-react"
import type { Agent } from "./dashboard"
import { getAgentResponse } from "@/lib/ai-service"
import { ChatHistory } from "./chat-history"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  isFromTask?: boolean
}

interface HistoryItem {
  id: string
  message: string
  response: string
  timestamp: Date
}

interface ChatInterfaceProps {
  agent: Agent
  prefilledMessage?: string
  taskDescription?: string
  onMessageSent?: () => void
  onLoadingChange?: (isLoading: boolean) => void
}

export function ChatInterface({
  agent,
  prefilledMessage,
  taskDescription,
  onMessageSent,
  onLoadingChange,
}: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: `Olá! Eu sou ${agent.name}, ${agent.description.toLowerCase()}. Como posso ajudar você hoje? 👋`,
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState(prefilledMessage || "")
  const [isLoading, setIsLoading] = useState(false)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    const savedHistory = localStorage.getItem(`chat-history-${agent.id}`)
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory).map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp),
        }))
        setHistory(parsed)
      } catch (error) {
        console.error("[v0] Error loading history from localStorage:", error)
      }
    }
  }, [agent.id])

  useEffect(() => {
    localStorage.setItem(`chat-history-${agent.id}`, JSON.stringify(history))
  }, [history, agent.id])

  useEffect(() => {
    if (prefilledMessage && input === prefilledMessage && input.trim()) {
      handleSubmitTask()
    }
  }, [prefilledMessage])

  useEffect(() => {
    onLoadingChange?.(isLoading)
  }, [isLoading, onLoadingChange])

  const addToHistory = (message: string, response: string) => {
    setHistory((prev) => [
      {
        id: Date.now().toString(),
        message: message,
        response: response,
        timestamp: new Date(),
      },
      ...prev.slice(0, 49),
    ])
  }

  const handleSubmitTask = async () => {
    if (!input.trim() || isLoading) return

    const fullMessage = taskDescription ? `${input}\n\nDescrição: ${taskDescription}` : input

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
      isFromTask: true,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await getAgentResponse(agent, fullMessage)

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
      addToHistory(input, response)
      onMessageSent?.()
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await handleSubmitTask()
  }

  const handleClearChat = () => {
    setMessages([
      {
        id: "1",
        role: "assistant",
        content: `Olá! Eu sou ${agent.name}, ${agent.description.toLowerCase()}. Como posso ajudar você hoje? 👋`,
        timestamp: new Date(),
      },
    ])
  }

  const handleSelectFromHistory = (message: string) => {
    setInput(message)
  }

  return (
    <div className="flex flex-col h-full relative">
      {/* Header */}
      <div className="p-4 border-b border-border bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{agent.icon}</span>
            <div>
              <h2 className="font-semibold text-card-foreground">{agent.name}</h2>
              <p className="text-xs text-muted-foreground">{agent.title}</p>
            </div>
          </div>
          {/* History and clear buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => setIsHistoryOpen(true)}
              className="p-2 hover:bg-muted rounded transition"
              title="Ver histórico"
            >
              <History size={18} className="text-muted-foreground" />
            </button>
            <button
              onClick={handleClearChat}
              className="p-2 hover:bg-destructive/10 rounded transition"
              title="Limpar conversa"
            >
              <Trash2 size={18} className="text-destructive" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-card/50">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.role === "user"
                  ? `bg-primary text-primary-foreground rounded-br-none ${message.isFromTask ? "ring-2 ring-primary/50 flex items-start gap-2" : ""}`
                  : "bg-muted text-muted-foreground rounded-bl-none"
              }`}
            >
              <div className="flex gap-2 items-start">
                {message.isFromTask && <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5" />}
                <div>
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  <span className="text-xs opacity-70 mt-1 block">
                    {message.timestamp.toLocaleTimeString("pt-BR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-muted rounded-lg px-4 py-2 rounded-bl-none">
              <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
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
            placeholder="Digite sua mensagem..."
            disabled={isLoading}
            className="flex-1 px-4 py-2 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="p-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <Send size={20} />
          </button>
        </div>
      </form>

      {/* Chat History Drawer */}
      <ChatHistory
        history={history}
        onSelectHistory={handleSelectFromHistory}
        onClearHistory={() => setHistory([])}
        isOpen={isHistoryOpen}
        onToggle={() => setIsHistoryOpen(!isHistoryOpen)}
      />
    </div>
  )
}
