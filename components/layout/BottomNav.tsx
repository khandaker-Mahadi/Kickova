import { Link, useLocation } from 'react-router-dom'
import { HiHome, HiCalendar, HiViewGrid, HiChartBar, HiUserGroup } from 'react-icons/hi'
import { cn } from '@/utils/cn'

const links = [
  { path: '/', label: 'Home', icon: HiHome },
  { path: '/matches', label: 'Matches', icon: HiCalendar },
  { path: '/standings', label: 'Table', icon: HiChartBar },
  { path: '/teams', label: 'Teams', icon: HiUserGroup },
  { path: '/bracket', label: 'Bracket', icon: HiViewGrid },
]

export function BottomNav() {
  const { pathname } = useLocation()

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden">
      <div className="bg-fifa-dark/90 backdrop-blur-xl border-t border-white/[0.06]">
        <div className="flex items-center justify-around h-16 px-2">
          {links.map(link => {
            const isActive = pathname === link.path || (link.path !== '/' && pathname.startsWith(link.path))
            const Icon = link.icon
            return (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-colors min-w-0',
                  isActive ? 'text-fifa-blue' : 'text-white/40 hover:text-white/70'
                )}
              >
                <Icon className="text-xl" />
                <span className="text-[10px] font-medium">{link.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
