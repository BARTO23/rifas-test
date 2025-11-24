import { Link } from 'react-router-dom'
import { Calendar, Ticket, Users, Clock } from 'lucide-react'
import { formatCurrency, formatDateShort, getTimeRemaining, getRaffleStatus, getProgressPercentage } from '../../utils/format'

const RaffleCard = ({ raffle }) => {
  const status = getRaffleStatus(raffle)
  const timeRemaining = getTimeRemaining(raffle.endDate)
  const progress = getProgressPercentage(raffle.ticketsSold, raffle.totalTickets)
  const availableTickets = raffle.totalTickets - raffle.ticketsSold

  const statusColors = {
    active: 'bg-green-100 text-green-800',
    ended: 'bg-gray-100 text-gray-800',
    completed: 'bg-blue-100 text-blue-800',
  }

  const statusLabels = {
    active: 'Activa',
    ended: 'Finalizada',
    completed: 'Completada',
  }

  return (
    <Link to={`/rifa/${raffle.id}`} className="card p-6 block hover:scale-[1.02] transition-transform">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-gray-900 line-clamp-2 flex-1">
          {raffle.title}
        </h3>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ml-2 ${statusColors[status]}`}>
          {statusLabels[status]}
        </span>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {raffle.description}
      </p>

      {/* Image */}
      {raffle.image && (
        <div className="mb-4 rounded-lg overflow-hidden bg-gray-200 h-48">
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

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center space-x-2 text-sm">
          <Ticket className="h-4 w-4 text-primary-600" />
          <span className="text-gray-700">
            <span className="font-semibold">{formatCurrency(raffle.ticketPrice)}</span> por boleto
          </span>
        </div>
        <div className="flex items-center space-x-2 text-sm">
          <Users className="h-4 w-4 text-primary-600" />
          <span className="text-gray-700">
            <span className="font-semibold">{raffle.ticketsSold}</span> / {raffle.totalTickets}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-600 mb-1">
          <span>Progreso</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-sm text-gray-600 pt-4 border-t border-gray-200">
        <div className="flex items-center space-x-1">
          <Calendar className="h-4 w-4" />
          <span>{formatDateShort(raffle.endDate)}</span>
        </div>
        {status === 'active' && !timeRemaining.expired && (
          <div className="flex items-center space-x-1 text-orange-600">
            <Clock className="h-4 w-4" />
            <span>
              {timeRemaining.days}d {timeRemaining.hours}h
            </span>
          </div>
        )}
      </div>
    </Link>
  )
}

export default RaffleCard

