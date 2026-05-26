import { useMemo } from 'react'

interface FormationPlayer {
  name: string
  position: string
  number: number
}

interface FormationViewProps {
  formation?: string
  players: FormationPlayer[]
}

export function FormationView({ formation = '4-3-3', players }: FormationViewProps) {
  const rows = formation.split('-').map(Number)

  const positions = useMemo(() => {
    const result: FormationPlayer[][] = []
    let idx = 0
    result.push(players.slice(idx, idx + 1))
    idx += 1
    for (const count of rows) {
      result.push(players.slice(idx, idx + count))
      idx += count
    }
    while (result.length < 5) result.push([])
    return result
  }, [players, rows])

  return (
    <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden border border-white/[0.06] bg-gradient-to-b from-fifa-green/[0.03] via-fifa-dark to-fifa-blue/[0.03]">
      <div className="absolute top-3 left-3 text-[10px] text-white/30 font-mono">{formation}</div>

      <div className="flex flex-col justify-around h-full px-2 py-8">
        {positions.map((row, rowIdx) => (
          <div key={rowIdx} className={`flex ${rowIdx === 0 ? 'justify-center' : 'justify-around'} gap-1`}>
            {row.length > 0 ? row.map((p, i) => (
              <div key={i} className="flex flex-col items-center gap-0.5">
                <div className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center border-2 text-[9px] font-bold font-mono ${
                  rowIdx === 0
                    ? 'bg-yellow-500/20 border-yellow-500/40 text-yellow-400'
                    : 'bg-fifa-blue/10 border-fifa-blue/30 text-fifa-blue'
                }`}>
                  {p.number}
                </div>
                <span className="text-[7px] text-white/50 truncate max-w-14 text-center leading-tight">{p.name}</span>
              </div>
            )) : <div className="w-7 h-7" />}
          </div>
        ))}
      </div>
    </div>
  )
}
