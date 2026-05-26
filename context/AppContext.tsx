/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from 'react'

interface AppContextType {
  favorites: string[]
  toggleFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
  searchQuery: string
  setSearchQuery: (q: string) => void
  isSearchOpen: boolean
  setSearchOpen: (open: boolean) => void
}

const AppContext = createContext<AppContextType | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('fifa-favorites') || '[]')
    } catch {
      return []
    }
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchOpen, setSearchOpen] = useState(false)

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const next = prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
      localStorage.setItem('fifa-favorites', JSON.stringify(next))
      return next
    })
  }

  const isFavorite = (id: string) => favorites.includes(id)

  return (
    <AppContext.Provider value={{ favorites, toggleFavorite, isFavorite, searchQuery, setSearchQuery, isSearchOpen, setSearchOpen }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
