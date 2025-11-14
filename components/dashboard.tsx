"use client"

import { useState } from "react"
import { Sidebar } from "./sidebar"
import { ChatInterface } from "./chat-interface"
import { AgentCard } from "./agent-card"
import { EfficiencyGauge } from "./efficiency-gauge"
import { AGENT_TASKS, type Task } from "@/lib/agent-tasks"
import { TaskList } from "./task-list"
import { PsychologyModal } from "./psychology-modal"
import { SettingsModal } from "./settings-modal"

export interface Agent {
  id: string
  name: string
  title: string
  description: string
  icon: string
  color: string
  specialty: string
}

const AGENTS: Agent[] = [
  {
    id: "analyst",
    name: "Alex Analista",
    title: "Analista de Dados",
    description: "Especialista em análise de dados e insights",
    icon: "📊",
    color: "from-blue-500 to-purple-500",
    specialty: "Análise de dados, tendências e relatórios",
  },
  {
    id: "manager",
    name: "Sofia Gestora",
    title: "Gerente de Projetos",
    description: "Coordena tarefas e cronogramas",
    icon: "📋",
    color: "from-purple-500 to-pink-500",
    specialty: "Planejamento, cronogramas e organização",
  },
  {
    id: "content",
    name: "Marcus Criativo",
    title: "Especialista em Conteúdo",
    description: "Cria e otimiza conteúdo",
    icon: "✍️",
    color: "from-pink-500 to-red-500",
    specialty: "Redação, criatividade e otimização",
  },
  {
    id: "developer",
    name: "Tech Dev",
    title: "Assistente Técnico",
    description: "Suporta questões técnicas",
    icon: "⚙️",
    color: "from-green-500 to-blue-500",
    specialty: "Desenvolvimento, código e arquitetura",
  },
  {
    id: "strategist",
    name: "Laura Estratégia",
    title: "Estrategista de Negócios",
    description: "Elabora estratégias e planos",
    icon: "🎯",
    color: "from-orange-500 to-yellow-500",
    specialty: "Estratégia, negócios e planejamento",
  },
  {
    id: "support",
    name: "Coach Bem-estar",
    title: "Suporte e Bem-estar",
    description: "Oferece orientação e motivação",
    icon: "💡",
    color: "from-cyan-500 to-teal-500",
    specialty: "Motivação, bem-estar e orientação",
  },
]

const AGENT_EFFICIENCY: Record<string, number> = {
  analyst: 85,
  manager: 78,
  content: 82,
  developer: 90,
  strategist: 88,
  support: 92,
}

export function Dashboard() {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(AGENTS[0])
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [isAILoading, setIsAILoading] = useState(false)
  const [isPsychologyModalOpen, setIsPsychologyModalOpen] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [isEmergencyMode, setIsEmergencyMode] = useState(false)

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task)
  }

  const handleActivateEmergency = () => {
    setIsEmergencyMode(true)
    setIsPsychologyModalOpen(true)
    setIsSettingsOpen(false)
  }

  return (
    <div className="flex h-screen bg-background">
      {!isEmergencyMode && (
        <Sidebar
          isOpen={isSidebarOpen}
          onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
          selectedAgent={selectedAgent}
          onSelectAgent={setSelectedAgent}
          agents={AGENTS}
        />
      )}

      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card">
          {isEmergencyMode && (
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold text-red-500">Modo de Emergência Ativado</span>
            </div>
          )}
          <div></div>
          <button
            onClick={() => setIsSettingsOpen(true)}
            className="p-2 hover:bg-muted rounded-lg transition text-muted-foreground hover:text-foreground"
            title="Configurações"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-2.573 1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543-.94-3.31.826-2.37 2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>

        <div className="flex-1 flex flex-col md:flex-row gap-4 p-4 overflow-hidden">
          {isEmergencyMode ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <div className="bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/20 rounded-lg p-8 max-w-md">
                <div className="text-6xl mb-4">🚨</div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Modo de Emergência Ativado</h2>
                <p className="text-muted-foreground mb-6">
                  Você está em contato com EmpathAI. Nossa IA especializada em saúde mental está aqui para ajudá-lo neste momento difícil.
                </p>
                <button
                  onClick={() => setIsPsychologyModalOpen(true)}
                  className="w-full bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition"
                >
                  Conversar com EmpathAI
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto">
                {selectedAgent === null ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full auto-rows-max">
                    {AGENTS.map((agent) => (
                      <AgentCard key={agent.id} agent={agent} isSelected={false} onClick={() => setSelectedAgent(agent)} />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h1 className="text-3xl font-bold text-foreground">{selectedAgent.name}</h1>
                        <p className="text-muted-foreground">{selectedAgent.description}</p>
                      </div>
                      <button
                        onClick={() => setSelectedAgent(null)}
                        className="px-4 py-2 text-sm font-medium text-primary-foreground bg-primary rounded-lg hover:bg-primary/90 transition"
                      >
                        Ver Todos
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-card rounded-lg border border-border p-4 flex flex-col items-center justify-center">
                        <EfficiencyGauge
                          efficiency={AGENT_EFFICIENCY[selectedAgent.id] || 75}
                          agentName={selectedAgent.name}
                        />
                      </div>

                      <div className="bg-card rounded-lg border border-border p-4">
                        <div className="flex gap-2 mb-3">
                          <span className="text-2xl">{selectedAgent.icon}</span>
                          <div>
                            <h3 className="font-semibold text-card-foreground">Especialidade</h3>
                            <p className="text-sm text-muted-foreground">{selectedAgent.specialty}</p>
                          </div>
                        </div>
                        <div className="mt-4 p-3 bg-primary/5 rounded-lg">
                          <p className="text-xs font-medium text-primary mb-1">Tarefas Sugeridas</p>
                          <p className="text-lg font-bold text-foreground">{AGENT_TASKS[selectedAgent.id]?.length || 0}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-card rounded-lg border border-border p-4">
                      <div>
                        <h3 className="font-semibold text-card-foreground mb-3">Exemplos de Tarefas</h3>
                        <TaskList
                          tasks={AGENT_TASKS[selectedAgent.id] || []}
                          onTaskClick={handleTaskClick}
                          isLoading={isAILoading}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {selectedAgent && (
                <div className="w-full md:w-2/5 flex flex-col bg-card rounded-lg border border-border overflow-hidden">
                  <ChatInterface
                    agent={selectedAgent}
                    prefilledMessage={selectedTask?.title}
                    taskDescription={selectedTask?.description}
                    onMessageSent={() => {
                      setSelectedTask(null)
                      setIsAILoading(false)
                    }}
                    onLoadingChange={setIsAILoading}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {!isEmergencyMode && (
        <button
          onClick={() => setIsPsychologyModalOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-lg hover:shadow-xl hover:scale-110 transition-transform flex items-center justify-center text-2xl hover:from-violet-600 hover:to-purple-700 z-30"
          title="Conversar com EmpathAI"
        >
          💙
        </button>
      )}

      <PsychologyModal isOpen={isPsychologyModalOpen} onClose={() => setIsPsychologyModalOpen(false)} />
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} onActivateEmergency={handleActivateEmergency} />
    </div>
  )
}
