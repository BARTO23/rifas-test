// Servicio de autenticación
// En producción, esto se conectaría a una API real

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

// Almacenamiento de usuarios (simulación de base de datos)
const getUsersStorage = () => {
  const stored = localStorage.getItem('rifas_users')
  return stored ? JSON.parse(stored) : []
}

const saveUsersStorage = (users) => {
  localStorage.setItem('rifas_users', JSON.stringify(users))
}

// Obtener usuario actual desde localStorage
export const getCurrentUser = () => {
  const userStr = localStorage.getItem('current_user')
  if (!userStr) return null
  try {
    return JSON.parse(userStr)
  } catch {
    return null
  }
}

// Guardar usuario actual
const saveCurrentUser = (user) => {
  if (user) {
    localStorage.setItem('current_user', JSON.stringify(user))
    localStorage.setItem('user_id', user.id)
  } else {
    localStorage.removeItem('current_user')
    localStorage.removeItem('user_id')
  }
}

export const authService = {
  // Iniciar sesión
  async login(email, password) {
    await delay(500) // Simular latencia de red

    if (!email || !password) {
      throw new Error('Email y contraseña son requeridos')
    }

    const users = getUsersStorage()
    const user = users.find(u => u.email === email.toLowerCase().trim())

    if (!user) {
      throw new Error('Email o contraseña incorrectos')
    }

    // En producción, aquí se verificaría el hash de la contraseña
    if (user.password !== password) {
      throw new Error('Email o contraseña incorrectos')
    }

    // Guardar usuario actual
    const userData = {
      id: user.id,
      name: user.name,
      email: user.email,
    }
    saveCurrentUser(userData)

    return userData
  },

  // Registrar nuevo usuario
  async register(name, email, password) {
    await delay(600)

    if (!name || name.trim().length < 2) {
      throw new Error('El nombre debe tener al menos 2 caracteres')
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('Email inválido')
    }

    if (!password || password.length < 6) {
      throw new Error('La contraseña debe tener al menos 6 caracteres')
    }

    const users = getUsersStorage()
    
    // Verificar si el email ya existe
    if (users.some(u => u.email === email.toLowerCase().trim())) {
      throw new Error('Este email ya está registrado')
    }

    // Crear nuevo usuario
    const newUser = {
      id: `user_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`,
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: password, // En producción, esto sería un hash
      createdAt: new Date().toISOString(),
    }

    users.push(newUser)
    saveUsersStorage(users)

    // Iniciar sesión automáticamente
    const userData = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    }
    saveCurrentUser(userData)

    return userData
  },

  // Cerrar sesión
  logout() {
    saveCurrentUser(null)
  },

  // Verificar si hay una sesión activa
  isAuthenticated() {
    return getCurrentUser() !== null
  },
}

