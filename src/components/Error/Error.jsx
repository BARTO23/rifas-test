import { AlertCircle } from 'lucide-react'

const Error = ({ message = 'Ha ocurrido un error', onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
      <p className="text-gray-700 mb-4">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-primary">
          Intentar de nuevo
        </button>
      )}
    </div>
  )
}

export default Error

