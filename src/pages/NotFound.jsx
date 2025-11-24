import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'

const NotFound = () => {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <h1 className="text-9xl font-bold text-primary-600 mb-4">404</h1>
      <h2 className="text-3xl font-bold text-gray-900 mb-4">
        Página no encontrada
      </h2>
      <p className="text-gray-600 mb-8">
        Lo sentimos, la página que buscas no existe o ha sido movida.
      </p>
      <div className="flex items-center justify-center space-x-4">
        <Link to="/" className="btn-primary flex items-center space-x-2">
          <Home className="h-5 w-5" />
          <span>Ir al Inicio</span>
        </Link>
        <button
          onClick={() => window.history.back()}
          className="btn-secondary flex items-center space-x-2"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Volver</span>
        </button>
      </div>
    </div>
  )
}

export default NotFound

