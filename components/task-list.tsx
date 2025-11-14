"use client"

import { CheckCircle2, Circle, Zap } from "lucide-react"
import type { Task } from "@/lib/agent-tasks"
import { useState } from "react"

interface TaskListProps {
  tasks: Task[]
  onTaskClick?: (task: Task) => void
  isLoading?: boolean
}

export function TaskList({ tasks, onTaskClick, isLoading }: TaskListProps) {
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set())
  const [selectedTask, setSelectedTask] = useState<string | null>(null)

  const toggleTask = (taskId: string) => {
    const newCompleted = new Set(completedTasks)
    if (newCompleted.has(taskId)) {
      newCompleted.delete(taskId)
    } else {
      newCompleted.add(taskId)
    }
    setCompletedTasks(newCompleted)
  }

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task.id)
    onTaskClick?.(task)
    setTimeout(() => setSelectedTask(null), 500)
  }

  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`group flex items-start gap-3 p-3 rounded-lg border border-border bg-card hover:bg-accent/50 transition cursor-pointer ${
            isLoading && selectedTask === task.id ? "ring-2 ring-primary" : ""
          }`}
          onClick={() => handleTaskClick(task)}
        >
          <button
            onClick={(e) => {
              e.stopPropagation()
              toggleTask(task.id)
            }}
            className="mt-0.5 flex-shrink-0 transition"
          >
            {completedTasks.has(task.id) ? (
              <CheckCircle2 className="w-5 h-5 text-primary" />
            ) : (
              <Circle className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
            )}
          </button>

          <div className="flex-1 min-w-0">
            <p
              className={`font-medium text-sm leading-tight ${
                completedTasks.has(task.id) ? "line-through text-muted-foreground" : "text-foreground"
              }`}
            >
              {task.title}
            </p>
            <p className="text-xs text-muted-foreground mt-1">{task.description}</p>
          </div>

          <div className="flex-shrink-0 flex items-center gap-2">
            <span className="text-xs font-medium px-2 py-1 rounded bg-primary/10 text-primary">{task.category}</span>
            <Zap className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition" />
          </div>
        </div>
      ))}
    </div>
  )
}
