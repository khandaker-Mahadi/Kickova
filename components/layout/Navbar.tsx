import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiSearch, HiMenu, HiX } from 'react-icons/hi'
import { useState } from 'react'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { useApp } from '@/context/AppContext'
import { cn } from '@/utils/cn'

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/matches', label: 'Matches' },
  { path: '/standings', label: 'Standings' },
  { path: '/teams', label: 'Teams' },
  { path: '/bracket', label: 'Bracket' },
  { path: '/stadiums', label: 'Stadiums' },
]

export function Navbar() {
  const { pathname } = useLocation()
  const progress = useScrollProgress()
  const { setSearchOpen } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40">
        <div className="absolute inset-0 bg-fifa-dark/80 backdrop-blur-xl border-b border-white/[0.06]" />
        <div className="relative max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-fifa-blue to-fifa-green flex items-center justify-center">
              <span className="text-black font-heading font-bold text-xs">26</span>
            </div>
            <span className="font-heading font-bold text-white hidden sm:block text-sm tracking-wider">
              FIFA<span className="text-fifa-blue">26</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => {
              const isActive = pathname === link.path || (link.path !== '/' && pathname.startsWith(link.path))
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    'relative px-3 py-2 text-xs font-medium rounded-lg transition-colors',
                    isActive ? 'text-fifa-blue' : 'text-white/60 hover:text-white'
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-fifa-blue rounded-full"
                    />
                  )}
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-white/50 hover:text-white transition-colors rounded-lg hover:bg-white/5"
            >
              <HiSearch className="text-xl" />
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-white/50 hover:text-white transition-colors rounded-lg hover:bg-white/5"
            >
              {mobileOpen ? <HiX className="text-xl" /> : <HiMenu className="text-xl" />}
            </button>
          </div>
        </div>

        <div className="relative h-0.5 bg-white/[0.04]">
          <motion.div
            className="h-full bg-gradient-to-r from-fifa-blue to-fifa-green"
            style={{ width: `${progress}%` }}
          />
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 left-0 right-0 z-30 lg:hidden"
          >
            <div className="bg-fifa-dark/95 backdrop-blur-xl border-b border-white/[0.06] p-4 max-h-[70vh] overflow-y-auto">
              {navLinks.map(link => {
                const isActive = pathname === link.path || (link.path !== '/' && pathname.startsWith(link.path))
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'block px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                      isActive ? 'text-fifa-blue bg-fifa-blue/10' : 'text-white/60 hover:text-white hover:bg-white/5'
                    )}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
