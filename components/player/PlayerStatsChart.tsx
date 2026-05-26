import { motion } from 'framer-motion'
import type { Player } from '@/types'

interface PlayerStatsChartProps {
  player: Player
}

const statItems = [
  { key: 'appearances' as const, label: 'Appearances', max: 10, color: 'from-fifa-blue to-fifa-cyan' },
  { key: 'goals' as const, label: 'Goals', max: 10, color: 'from-fifa-green to-emerald-400' },
  { key: 'assists' as const, label: 'Assists', max: 10, color: 'from-fifa-blue to-fifa-green' },
]

export function PlayerStatsChart({ player }: PlayerStatsChartProps) {
  return (
    <div className="space-y-4">
      {statItems.map((item, idx) => {
        const val = player[item.key] || 0
        const pct = Math.min((val / item.max) * 100, 100)
        return (
          <div key={item.key}>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <span className="text-white/60">{item.label}</span>
              <span className="text-white font-bold font-heading">{val}</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 1.2, delay: idx * 0.15, ease: 'easeOut' }}
                className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
