import { useEffect, useState } from 'react'
import { useRaffle } from '../context/RaffleContext'
import RaffleCard from '../components/RaffleCard/RaffleCard'
import Loading from '../components/Loading/Loading'
import Error from '../components/Error/Error'
import { Search, Filter } from 'lucide-react'

const Home = () => {
  const { raffles, loading, error, loadRaffles } = useRaffle()
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')
  const [debouncedSearch, setDebouncedSearch] = useState('')

  // Debounce para búsqueda
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm)
    }, 300)

    return () => clearTimeout(timer)
  }, [searchTerm])

  // Cargar rifas
  useEffect(() => {
    loadRaffles({
      search: debouncedSearch,
      status: filter !== 'all' ? filter : undefined,
    })
  }, [debouncedSearch, filter, loadRaffles])

  const filteredRaffles = raffles

  if (loading && raffles.length === 0) {
    return <Loading message="Cargando rifas..." />
  }

  if (error && raffles.length === 0) {
    return <Error message={error} onRetry={() => loadRaffles()} />
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Participa en Rifas Seguras
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Descubre y participa en rifas emocionantes. Plataforma segura y confiable.
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 space-y-4 md:space-y-0 md:flex md:items-center md:justify-between md:space-x-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar rifas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10"
          />
        </div>

        {/* Status Filter */}
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-gray-400" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="input w-auto min-w-[150px]"
          >
            <option value="all">Todas</option>
            <option value="active">Activas</option>
            <option value="ended">Finalizadas</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      {!loading && (
        <div className="mb-6">
          <p className="text-gray-600">
            {filteredRaffles.length === 0
              ? 'No se encontraron rifas'
              : `${filteredRaffles.length} rifa${filteredRaffles.length !== 1 ? 's' : ''} encontrada${filteredRaffles.length !== 1 ? 's' : ''}`
            }
          </p>
        </div>
      )}

      {/* Raffles Grid */}
      {filteredRaffles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRaffles.map((raffle) => (
            <RaffleCard key={raffle.id} raffle={raffle} />
          ))}
        </div>
      ) : (
        !loading && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No hay rifas disponibles en este momento
            </p>
          </div>
        )
      )}

      {loading && raffles.length > 0 && (
        <div className="text-center py-4">
          <Loading message="Cargando más rifas..." />
        </div>
      )}
    </div>
  )
}

export default Home

