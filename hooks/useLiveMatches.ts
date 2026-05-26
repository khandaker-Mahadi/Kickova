import { useState, useEffect, useCallback } from 'react'
import { matches, matchesMap } from '@/data/matches'

const STORAGE_KEY = 'fifa-live-scores'

function loadLiveScores(): Record<string, { home: number; away: number }> {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveLiveScores(scores: Record<string, { home: number; away: number }>) {
  try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(scores)) } catch { /* noop */ }
}

export function useLiveMatches() {
  const [liveMatchIds] = useState<string[]>(() => {
    return matches.filter(m => m.status === 'live' || (m.status === 'scheduled' && m.homeTeam && m.awayTeam)).slice(0, 2).map(m => m.id)
  })

  const [scores, setScores] = useState<Record<string, { home: number; away: number }>>(() => {
    const saved = loadLiveScores()
    const initial: Record<string, { home: number; away: number }> = {}
    liveMatchIds.forEach(id => {
      const m = matchesMap.get(id)
      initial[id] = saved[id] || { home: m?.homeScore || 0, away: m?.awayScore || 0 }
    })
    return initial
  })

  const [lastUpdate, setLastUpdate] = useState(() => Date.now())

  const simulateGoal = useCallback(() => {
    setScores(prev => {
      const next = { ...prev }
      const ids = Object.keys(next)
      if (ids.length === 0) return prev
      const targetId = ids[Math.floor(Math.random() * ids.length)]
      const isHome = Math.random() > 0.5
      next[targetId] = {
        home: next[targetId].home + (isHome ? 1 : 0),
        away: next[targetId].away + (isHome ? 0 : 1),
      }
      saveLiveScores(next)
      return next
    })
    setLastUpdate(Date.now())
  }, [])

  useEffect(() => {
    const interval = setInterval(simulateGoal, Math.random() * 8000 + 7000)
    return () => clearInterval(interval)
  }, [simulateGoal])

  return { liveMatchIds, scores, lastUpdate }
}
