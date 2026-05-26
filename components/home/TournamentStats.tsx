import { AnimatedCounter } from '@/components/ui/AnimatedCounter'

const stats = [
  { end: 48, suffix: '', label: 'Teams' },
  { end: 104, suffix: '', label: 'Matches' },
  { end: 16, suffix: '', label: 'Stadiums' },
  { end: 32, suffix: '', label: 'Days' },
]

export function TournamentStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
      {stats.map((stat, i) => (
        <div key={i} className="glass rounded-2xl p-6 md:p-8">
          <AnimatedCounter end={stat.end} suffix={stat.suffix} label={stat.label} />
        </div>
      ))}
    </div>
  )
}
