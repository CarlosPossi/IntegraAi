"use client"

import type React from "react"
import { X, AlertCircle, Heart, Phone, Zap } from 'lucide-react'

interface EmergencyModeModalProps {
  isOpen: boolean
  onClose: () => void
  onActivateEmergency: () => void
}

export function EmergencyModeModal({ isOpen, onClose, onActivateEmergency }: EmergencyModeModalProps) {
  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-[70] transition-opacity" onClick={onClose} />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 bg-card rounded-lg shadow-2xl border border-border z-[80] overflow-hidden">
        <div className="p-6 bg-gradient-to-r from-red-500/10 to-orange-500/10 border-b border-border">
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="w-6 h-6 text-red-500" />
            <h3 className="text-lg font-semibold text-card-foreground">Configurações</h3>
            <button onClick={onClose} className="ml-auto p-1 hover:bg-muted rounded-lg transition">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="bg-muted p-4 rounded-lg border border-border/50">
            <h4 className="font-semibold text-card-foreground mb-2 flex items-center gap-2">
              <Zap className="w-4 h-4 text-orange-500" />
              Modo de Emergência
            </h4>
            <p className="text-sm text-muted-foreground mb-4">
              Ative este modo se você está passando por uma crise emocional ou psicológica. Receba suporte imediato com técnicas de resgate e orientações profissionais.
            </p>
            <button
              onClick={onActivateEmergency}
              className="w-full px-4 py-3 rounded-lg bg-red-500 text-white hover:bg-red-600 font-semibold transition flex items-center justify-center gap-2"
            >
              <Heart className="w-5 h-5" />
              Ativar Modo de Emergência
            </button>
          </div>

          <div className="bg-amber-500/10 p-4 rounded-lg border border-amber-500/20">
            <p className="text-sm text-amber-700 dark:text-amber-400 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>
                Se você está em risco imediato, entre em contato com uma linha de prevenção ao suicida ou procure atendimento de emergência.
              </span>
            </p>
          </div>

          <div className="pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground text-center">
              EmpathAI está aqui para apoiar sua saúde mental. Você não está sozinho.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
