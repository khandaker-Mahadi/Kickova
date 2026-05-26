import { useParams, Link } from 'react-router-dom'
import { playersMap } from '@/data/players'
import { teamsMap } from '@/data/teams'
import { PageTransition } from '@/components/layout/PageTransition'
import { GlassCard } from '@/components/ui/GlassCard'
import { PlayerStatsChart } from '@/components/player/PlayerStatsChart'

export default function PlayerDetails() {
  const { id } = useParams<{ id: string }>()
  const player = playersMap.get(id || '')

  if (!player) {
    return (
      <PageTransition>
        <div className="pt-24 pb-20 px-4 text-center">
          <h1 className="text-2xl font-heading font-bold text-white mb-2">Player Not Found</h1>
          <Link to="/players" className="text-fifa-blue hover:underline text-sm">Back to Players</Link>
        </div>
      </PageTransition>
    )
  }

  const team = teamsMap.get(player.teamId)
  const initials = player.name.split(' ').map(n => n[0]).join('').slice(0, 2)

  return (
    <PageTransition>
      <div className="pt-24 pb-20 px-4 max-w-5xl mx-auto">
        <Link to="/players" className="inline-flex items-center gap-1 text-xs text-white/40 hover:text-white mb-6 transition-colors">
          &larr; Back to Players
        </Link>

        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent p-8 md:p-12 mb-8">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,212,255,0.06),transparent_70%)]" />
          <div className="relative flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-fifa-blue/20 to-fifa-green/20 flex items-center justify-center">
              <span className="text-3xl md:text-4xl font-heading font-bold text-gradient">{initials}</span>
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-2xl md:text-4xl font-heading font-black text-white">{player.name}</h1>
              <div className="flex items-center justify-center md:justify-start gap-3 mt-2 flex-wrap">
                <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-white/60">{player.position}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-white/60">#{player.number}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-white/60">{player.age} yrs</span>
              </div>
              {team && (
                <div className="flex items-center justify-center md:justify-start gap-2 mt-3">
                  <img src={team.flagUrl} alt={team.name} className="w-5 h-4 rounded object-cover" />
                  <span className="text-sm text-white/60">{team.name}</span>
                </div>
              )}
              <p className="text-sm text-white/40 mt-1">{player.club}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="grid grid-cols-2 md:col-span-2 md:grid-cols-3 gap-4">
            <GlassCard className="p-4 md:p-6 text-center">
              <div className="text-2xl md:text-3xl font-heading font-bold text-gradient">{player.appearances}</div>
              <div className="text-[10px] text-white/40 mt-1 uppercase tracking-wider">Appearances</div>
            </GlassCard>
            <GlassCard className="p-4 md:p-6 text-center">
              <div className="text-2xl md:text-3xl font-heading font-bold text-gradient">{player.goals}</div>
              <div className="text-[10px] text-white/40 mt-1 uppercase tracking-wider">Goals</div>
            </GlassCard>
            <GlassCard className="p-4 md:p-6 text-center">
              <div className="text-2xl md:text-3xl font-heading font-bold text-gradient">{player.assists}</div>
              <div className="text-[10px] text-white/40 mt-1 uppercase tracking-wider">Assists</div>
            </GlassCard>
          </div>

          <GlassCard className="p-4 md:p-6">
            <h3 className="text-xs text-white/40 uppercase tracking-wider mb-4 font-medium">Performance</h3>
            <PlayerStatsChart player={player} />
          </GlassCard>
        </div>
      </div>
    </PageTransition>
  )
}
