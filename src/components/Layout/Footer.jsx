import { Ticket } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Ticket className="h-6 w-6 text-primary-400" />
              <span className="text-xl font-bold text-white">Rifas</span>
            </div>
            <p className="text-sm text-gray-400 max-w-md">
              Plataforma segura y confiable para crear y participar en rifas online.
              Diseñada para soportar miles de usuarios simultáneos.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Enlaces</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-primary-400 transition-colors">
                  Términos y Condiciones
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-400 transition-colors">
                  Política de Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-400 transition-colors">
                  Ayuda
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contacto</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:soporte@rifas.com" className="hover:text-primary-400 transition-colors">
                  soporte@rifas.com
                </a>
              </li>
              <li className="text-gray-400">
                Soporte 24/7
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Rifas. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

