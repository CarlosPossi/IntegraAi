"use client"

interface EfficiencyGaugeProps {
  efficiency: number
  agentName: string
}

export function EfficiencyGauge({ efficiency, agentName }: EfficiencyGaugeProps) {
  const circumference = 2 * Math.PI * 45
  const offset = circumference - (efficiency / 100) * circumference

  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <div className="relative w-32 h-32">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
          {/* Background circle */}
          <circle cx="60" cy="60" r="45" fill="none" stroke="currentColor" strokeWidth="8" className="text-border" />

          {/* Progress circle - dynamic colors based on efficiency */}
          <circle
            cx="60"
            cy="60"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className={`transition-all duration-500 ${
              efficiency >= 80
                ? "text-green-500"
                : efficiency >= 60
                  ? "text-blue-500"
                  : efficiency >= 40
                    ? "text-yellow-500"
                    : "text-orange-500"
            }`}
          />
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-foreground">{efficiency}%</span>
          <span className="text-xs text-muted-foreground">Eficiência</span>
        </div>
      </div>

      {/* Status label */}
      <div className="text-center">
        <p className="text-sm font-medium text-card-foreground">{agentName}</p>
        <p
          className={`text-xs font-semibold ${
            efficiency >= 80
              ? "text-green-600"
              : efficiency >= 60
                ? "text-blue-600"
                : efficiency >= 40
                  ? "text-yellow-600"
                  : "text-orange-600"
          }`}
        >
          {efficiency >= 80
            ? "Excelente"
            : efficiency >= 60
              ? "Muito Bom"
              : efficiency >= 40
                ? "Bom"
                : "Precisa melhorar"}
        </p>
      </div>
    </div>
  )
}
