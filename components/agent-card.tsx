"use client"

import type { Agent } from "./dashboard"

interface AgentCardProps {
  agent: Agent
  isSelected: boolean
  onClick: () => void
}

export function AgentCard({ agent, isSelected, onClick }: AgentCardProps) {
  return (
    <button
      onClick={onClick}
      className={`relative overflow-hidden rounded-lg border transition-all duration-300 p-6 text-left ${
        isSelected
          ? "border-primary bg-primary/10 ring-2 ring-primary"
          : "border-border bg-card hover:border-primary hover:shadow-lg"
      }`}
    >
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${agent.color} opacity-5`}></div>

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-3">
          <span className="text-4xl">{agent.icon}</span>
          <div className={`px-2 py-1 rounded text-xs font-semibold bg-gradient-to-r ${agent.color} text-white`}>
            {agent.title}
          </div>
        </div>

        <h3 className="text-lg font-bold text-card-foreground mb-1">{agent.name}</h3>
        <p className="text-sm text-muted-foreground mb-4">{agent.description}</p>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <span className="text-xs text-muted-foreground">Especial em:</span>
          <span className="text-xs font-medium text-primary">{agent.specialty.split(",")[0]}</span>
        </div>
      </div>
    </button>
  )
}
