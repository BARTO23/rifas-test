import { useEffect, useState } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { useRaffle } from '../context/RaffleContext'
import Loading from '../components/Loading/Loading'
import Error from '../components/Error/Error'
import { 
  Calendar, 
  Ticket, 
  Users, 
  Clock, 
  ArrowLeft,
  CheckCircle,
  AlertCircle
} from 'lucide-react'
import { 
  formatCurrency, 
  formatDate, 
  getTimeRemaining, 
  getRaffleStatus,
  getProgressPercentage 
} from '../utils/format'
import { validateTicketCount } from '../utils/validation'

const RaffleDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { getRaffleById, participateInRaffle, loading, error, user } = useRaffle()
  const [raffle, setRaffle] = useState(null)
  const [ticketCount, setTicketCount] = useState(1)
  const [participating, setParticipating] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    loadRaffle()
  }, [id])

  const loadRaffle = async () => {
    try {
      const data = await getRaffleById(id)
      setRaffle(data)
    } catch (err) {
      console.error(err)
    }
  }

  const handleParticipate = async () => {
    if (!raffle) return

    const validation = validateTicketCount(
      ticketCount,
      raffle.totalTickets - raffle.ticketsSold,
      10
    )

    if (!validation.valid) {
      alert(validation.error)
      return
    }

    setParticipating(true)
    try {
      await participateInRaffle(id, ticketCount)
      setSuccess(true)
      await loadRaffle()
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      alert(err.message)
    } finally {
      setParticipating(false)
    }
  }

  if (loading && !raffle) {
    return <Loading message="Cargando rifa..." />
  }

  if (error && !raffle) {
    return <Error message={error} onRetry={loadRaffle} />
  }

  if (!raffle) {
    return <Error message="Rifa no encontrada" />
  }

  const status = getRaffleStatus(raffle)
  const timeRemaining = getTimeRemaining(raffle.endDate)
  const progress = getProgressPercentage(raffle.ticketsSold, raffle.totalTickets)
  const availableTickets = raffle.totalTickets - raffle.ticketsSold
  const totalPrice = ticketCount * raffle.ticketPrice

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
      >
        <ArrowLeft className="h-5 w-5" />
        <span>Volver</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Image */}
          {raffle.image && (
            <div className="rounded-xl overflow-hidden bg-gray-200 mb-6 h-96">
              <img
                src={raffle.image}
                alt={raffle.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
            </div>
          )}

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {raffle.title}
          </h1>

          {/* Description */}
          <div className="prose max-w-none mb-8">
            <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-line">
              {raffle.description}
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Ticket className="h-5 w-5 text-primary-600" />
                <span className="text-sm text-gray-600">Precio</span>
              </div>
              <p className="text-xl font-bold text-gray-900">
                {formatCurrency(raffle.ticketPrice)}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Users className="h-5 w-5 text-primary-600" />
                <span className="text-sm text-gray-600">Vendidos</span>
              </div>
              <p className="text-xl font-bold text-gray-900">
                {raffle.ticketsSold} / {raffle.totalTickets}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Calendar className="h-5 w-5 text-primary-600" />
                <span className="text-sm text-gray-600">Finaliza</span>
              </div>
              <p className="text-sm font-semibold text-gray-900">
                {formatDate(raffle.endDate)}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="h-5 w-5 text-primary-600" />
                <span className="text-sm text-gray-600">Estado</span>
              </div>
              <p className="text-sm font-semibold text-gray-900 capitalize">
                {status === 'active' ? 'Activa' : status === 'ended' ? 'Finalizada' : 'Completada'}
              </p>
            </div>
          </div>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Progreso de venta</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-primary-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Winner Info */}
          {raffle.winner && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <span className="font-semibold text-blue-900">Ganador Seleccionado</span>
              </div>
              <p className="text-blue-800">
                Boleto ganador: #{raffle.winnerTicket}
              </p>
            </div>
          )}
        </div>

        {/* Sidebar - Participation */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Participar en la Rifa
            </h2>

            {status !== 'active' ? (
              <div className="bg-gray-100 rounded-lg p-4 text-center">
                <AlertCircle className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">
                  {status === 'ended' 
                    ? 'Esta rifa ha finalizado'
                    : 'Esta rifa ya ha sido sorteada'
                  }
                </p>
              </div>
            ) : (
              <>
                {!user && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                    <p className="text-yellow-800 text-sm text-center">
                      Debes iniciar sesión para participar en rifas
                    </p>
                  </div>
                )}
                {/* Available Tickets */}
                <div className="mb-6">
                  <p className="text-sm text-gray-600 mb-2">
                    Boletos disponibles: <span className="font-semibold text-gray-900">{availableTickets}</span>
                  </p>
                </div>

                {/* Ticket Count Selector */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cantidad de boletos
                  </label>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                      disabled={ticketCount <= 1}
                      className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="1"
                      max={Math.min(10, availableTickets)}
                      value={ticketCount}
                      onChange={(e) => {
                        const value = parseInt(e.target.value) || 1
                        setTicketCount(Math.max(1, Math.min(10, Math.min(value, availableTickets))))
                      }}
                      className="flex-1 input text-center"
                    />
                    <button
                      onClick={() => setTicketCount(Math.min(10, Math.min(ticketCount + 1, availableTickets)))}
                      disabled={ticketCount >= Math.min(10, availableTickets)}
                      className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Total Price */}
                <div className="bg-primary-50 rounded-lg p-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">Total:</span>
                    <span className="text-2xl font-bold text-primary-600">
                      {formatCurrency(totalPrice)}
                    </span>
                  </div>
                </div>

                {/* Participate Button */}
                <button
                  onClick={handleParticipate}
                  disabled={participating || availableTickets === 0}
                  className="btn-primary w-full py-3 text-lg"
                >
                  {participating ? 'Procesando...' : 'Participar Ahora'}
                </button>

                {success && (
                  <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="text-green-800 text-sm text-center">
                      ¡Participación exitosa!
                    </p>
                  </div>
                )}

                {/* Time Remaining */}
                {!timeRemaining.expired && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="flex items-center justify-center space-x-2 text-orange-600">
                      <Clock className="h-5 w-5" />
                      <span className="font-semibold">
                        {timeRemaining.days}d {timeRemaining.hours}h {timeRemaining.minutes}m
                      </span>
                    </div>
                    <p className="text-center text-sm text-gray-600 mt-1">
                      Tiempo restante
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default RaffleDetail

