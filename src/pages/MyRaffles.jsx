import { useEffect, useState } from 'react'
import { useRaffle } from '../context/RaffleContext'
import RaffleCard from '../components/RaffleCard/RaffleCard'
import Loading from '../components/Loading/Loading'
import Error from '../components/Error/Error'
import { Ticket } from 'lucide-react'

const MyRaffles = () => {
  const { getUserRaffles, loading, user } = useRaffle()
  const [myRaffles, setMyRaffles] = useState([])
  const [loadingRaffles, setLoadingRaffles] = useState(false)

  useEffect(() => {
    loadMyRaffles()
  }, [])

  const loadMyRaffles = async () => {
    setLoadingRaffles(true)
    try {
      const raffles = await getUserRaffles()
      setMyRaffles(raffles)
    } catch (err) {
      console.error(err)
    } finally {
      setLoadingRaffles(false)
    }
  }

  if (loadingRaffles) {
    return <Loading message="Cargando tus rifas..." />
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Mis Rifas</h1>
        <p className="text-gray-600">
          Rifas en las que has participado
        </p>
      </div>

      {myRaffles.length === 0 ? (
        <div className="text-center py-12">
          <Ticket className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg mb-2">
            No has participado en ninguna rifa aún
          </p>
          <p className="text-gray-400 text-sm">
            Explora las rifas disponibles y participa para verlas aquí
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myRaffles.map((raffle) => (
            <RaffleCard key={raffle.id} raffle={raffle} />
          ))}
        </div>
      )}
    </div>
  )
}

export default MyRaffles

