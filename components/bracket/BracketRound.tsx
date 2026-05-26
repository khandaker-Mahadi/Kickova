import type { BracketNode } from '@/types'
import { BracketMatch } from './BracketMatch'

interface BracketRoundProps {
  name: string
  matches: BracketNode[]
  winnerPath?: Set<string>
  onMatchClick?: (matchId: string) => void
}

export function BracketRound({ name, matches, winnerPath, onMatchClick }: BracketRoundProps) {
  return (
    <div className="flex flex-col justify-center gap-3 md:gap-4 min-w-[200px] md:min-w-[220px]">
      <div className="text-center mb-2">
        <span className="text-[10px] md:text-xs font-heading font-bold text-white/40 uppercase tracking-widest">
          {name}
        </span>
      </div>
      <div className="flex flex-col items-center gap-3 md:gap-4">
        {matches.map((match) => (
          <div key={match.matchId} className="relative flex items-center gap-0">
            <BracketMatch
              match={match}
              isWinnerPath={winnerPath?.has(match.matchId) ?? false}
              onClick={() => onMatchClick?.(match.matchId)}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
