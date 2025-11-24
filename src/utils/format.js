// Utilidades para formatear datos

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
  }).format(amount)
}

export const formatDate = (dateString) => {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export const formatDateShort = (dateString) => {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('es-MX', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date)
}

export const getTimeRemaining = (endDate) => {
  const now = new Date()
  const end = new Date(endDate)
  const diff = end - now

  if (diff <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0 }
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

  return { expired: false, days, hours, minutes }
}

export const getRaffleStatus = (raffle) => {
  const now = new Date()
  const endDate = new Date(raffle.endDate)
  
  if (raffle.status === 'completed' || raffle.winner) {
    return 'completed'
  }
  
  if (endDate <= now || raffle.ticketsSold >= raffle.totalTickets) {
    return 'ended'
  }
  
  return 'active'
}

export const getProgressPercentage = (ticketsSold, totalTickets) => {
  return Math.min(100, Math.round((ticketsSold / totalTickets) * 100))
}

