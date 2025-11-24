import { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react'
import { raffleService } from '../services/raffleService'
import { authService, getCurrentUser } from '../services/authService'

const RaffleContext = createContext(null)

export const useRaffle = () => {
  const context = useContext(RaffleContext)
  if (!context) {
    throw new Error('useRaffle must be used within RaffleProvider')
  }
  return context
}

export const RaffleProvider = ({ children }) => {
  const [raffles, setRaffles] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [user, setUser] = useState(null)

  // Cargar usuario al iniciar
  useEffect(() => {
    const currentUser = getCurrentUser()
    if (currentUser) {
      setUser(currentUser)
    }
  }, [])

  // Cargar rifas
  const loadRaffles = useCallback(async (filters = {}) => {
    setLoading(true)
    setError(null)
    try {
      const data = await raffleService.getRaffles(filters)
      setRaffles(data)
      return data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  // Obtener una rifa por ID
  const getRaffleById = useCallback(async (id) => {
    setLoading(true)
    setError(null)
    try {
      const raffle = await raffleService.getRaffleById(id)
      return raffle
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  // Crear rifa
  const createRaffle = useCallback(async (raffleData) => {
    setLoading(true)
    setError(null)
    try {
      const newRaffle = await raffleService.createRaffle(raffleData)
      setRaffles(prev => [newRaffle, ...prev])
      return newRaffle
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  // Participar en rifa
  const participateInRaffle = useCallback(async (raffleId, tickets) => {
    setLoading(true)
    setError(null)
    try {
      const result = await raffleService.participateInRaffle(raffleId, tickets)
      // Actualizar la rifa en el estado
      setRaffles(prev => prev.map(r => 
        r.id === raffleId 
          ? { ...r, ticketsSold: r.ticketsSold + tickets, participants: result.participants }
          : r
      ))
      return result
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  // Obtener rifas del usuario
  const getUserRaffles = useCallback(async () => {
    if (!user) return []
    setLoading(true)
    setError(null)
    try {
      const data = await raffleService.getUserRaffles(user.id)
      return data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [user])

  // Iniciar sesión
  const login = useCallback(async (email, password) => {
    setLoading(true)
    setError(null)
    try {
      const userData = await authService.login(email, password)
      setUser(userData)
      return userData
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  // Registrar usuario
  const register = useCallback(async (name, email, password) => {
    setLoading(true)
    setError(null)
    try {
      const userData = await authService.register(name, email, password)
      setUser(userData)
      return userData
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  // Cerrar sesión
  const logout = useCallback(() => {
    authService.logout()
    setUser(null)
  }, [])

  const value = useMemo(() => ({
    raffles,
    loading,
    error,
    user,
    setUser,
    loadRaffles,
    getRaffleById,
    createRaffle,
    participateInRaffle,
    getUserRaffles,
    login,
    register,
    logout,
  }), [raffles, loading, error, user, loadRaffles, getRaffleById, createRaffle, participateInRaffle, getUserRaffles, login, register, logout])

  return (
    <RaffleContext.Provider value={value}>
      {children}
    </RaffleContext.Provider>
  )
}

