import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { AppProvider } from '@/context/AppContext'
import { Navbar } from '@/components/layout/Navbar'
import { BottomNav } from '@/components/layout/BottomNav'
import { Footer } from '@/components/layout/Footer'
import { SearchOverlay } from '@/components/ui/SearchOverlay'
import { lazy, Suspense } from 'react'

const Home = lazy(() => import('@/pages/Home'))
const MatchSchedule = lazy(() => import('@/pages/MatchSchedule'))
const MatchDetails = lazy(() => import('@/pages/MatchDetails'))
const Standings = lazy(() => import('@/pages/Standings'))
const BracketPage = lazy(() => import('@/pages/Bracket'))
const Teams = lazy(() => import('@/pages/Teams'))
const TeamDetails = lazy(() => import('@/pages/TeamDetails'))
const PlayerDetails = lazy(() => import('@/pages/PlayerDetails'))
const StadiumsPage = lazy(() => import('@/pages/Stadiums'))
const SearchResults = lazy(() => import('@/pages/SearchResults'))
const NotFound = lazy(() => import('@/pages/NotFound'))

function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-fifa-blue/30 border-t-fifa-blue animate-spin" />
        <span className="text-sm text-white/30">Loading...</span>
      </div>
    </div>
  )
}

function AppContent() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-fifa-dark text-white">
      <Navbar />
      <SearchOverlay />
      <main className="pb-16 md:pb-0">
        <AnimatePresence mode="wait">
          <Suspense fallback={<Loading />}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/matches" element={<MatchSchedule />} />
              <Route path="/match/:id" element={<MatchDetails />} />
              <Route path="/standings" element={<Standings />} />
              <Route path="/bracket" element={<BracketPage />} />
              <Route path="/teams" element={<Teams />} />
              <Route path="/teams/:id" element={<TeamDetails />} />
              <Route path="/players/:id" element={<PlayerDetails />} />
              <Route path="/stadiums" element={<StadiumsPage />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </AnimatePresence>
      </main>
      <Footer />
      <BottomNav />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </BrowserRouter>
  )
}
