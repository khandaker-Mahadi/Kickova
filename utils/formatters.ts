import { format, parseISO } from 'date-fns'

export function formatMatchDate(dateStr: string): string {
  return format(parseISO(dateStr), 'EEE, MMM d')
}

export function formatMatchTime(dateStr: string): string {
  return format(parseISO(dateStr), 'h:mm a')
}

export function formatMatchDateTime(dateStr: string): string {
  return format(parseISO(dateStr), 'MMM d, yyyy · h:mm a')
}

export function getCountdown(targetDate: string) {
  const now = new Date()
  const target = parseISO(targetDate)
  const diff = target.getTime() - now.getTime()

  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    expired: false,
  }
}

export function getMatchStatusLabel(status: string): string {
  switch (status) {
    case 'scheduled': return 'Upcoming'
    case 'live': return 'Live'
    case 'finished': return 'Final'
    case 'postponed': return 'Postponed'
    default: return status
  }
}
