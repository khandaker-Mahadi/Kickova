import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import { bracketRounds } from '@/data/bracket'
import { BracketRound } from './BracketRound'
import { useNavigate } from 'react-router-dom'

function computeExpectedPath(): Set<string> {
  const path = new Set<string>()
  bracketRounds.forEach(round => {
    round.matches.forEach(m => {
      const fav = m.homeTeam && m.awayTeam
        ? (m.homeTeam.fifaRanking < m.awayTeam.fifaRanking ? m.homeTeam.id : m.awayTeam.id)
        : null
      if (fav === 'arg' || fav === 'bra' || fav === 'fra') {
        path.add(m.matchId)
      }
    })
  })
  return path
}

export function BracketView() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const navigate = useNavigate()

  const winnerPath = computeExpectedPath()

  function checkScroll() {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 0)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10)
  }

  useEffect(() => {
    checkScroll()
    const el = scrollRef.current
    el?.addEventListener('scroll', checkScroll)
    return () => el?.removeEventListener('scroll', checkScroll)
  }, [])

  function scroll(dir: 'left' | 'right') {
    const el = scrollRef.current
    if (!el) return
    el.scrollBy({ left: dir === 'left' ? -400 : 400, behavior: 'smooth' })
  }

  function handleMatchClick(matchId: string) {
    navigate(`/match/${matchId}`)
  }

  return (
    <div className="relative">
      {canScrollLeft && (
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full glass text-white/60 hover:text-white hover:bg-white/10 transition-all hidden md:block"
        >
          <HiChevronLeft className="text-xl" />
        </button>
      )}
      {canScrollRight && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full glass text-white/60 hover:text-white hover:bg-white/10 transition-all hidden md:block"
        >
          <HiChevronRight className="text-xl" />
        </button>
      )}

      <div className="text-center mb-6">
        <span className="text-[10px] text-fifa-gold/60 font-medium">
          ⭐ Teams highlighted in gold represent the projected champion path based on FIFA rankings
        </span>
      </div>

      <div
        ref={scrollRef}
        className="overflow-x-auto hide-scrollbar pb-4"
      >
        <div className="flex gap-6 md:gap-8 items-stretch min-w-max px-4">
          {bracketRounds.map((round, idx) => (
            <motion.div
              key={round.key}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative"
            >
              <BracketRound
                name={round.name}
                matches={round.matches}
                winnerPath={winnerPath}
                onMatchClick={handleMatchClick}
              />
              {idx < bracketRounds.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-4 h-[2px] bg-gradient-to-r from-white/10 to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
