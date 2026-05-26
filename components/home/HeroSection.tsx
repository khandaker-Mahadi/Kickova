import { motion } from 'framer-motion'
import { useCountdown } from '@/hooks/useCountdown'
import { Link } from 'react-router-dom'
import { FloatingParticles } from './FloatingParticles'

export function HeroSection() {
  const { days, hours, minutes, seconds } = useCountdown('2026-06-11T00:00:00Z')

  const timeUnits = [
    { value: days, label: 'Days' },
    { value: hours, label: 'Hours' },
    { value: minutes, label: 'Min' },
    { value: seconds, label: 'Sec' },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 bg-grid opacity-30" />
      <FloatingParticles />

      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-fifa-blue/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-fifa-green/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 text-center px-4 pt-20 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] mb-8">
            <span className="w-2 h-2 rounded-full bg-fifa-green animate-pulse" />
            <span className="text-xs text-white/60 font-medium tracking-wider uppercase">Tournament Countdown</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-black text-white leading-none mb-4">
            FIFA
            <span className="text-gradient"> World Cup</span>
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl font-heading font-bold text-white/80 mb-2">
            2026
          </p>
          <p className="text-sm md:text-base text-white/40 max-w-md mx-auto mb-10">
            United States · Canada · Mexico
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center justify-center gap-3 md:gap-6 mb-10"
        >
          {timeUnits.map((unit, i) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="glass rounded-2xl px-4 py-3 md:px-6 md:py-4 min-w-[70px] md:min-w-[90px]">
                <span className="text-3xl md:text-4xl font-heading font-black text-fifa-blue">
                  {String(unit.value).padStart(2, '0')}
                </span>
              </div>
              <span className="text-xs text-white/40 mt-2 font-medium uppercase tracking-wider">{unit.label}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex items-center justify-center gap-4"
        >
          <Link
            to="/matches"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-fifa-blue to-fifa-green text-black font-bold text-lg hover:shadow-[0_0_40px_rgba(0,212,255,0.3)] transition-all duration-300 active:scale-[0.97]"
          >
            Explore Matches
          </Link>
          <Link
            to="/bracket"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold text-lg hover:bg-white/5 transition-all duration-300"
          >
            View Bracket
          </Link>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-fifa-dark to-transparent" />
    </section>
  )
}
