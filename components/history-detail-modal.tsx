"use client"

import { X } from "lucide-react"

interface HistoryDetailModalProps {
  isOpen: boolean
  onClose: () => void
  message: string
  response: string
  timestamp: Date
}

export function HistoryDetailModal({ isOpen, onClose, message, response, timestamp }: HistoryDetailModalProps) {
  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
        <div className="bg-card border border-border rounded-lg shadow-lg w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-gradient-to-r from-primary/10 to-secondary/10">
            <h2 className="font-semibold text-foreground">Detalhes do Histórico</h2>
            <button onClick={onClose} className="p-1 hover:bg-muted rounded transition">
              <X size={20} />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Question */}
            <div>
              <p className="text-sm font-semibold text-primary mb-2">Pergunta:</p>
              <div className="bg-primary/10 rounded-lg p-4 border border-primary/20">
                <p className="text-sm text-foreground whitespace-pre-wrap">{message}</p>
              </div>
            </div>

            {/* Response */}
            <div>
              <p className="text-sm font-semibold text-secondary mb-2">Resposta:</p>
              <div className="bg-secondary/10 rounded-lg p-4 border border-secondary/20">
                <p className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">{response}</p>
              </div>
            </div>

            {/* Timestamp */}
            <div className="text-xs text-muted-foreground border-t border-border pt-4">
              <p>
                Enviado em:{" "}
                {timestamp.toLocaleString("pt-BR", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                })}
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-border bg-card flex gap-2">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition font-medium"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
