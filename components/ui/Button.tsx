import { cn } from '@/utils/cn'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  disabled?: boolean
  as?: 'button' | 'a'
  href?: string
}

export function Button({ children, onClick, variant = 'primary', size = 'md', className, disabled, as = 'button', href }: ButtonProps) {
  const base = 'relative inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 overflow-hidden'
  const variants = {
    primary: 'bg-gradient-to-r from-fifa-blue to-fifa-green text-black hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] active:scale-[0.97]',
    ghost: 'glass glass-hover text-white',
    outline: 'border border-white/20 text-white hover:border-fifa-blue/50 hover:text-fifa-blue',
  }
  const sizes = {
    sm: 'px-4 py-2 text-sm gap-1.5',
    md: 'px-6 py-3 text-base gap-2',
    lg: 'px-8 py-4 text-lg gap-2.5',
  }

  const content = (
    <>
      {children}
      <span className="absolute inset-0 rounded-xl bg-white/0 hover:bg-white/5 transition-all duration-300" />
    </>
  )

  if (as === 'a') {
    return (
      <motion.a
        href={href}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(base, variants[variant], sizes[size], className)}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={cn(base, variants[variant], sizes[size], disabled && 'opacity-50 cursor-not-allowed', className)}
    >
      {content}
    </motion.button>
  )
}
