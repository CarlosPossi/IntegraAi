"use client"

import { X, AlertCircle, ToggleLeft, ToggleRight } from 'lucide-react'

interface SettingsModalProps {
  isOpen: boolean
  onClose: () => void
  onActivateEmergency: () => void
  isEmergencyModeActive: boolean
}

export function SettingsModal({ isOpen, onClose, onActivateEmergency, isEmergencyModeActive }: SettingsModalProps) {
  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />
      
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 bg-card rounded-lg shadow-2xl border border-border z-50 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">Configurações</h2>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded-lg transition">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  Modo de Emergência
                  <span className={`text-xs px-2 py-1 rounded-full font-bold ${isEmergencyModeActive ? 'bg-red-500 text-white' : 'bg-gray-500 text-white'}`}>
                    {isEmergencyModeActive ? 'ATIVADO' : 'INATIVO'}
                  </span>
                </h3>
                <p className="text-sm text-muted-foreground mt-2">
                  Ativa suporte intensivo para situações de crise psicológica. A IA fornecerá técnicas de resgate imediatas e recursos de emergência.
                </p>
                <button
                  onClick={onActivateEmergency}
                  className={`mt-4 w-full font-semibold py-2 px-4 rounded-lg transition flex items-center justify-center gap-2 ${
                    isEmergencyModeActive
                      ? 'bg-gray-500 hover:bg-gray-600 text-white'
                      : 'bg-red-500 hover:bg-red-600 text-white'
                  }`}
                >
                  {isEmergencyModeActive ? (
                    <>
                      <ToggleRight className="w-4 h-4" />
                      Desativar Modo de Emergência
                    </>
                  ) : (
                    <>
                      <ToggleLeft className="w-4 h-4" />
                      Ativar Modo de Emergência
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Status Atual */}
          <div className="bg-card border border-border rounded-lg p-4">
            <h3 className="font-semibold text-foreground mb-3">Status do Sistema</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Estado</span>
                <span className={`font-semibold ${isEmergencyModeActive ? 'text-red-500' : 'text-green-500'}`}>
                  {isEmergencyModeActive ? '🚨 Modo de Emergência' : '✓ Modo Normal'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">IA Ativa</span>
                <span className="font-semibold text-green-500">✓ EmpathAI Online</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Suporte</span>
                <span className="font-semibold text-blue-500">Disponível 24/7</span>
              </div>
            </div>
          </div>

          {/* Recursos */}
          <div className="bg-card border border-border rounded-lg p-4">
            <h3 className="font-semibold text-foreground mb-3">Recursos de Emergência</h3>
            <div className="space-y-2 text-sm">
              <p className="text-muted-foreground">
                <strong>CVV:</strong> 188 (Prevenção ao Suicídio)
              </p>
              <p className="text-muted-foreground">
                <strong>SAMU:</strong> 192 (Emergência Médica)
              </p>
              <p className="text-muted-foreground">
                <strong>Disque Saúde:</strong> 136 (Informações de Saúde)
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 bg-primary text-primary-foreground font-semibold py-2 px-4 rounded-lg hover:bg-primary/90 transition"
        >
          Fechar
        </button>
      </div>
    </>
  )
}
