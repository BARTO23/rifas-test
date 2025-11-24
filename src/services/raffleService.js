// Servicio para manejar las operaciones de rifas
// En producción, esto se conectaría a una API real

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

// Simulación de delay de red
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

// Validación de datos
const validateRaffle = (raffle) => {
  if (!raffle.title || raffle.title.trim().length < 3) {
    throw new Error('El título debe tener al menos 3 caracteres')
  }
  if (!raffle.description || raffle.description.trim().length < 10) {
    throw new Error('La descripción debe tener al menos 10 caracteres')
  }
  if (!raffle.totalTickets || raffle.totalTickets < 1) {
    throw new Error('Debe haber al menos 1 boleto disponible')
  }
  if (!raffle.ticketPrice || raffle.ticketPrice <= 0) {
    throw new Error('El precio del boleto debe ser mayor a 0')
  }
  if (!raffle.endDate || new Date(raffle.endDate) <= new Date()) {
    throw new Error('La fecha de finalización debe ser futura')
  }
}

// Almacenamiento local (simulación de base de datos)
const getStorage = () => {
  const stored = localStorage.getItem('rifas_data')
  return stored ? JSON.parse(stored) : { raffles: [], participants: [] }
}

const saveStorage = (data) => {
  localStorage.setItem('rifas_data', JSON.stringify(data))
}

export const raffleService = {
  // Obtener todas las rifas con filtros
  async getRaffles(filters = {}) {
    await delay(300) // Simular latencia de red
    
    const data = getStorage()
    let raffles = [...data.raffles]

    // Aplicar filtros
    if (filters.status) {
      const now = new Date()
      raffles = raffles.filter(r => {
        if (filters.status === 'active') {
          return new Date(r.endDate) > now && r.ticketsSold < r.totalTickets
        }
        if (filters.status === 'ended') {
          return new Date(r.endDate) <= now || r.ticketsSold >= r.totalTickets
        }
        return true
      })
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      raffles = raffles.filter(r => 
        r.title.toLowerCase().includes(searchLower) ||
        r.description.toLowerCase().includes(searchLower)
      )
    }

    // Ordenar por fecha de creación (más recientes primero)
    raffles.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

    return raffles
  },

  // Obtener una rifa por ID
  async getRaffleById(id) {
    await delay(200)
    
    const data = getStorage()
    const raffle = data.raffles.find(r => r.id === id)
    
    if (!raffle) {
      throw new Error('Rifa no encontrada')
    }

    // Obtener participantes de esta rifa
    const participants = data.participants.filter(p => p.raffleId === id)
    
    return {
      ...raffle,
      participants: participants.length,
      participantDetails: participants,
    }
  },

  // Crear una nueva rifa
  async createRaffle(raffleData) {
    await delay(400)
    
    validateRaffle(raffleData)

    const data = getStorage()
    
    const newRaffle = {
      id: `rifa_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`,
      ...raffleData,
      ticketsSold: 0,
      createdAt: new Date().toISOString(),
      status: 'active',
    }

    data.raffles.push(newRaffle)
    saveStorage(data)

    return newRaffle
  },

  // Participar en una rifa
  async participateInRaffle(raffleId, ticketCount) {
    await delay(500)
    
    if (!ticketCount || ticketCount < 1) {
      throw new Error('Debes comprar al menos 1 boleto')
    }

    const data = getStorage()
    const raffle = data.raffles.find(r => r.id === raffleId)

    if (!raffle) {
      throw new Error('Rifa no encontrada')
    }

    if (new Date(raffle.endDate) <= new Date()) {
      throw new Error('Esta rifa ya ha finalizado')
    }

    if (raffle.ticketsSold + ticketCount > raffle.totalTickets) {
      throw new Error('No hay suficientes boletos disponibles')
    }

    // Obtener usuario actual (en producción vendría del auth)
    const userId = localStorage.getItem('user_id')
    if (!userId) {
      throw new Error('Debes iniciar sesión para participar en rifas')
    }

    // Crear participaciones
    const newParticipants = []
    for (let i = 0; i < ticketCount; i++) {
      newParticipants.push({
        id: `ticket_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 11)}`,
        raffleId,
        userId,
        ticketNumber: raffle.ticketsSold + i + 1,
        purchasedAt: new Date().toISOString(),
      })
    }

    data.participants.push(...newParticipants)
    raffle.ticketsSold += ticketCount
    saveStorage(data)

    return {
      success: true,
      tickets: newParticipants,
      participants: data.participants.filter(p => p.raffleId === raffleId).length,
    }
  },

  // Obtener rifas del usuario
  async getUserRaffles(userId) {
    await delay(300)
    
    const data = getStorage()
    const userParticipations = data.participants.filter(p => p.userId === userId)
    const raffleIds = [...new Set(userParticipations.map(p => p.raffleId))]
    
    return data.raffles.filter(r => raffleIds.includes(r.id))
  },

  // Realizar sorteo (solo para administradores)
  async drawWinner(raffleId) {
    await delay(400)
    
    const data = getStorage()
    const raffle = data.raffles.find(r => r.id === raffleId)

    if (!raffle) {
      throw new Error('Rifa no encontrada')
    }

    const participants = data.participants.filter(p => p.raffleId === raffleId)
    
    if (participants.length === 0) {
      throw new Error('No hay participantes en esta rifa')
    }

    // Seleccionar ganador aleatorio
    const winner = participants[Math.floor(Math.random() * participants.length)]
    
    raffle.winner = winner.userId
    raffle.winnerTicket = winner.ticketNumber
    raffle.drawnAt = new Date().toISOString()
    raffle.status = 'completed'

    saveStorage(data)

    return {
      winner: winner.userId,
      ticketNumber: winner.ticketNumber,
      drawnAt: raffle.drawnAt,
    }
  },
}

