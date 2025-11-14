"use client"

import { Menu, X, Zap } from "lucide-react"
import type { Agent } from "./dashboard"

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
  selectedAgent: Agent | null
  onSelectAgent: (agent: Agent) => void
  agents: Agent[]
}

export function Sidebar({ isOpen, onToggle, selectedAgent, onSelectAgent, agents }: SidebarProps) {
  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={onToggle}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-primary text-primary-foreground rounded-lg"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`${
          isOpen ? "w-64" : "w-0"
        } bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-300 overflow-hidden flex flex-col`}
      >
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="text-primary w-7 h-7 fill-primary" />
            <h1 className="text-xl font-bold text-balance">Integra.AI</h1>
          </div>
          <p className="text-sm text-sidebar-foreground/60">Seus parceiros de IA</p>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          <p className="text-xs font-semibold text-sidebar-foreground/50 px-2 mb-3">ASSISTENTES</p>
          {agents.map((agent) => (
            <button
              key={agent.id}
              onClick={() => onSelectAgent(agent)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                selectedAgent?.id === agent.id
                  ? "bg-sidebar-primary text-sidebar-primary-foreground font-semibold"
                  : "text-sidebar-foreground hover:bg-sidebar-border"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">{agent.icon}</span>
                <div className="min-w-0">
                  <p className="font-medium text-sm">{agent.name}</p>
                  <p className="text-xs opacity-75">{agent.title}</p>
                </div>
              </div>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-sidebar-border space-y-2">
          <p className="text-xs text-sidebar-foreground/60 px-2">Versão 1.0</p>
          <button className="w-full px-4 py-2 rounded-lg text-sm bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90 transition">
            Configurações
          </button>
        </div>
      </aside>
    </>
  )
}
