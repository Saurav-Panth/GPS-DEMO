const USER_KEY = 'aasan_user'

export function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY))
  } catch {
    return null
  }
}

export function saveUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user))
  return user
}

export function clearUser() {
  localStorage.removeItem(USER_KEY)
}
