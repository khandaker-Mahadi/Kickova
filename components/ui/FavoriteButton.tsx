import { HiHeart, HiOutlineHeart } from 'react-icons/hi'
import { useApp } from '@/context/AppContext'
import { cn } from '@/utils/cn'

interface FavoriteButtonProps {
  id: string
  className?: string
}

export function FavoriteButton({ id, className }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useApp()
  const fav = isFavorite(id)

  return (
    <button
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleFavorite(id)
      }}
      className={cn(
        'p-1.5 rounded-lg transition-all duration-200',
        fav ? 'text-fifa-red' : 'text-white/20 hover:text-white/50',
        className
      )}
    >
      {fav ? <HiHeart className="text-sm" /> : <HiOutlineHeart className="text-sm" />}
    </button>
  )
}
