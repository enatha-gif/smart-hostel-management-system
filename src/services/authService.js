const USERS_KEY = 'hostel_users'

function readUsers() {
  const data = localStorage.getItem(USERS_KEY)
  if (data) return JSON.parse(data)

  const defaults = [
    { id: 'user_1', name: 'Admin User', email: 'admin@hostel.com', password: 'admin123', role: 'admin' },
    { id: 'user_2', name: 'John Student', email: 'student@hostel.com', password: 'student123', role: 'student' }
  ]
  localStorage.setItem(USERS_KEY, JSON.stringify(defaults))
  return defaults
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export const loginUser = async (email, password) => {
  const users = readUsers()
  const user = users.find((item) => item.email === email && item.password === password)
  return user || null
}

export const registerUser = async (userData) => {
  const users = readUsers()
  const exists = users.some((user) => user.email === userData.email)
  if (exists) return { error: 'Email already exists' }

  const newUser = {
    id: `user_${Date.now()}`,
    name: userData.name,
    email: userData.email,
    password: userData.password,
    role: userData.role || 'student'
  }
  users.push(newUser)
  saveUsers(users)
  return newUser
}

export const getUserById = async (id) => {
  const users = readUsers()
  return users.find((user) => user.id === id) || null
}
