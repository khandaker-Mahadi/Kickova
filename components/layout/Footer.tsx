import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-fifa-blue to-fifa-green flex items-center justify-center">
                <span className="text-black font-heading font-bold text-[8px]">26</span>
              </div>
              <span className="font-heading font-bold text-white text-sm">FIFA<span className="text-fifa-blue">26</span></span>
            </div>
            <p className="text-white/40 text-xs leading-relaxed">
              The official FIFA World Cup 2026 tournament hub. Live scores, schedules, and interactive bracket.
            </p>
          </div>
          <div>
            <h4 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-3">Tournament</h4>
            <div className="flex flex-col gap-2">
              <Link to="/matches" className="text-white/40 hover:text-white text-xs transition-colors">Matches</Link>
              <Link to="/standings" className="text-white/40 hover:text-white text-xs transition-colors">Standings</Link>
              <Link to="/bracket" className="text-white/40 hover:text-white text-xs transition-colors">Bracket</Link>
            </div>
          </div>
          <div>
            <h4 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-3">Teams</h4>
            <div className="flex flex-col gap-2">
              <Link to="/teams" className="text-white/40 hover:text-white text-xs transition-colors">All Teams</Link>
              <Link to="/stadiums" className="text-white/40 hover:text-white text-xs transition-colors">Stadiums</Link>
            </div>
          </div>
          <div>
            <h4 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-3">More</h4>
            <div className="flex flex-col gap-2">
              <span className="text-white/40 text-xs">United States</span>
              <span className="text-white/40 text-xs">Canada · Mexico</span>
            </div>
          </div>
        </div>
        <div className="border-t border-white/[0.06] pt-6 text-center">
          <p className="text-white/30 text-xs">
            &copy; 2026 FIFA World Cup 26. This is a fan project. Not affiliated with FIFA.
          </p>
        </div>
      </div>
    </footer>
  )
}
