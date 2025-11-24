import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRaffle } from '../context/RaffleContext'
import { formatCurrency } from '../utils/format'
import { Plus, X } from 'lucide-react'

const CreateRaffle = () => {
  const navigate = useNavigate()
  const { createRaffle, loading } = useRaffle()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    totalTickets: '',
    ticketPrice: '',
    endDate: '',
    image: '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.title || formData.title.trim().length < 3) {
      newErrors.title = 'El título debe tener al menos 3 caracteres'
    }

    if (!formData.description || formData.description.trim().length < 10) {
      newErrors.description = 'La descripción debe tener al menos 10 caracteres'
    }

    if (!formData.totalTickets || parseInt(formData.totalTickets) < 1) {
      newErrors.totalTickets = 'Debe haber al menos 1 boleto'
    }

    if (!formData.ticketPrice || parseFloat(formData.ticketPrice) <= 0) {
      newErrors.ticketPrice = 'El precio debe ser mayor a 0'
    }

    if (!formData.endDate) {
      newErrors.endDate = 'Debes seleccionar una fecha de finalización'
    } else if (new Date(formData.endDate) <= new Date()) {
      newErrors.endDate = 'La fecha debe ser futura'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validate()) {
      return
    }

    setSubmitting(true)
    try {
      const raffleData = {
        ...formData,
        totalTickets: parseInt(formData.totalTickets),
        ticketPrice: parseFloat(formData.ticketPrice),
      }

      const newRaffle = await createRaffle(raffleData)
      navigate(`/rifa/${newRaffle.id}`)
    } catch (err) {
      alert(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const totalRevenue = formData.totalTickets && formData.ticketPrice
    ? formatCurrency(parseInt(formData.totalTickets) * parseFloat(formData.ticketPrice))
    : formatCurrency(0)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Crear Nueva Rifa</h1>

      <form onSubmit={handleSubmit} className="card p-8">
        {/* Title */}
        <div className="mb-6">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
            Título de la Rifa *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={`input ${errors.title ? 'border-red-500' : ''}`}
            placeholder="Ej: iPhone 15 Pro Max"
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-600">{errors.title}</p>
          )}
        </div>

        {/* Description */}
        <div className="mb-6">
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Descripción *
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={6}
            className={`input ${errors.description ? 'border-red-500' : ''}`}
            placeholder="Describe tu rifa en detalle..."
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600">{errors.description}</p>
          )}
        </div>

        {/* Image URL */}
        <div className="mb-6">
          <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-2">
            URL de la Imagen (opcional)
          </label>
          <input
            type="url"
            id="image"
            name="image"
            value={formData.image}
            onChange={handleChange}
            className="input"
            placeholder="https://ejemplo.com/imagen.jpg"
          />
          {formData.image && (
            <div className="mt-4 rounded-lg overflow-hidden bg-gray-200 h-48 max-w-md">
              <img
                src={formData.image}
                alt="Preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
            </div>
          )}
        </div>

        {/* Tickets and Price */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label htmlFor="totalTickets" className="block text-sm font-medium text-gray-700 mb-2">
              Total de Boletos *
            </label>
            <input
              type="number"
              id="totalTickets"
              name="totalTickets"
              value={formData.totalTickets}
              onChange={handleChange}
              min="1"
              className={`input ${errors.totalTickets ? 'border-red-500' : ''}`}
              placeholder="100"
            />
            {errors.totalTickets && (
              <p className="mt-1 text-sm text-red-600">{errors.totalTickets}</p>
            )}
          </div>

          <div>
            <label htmlFor="ticketPrice" className="block text-sm font-medium text-gray-700 mb-2">
              Precio por Boleto *
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                $
              </span>
              <input
                type="number"
                id="ticketPrice"
                name="ticketPrice"
                value={formData.ticketPrice}
                onChange={handleChange}
                min="0.01"
                step="0.01"
                className={`input pl-8 ${errors.ticketPrice ? 'border-red-500' : ''}`}
                placeholder="50.00"
              />
            </div>
            {errors.ticketPrice && (
              <p className="mt-1 text-sm text-red-600">{errors.ticketPrice}</p>
            )}
          </div>
        </div>

        {/* Revenue Preview */}
        {formData.totalTickets && formData.ticketPrice && (
          <div className="mb-6 bg-primary-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Ingresos potenciales:</p>
            <p className="text-2xl font-bold text-primary-600">{totalRevenue}</p>
          </div>
        )}

        {/* End Date */}
        <div className="mb-8">
          <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-2">
            Fecha de Finalización *
          </label>
          <input
            type="datetime-local"
            id="endDate"
            name="endDate"
            value={formData.endDate}
            onChange={handleChange}
            min={new Date().toISOString().slice(0, 16)}
            className={`input ${errors.endDate ? 'border-red-500' : ''}`}
          />
          {errors.endDate && (
            <p className="mt-1 text-sm text-red-600">{errors.endDate}</p>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex items-center justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn-secondary"
            disabled={submitting}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn-primary"
            disabled={submitting || loading}
          >
            {submitting ? 'Creando...' : 'Crear Rifa'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateRaffle

