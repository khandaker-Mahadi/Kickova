import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiSearch, HiX } from 'react-icons/hi'
import { useNavigate } from 'react-router-dom'
import { useApp } from '@/context/AppContext'

export function SearchOverlay() {
  const { isSearchOpen, setSearchOpen, searchQuery, setSearchQuery } = useApp()
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isSearchOpen])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
    }
  }

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] bg-black/80 backdrop-blur-xl"
          onClick={() => setSearchOpen(false)}
        >
          <motion.div
            initial={{ y: -50, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -50, opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25 }}
            className="w-full max-w-2xl mx-4"
            onClick={e => e.stopPropagation()}
          >
            <form onSubmit={handleSubmit}>
              <div className="relative">
                <HiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-2xl text-fifa-blue" />
                <input
                  ref={inputRef}
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search teams, matches, players..."
                  className="w-full h-16 pl-14 pr-14 text-lg bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/30 outline-none focus:border-fifa-blue/50 focus:bg-white/15 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors"
                >
                  <HiX className="text-2xl" />
                </button>
              </div>
            </form>
            <div className="mt-6 text-white/30 text-sm text-center">
              Search for teams, matches, players, or stadiums
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
