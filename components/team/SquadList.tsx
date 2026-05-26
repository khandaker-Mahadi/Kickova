import type { Player } from '@/types'

interface SquadListProps {
  players: Player[]
  title?: string
}

export function SquadList({ players, title = 'Squad' }: SquadListProps) {
  const positions = ['GK', 'DF', 'MF', 'FW'] as const
  const positionLabels = { GK: 'Goalkeepers', DF: 'Defenders', MF: 'Midfielders', FW: 'Forwards' }

  return (
    <div>
      <h3 className="text-sm font-heading font-bold text-white/70 mb-4 uppercase tracking-wider">{title}</h3>
      {positions.map(pos => {
        const positionPlayers = players.filter(p => p.position === pos)
        if (positionPlayers.length === 0) return null
        return (
          <div key={pos} className="mb-5">
            <h4 className="text-[10px] text-white/40 uppercase tracking-wider mb-2 font-medium">{positionLabels[pos]}</h4>
            <div className="space-y-1">
              {positionPlayers.map(player => (
                <div key={player.id} className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/[0.03] transition-colors">
                  <span className="w-6 text-center text-[10px] text-white/30 font-mono">{player.number}</span>
                  <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[10px] text-white/50 font-bold">
                    {player.position}
                  </div>
                  <span className="text-sm text-white/80 font-medium">{player.name}</span>
                  <span className="ml-auto text-[10px] text-white/30">{player.club}</span>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
