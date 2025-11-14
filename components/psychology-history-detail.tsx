"use client"

import { X } from "lucide-react"

interface PsychologyHistoryDetailProps {
  item: {
    id: string
    question: string
    answer: string
    timestamp: Date
  } | null
  onClose: () => void
}

export function PsychologyHistoryDetail({ item, onClose }: PsychologyHistoryDetailProps) {
  if (!item) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-[60] flex items-center justify-center p-4">
        {/* Header */}
        <div className="bg-card border border-border rounded-lg shadow-lg w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-border bg-gradient-to-r from-violet-500/10 to-purple-500/10">
            <h2 className="font-semibold text-foreground">Histórico - Dra. Therapia</h2>
            <button onClick={onClose} className="p-1 hover:bg-muted rounded transition">
              <X size={20} />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Question */}
            <div>
              <p className="text-sm font-semibold text-violet-600 mb-2">Sua pergunta:</p>
              <div className="bg-violet-500/10 rounded-lg p-4 border border-violet-200 dark:border-violet-900">
                <p className="text-sm text-foreground whitespace-pre-wrap">{item.question}</p>
              </div>
            </div>

            {/* Response */}
            <div>
              <p className="text-sm font-semibold text-violet-600 mb-2">Resposta da Dra. Therapia:</p>
              <div className="bg-violet-500/10 rounded-lg p-4 border border-violet-200 dark:border-violet-900">
                <p className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">{item.answer}</p>
              </div>
            </div>

            {/* Timestamp */}
            <div className="text-xs text-muted-foreground border-t border-border pt-4">
              <p>
                Data:{" "}
                {item.timestamp.toLocaleString("pt-BR", {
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
          <div className="p-4 border-t border-border bg-card">
            <button
              onClick={onClose}
              className="w-full px-4 py-2 rounded-lg bg-violet-500 text-white hover:bg-violet-600 transition font-medium"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
