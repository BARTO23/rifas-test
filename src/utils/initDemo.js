// Utilidad para inicializar datos de demostración
import { authService } from '../services/authService'

// Crear usuario demo si no existe
export const initDemoUser = async () => {
  try {
    // Intentar iniciar sesión con el usuario demo
    const demoEmail = 'demo@rifas.com'
    const demoPassword = 'demo123'
    
    try {
      await authService.login(demoEmail, demoPassword)
      return true
    } catch {
      // Si no existe, crear el usuario demo
      try {
        await authService.register('Usuario Demo', demoEmail, demoPassword)
        return true
      } catch (err) {
        console.error('Error creando usuario demo:', err)
        return false
      }
    }
  } catch (err) {
    console.error('Error inicializando demo:', err)
    return false
  }
}

