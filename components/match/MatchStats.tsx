import { motion } from 'framer-motion'

interface MatchStatsProps {
  possession: { home: number; away: number }
  shots: { home: number; away: number }
  shotsOnTarget: { home: number; away: number }
  corners: { home: number; away: number }
  fouls: { home: number; away: number }
  yellowCards: { home: number; away: number }
  redCards: { home: number; away: number }
  offsides: { home: number; away: number }
  homeColor?: string
  awayColor?: string
}

const statConfig = [
  { key: 'possession', label: 'Possession', suffix: '%' },
  { key: 'shots', label: 'Shots', suffix: '' },
  { key: 'shotsOnTarget', label: 'Shots on Target', suffix: '' },
  { key: 'corners', label: 'Corners', suffix: '' },
  { key: 'fouls', label: 'Fouls', suffix: '' },
  { key: 'yellowCards', label: 'Yellow Cards', suffix: '' },
  { key: 'redCards', label: 'Red Cards', suffix: '' },
  { key: 'offsides', label: 'Offsides', suffix: '' },
] as const

export function MatchStatsDisplay({ stats, homeColor = '#00d4ff', awayColor = '#00ff88' }: { stats: MatchStatsProps; homeColor?: string; awayColor?: string }) {
  return (
    <div className="space-y-4">
      {statConfig.map(({ key, label, suffix }, idx) => {
        const homeVal = stats[key as keyof MatchStatsProps] as { home: number; away: number }
        const total = homeVal.home + homeVal.away
        const homePercent = total > 0 ? (homeVal.home / total) * 100 : 50

        return (
          <motion.div
            key={key}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.08 }}
            className="space-y-1.5"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white/80 w-8 text-right">{homeVal.home}{suffix}</span>
              <span className="text-white/40 uppercase text-[10px] tracking-wider font-medium">{label}</span>
              <span className="font-semibold text-white/80 w-8">{homeVal.away}{suffix}</span>
            </div>
            <div className="relative h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${homePercent}%` }}
                transition={{ duration: 1, delay: idx * 0.08 + 0.3 }}
                className="absolute left-0 top-0 h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${homeColor}, ${awayColor})` }}
              />
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
