// Utilidades de validación

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export const validatePhone = (phone) => {
  const re = /^[0-9]{10}$/
  return re.test(phone.replace(/\D/g, ''))
}

export const validateTicketCount = (count, available, maxPerUser = 10) => {
  if (!count || count < 1) {
    return { valid: false, error: 'Debes comprar al menos 1 boleto' }
  }
  
  if (count > maxPerUser) {
    return { valid: false, error: `No puedes comprar más de ${maxPerUser} boletos a la vez` }
  }
  
  if (count > available) {
    return { valid: false, error: 'No hay suficientes boletos disponibles' }
  }
  
  return { valid: true }
}

export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input
  return input.trim().replace(/[<>]/g, '')
}

