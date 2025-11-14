"use client"

import { X, Trash2, Eye } from "lucide-react"
import { useState } from "react"
import { HistoryDetailModal } from "./history-detail-modal"

interface HistoryItem {
  id: string
  message: string
  response: string
  timestamp: Date
}

interface ChatHistoryProps {
  history: HistoryItem[]
  onSelectHistory: (message: string) => void
  onClearHistory: () => void
  isOpen: boolean
  onToggle: () => void
}

export function ChatHistory({ history, onSelectHistory, onClearHistory, isOpen, onToggle }: ChatHistoryProps) {
  const [selectedItem, setSelectedItem] = useState<HistoryItem | null>(null)

  return (
    <>
      {/* History Drawer */}
      <div
        className={`fixed inset-y-0 left-0 z-40 w-96 bg-card border-r border-border transform transition-transform duration-300 overflow-y-auto ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="sticky top-0 p-4 border-b border-border bg-card/80 backdrop-blur">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Histórico</h3>
            <button onClick={onToggle} className="p-1 hover:bg-muted rounded transition" title="Fechar">
              <X size={18} />
            </button>
          </div>

          {/* Clear History Button */}
          {history.length > 0 && (
            <button
              onClick={onClearHistory}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm bg-destructive/10 text-destructive hover:bg-destructive/20 rounded transition"
              title="Limpar histórico"
            >
              <Trash2 size={16} />
              Limpar Tudo
            </button>
          )}
        </div>

        {/* History Items */}
        <div className="p-2">
          {history.length === 0 ? (
            <p className="text-sm text-muted-foreground p-4 text-center">Nenhum histórico ainda</p>
          ) : (
            <div className="space-y-3">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="w-full text-left p-3 rounded transition group border border-border/50 hover:border-primary/50 bg-card hover:bg-muted/50"
                >
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs font-semibold text-primary mb-1">Pergunta:</p>
                      <p className="text-sm text-foreground line-clamp-2">{item.message}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-secondary mb-1">Resposta:</p>
                      <p className="text-xs text-muted-foreground line-clamp-2">{item.response}</p>
                    </div>
                    <div className="flex gap-2 pt-2 border-t border-border/30">
                      <button
                        onClick={() => {
                          onSelectHistory(item.message)
                          onToggle()
                        }}
                        className="flex-1 text-xs px-2 py-1 rounded bg-primary/10 text-primary hover:bg-primary/20 transition"
                      >
                        Reenviar
                      </button>
                      <button
                        onClick={() => setSelectedItem(item)}
                        className="flex-1 text-xs px-2 py-1 rounded bg-secondary/10 text-secondary hover:bg-secondary/20 transition flex items-center justify-center gap-1"
                      >
                        <Eye size={14} />
                        Ver Tudo
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground/60">
                      {item.timestamp.toLocaleTimeString("pt-BR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/20 z-30" onClick={onToggle} />}

      {/* History Detail Modal */}
      <HistoryDetailModal
        isOpen={selectedItem !== null}
        onClose={() => setSelectedItem(null)}
        message={selectedItem?.message || ""}
        response={selectedItem?.response || ""}
        timestamp={selectedItem?.timestamp || new Date()}
      />
    </>
  )
}
