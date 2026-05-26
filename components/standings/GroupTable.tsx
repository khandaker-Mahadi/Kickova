import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import type { Standing } from '@/types'
import { Link } from 'react-router-dom'

interface GroupTableProps {
  standings: Standing[]
  groupName: string
  index?: number
}

export function GroupTable({ standings, groupName, index = 0 }: GroupTableProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <div className="glass rounded-2xl overflow-hidden">
        <div className="px-4 md:px-6 py-4 border-b border-white/[0.06]">
          <h3 className="font-heading font-bold text-sm text-white/90">{groupName}</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.04]">
                <th className="px-4 md:px-6 py-3 text-left text-[10px] text-white/40 font-medium uppercase tracking-wider">#</th>
                <th className="px-2 py-3 text-left text-[10px] text-white/40 font-medium uppercase tracking-wider">Team</th>
                <th className="px-3 py-3 text-center text-[10px] text-white/40 font-medium uppercase tracking-wider">P</th>
                <th className="px-3 py-3 text-center text-[10px] text-white/40 font-medium uppercase tracking-wider">W</th>
                <th className="px-3 py-3 text-center text-[10px] text-white/40 font-medium uppercase tracking-wider">D</th>
                <th className="px-3 py-3 text-center text-[10px] text-white/40 font-medium uppercase tracking-wider">L</th>
                <th className="hidden md:table-cell px-3 py-3 text-center text-[10px] text-white/40 font-medium uppercase tracking-wider">GD</th>
                <th className="px-3 py-3 text-center text-[10px] text-white/40 font-medium uppercase tracking-wider">Pts</th>
              </tr>
            </thead>
            <tbody>
              {standings.map((team, i) => (
                <motion.tr
                  key={team.teamId}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={cn(
                    'border-b border-white/[0.02] transition-colors hover:bg-white/[0.02]',
                    team.qualified && 'bg-fifa-green/[0.02]'
                  )}
                >
                  <td className="px-4 md:px-6 py-3">
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        'text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center',
                        i === 0 ? 'text-fifa-green bg-fifa-green/10' : i === 1 ? 'text-fifa-blue bg-fifa-blue/10' : 'text-white/30 bg-white/5'
                      )}>
                        {i + 1}
                      </span>
                    </div>
                  </td>
                  <td className="px-2 py-3">
                    <Link to={`/match/${team.teamId}`} className="flex items-center gap-2 hover:text-fifa-blue transition-colors">
                      <img src={team.flagUrl} alt={team.teamName} className="w-5 h-4 rounded object-cover" />
                      <span className="font-semibold text-white/80 text-xs truncate max-w-[100px]">{team.shortName}</span>
                    </Link>
                  </td>
                  <td className="px-3 py-3 text-center text-white/70 text-xs">{team.played}</td>
                  <td className="px-3 py-3 text-center text-white/70 text-xs">{team.won}</td>
                  <td className="px-3 py-3 text-center text-white/70 text-xs">{team.drawn}</td>
                  <td className="px-3 py-3 text-center text-white/70 text-xs">{team.lost}</td>
                  <td className="hidden md:table-cell px-3 py-3 text-center text-xs">
                    <span className={cn(
                      'font-semibold',
                      team.goalDifference > 0 ? 'text-fifa-green' : team.goalDifference < 0 ? 'text-red-400' : 'text-white/50'
                    )}>
                      {team.goalDifference > 0 ? '+' : ''}{team.goalDifference}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-center">
                    <span className="font-heading font-bold text-sm text-white">{team.points}</span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-4 md:px-6 py-2 border-t border-white/[0.04] flex items-center gap-3 text-[10px] text-white/30">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-fifa-green/50" /> Qualified
          </span>
        </div>
      </div>
    </motion.div>
  )
}
