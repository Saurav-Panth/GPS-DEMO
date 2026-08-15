const HISTORY_KEY = 'aasan_ride_history'

export function getRideHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []
  } catch {
    return []
  }
}

export function saveRide(ride) {
  const history = getRideHistory()
  const nextHistory = [ride, ...history].slice(0, 8)
  localStorage.setItem(HISTORY_KEY, JSON.stringify(nextHistory))
  return nextHistory
}

export function clearRideHistory() {
  localStorage.removeItem(HISTORY_KEY)
  return []
}
