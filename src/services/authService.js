import { ref } from 'vue'
import { mockUsers } from '../mocks/users'

export const isAuthenticated = ref(false)
export const currentUser = ref(null)

export function login(email, password) {
  const user = mockUsers.find(
    (item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password
  )
  if (!user) throw new Error('E-mail ou senha incorretos.')
  currentUser.value = user
  isAuthenticated.value = true
  return user
}

export function registerAccount(account) {
  const existing = mockUsers.find(
    (item) => item.email.toLowerCase() === account.email.toLowerCase()
  )
  if (existing) throw new Error('Este e-mail ja esta cadastrado.')

  const user = {
    name: account.name,
    birthDate: account.birthDate,
    email: account.email,
    password: account.password
  }
  mockUsers.push(user)
  currentUser.value = user
  isAuthenticated.value = true
  return user
}

export function logout() {
  currentUser.value = null
  isAuthenticated.value = false
}
