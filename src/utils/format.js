export function formatDistance(meters = 0) {
  if (meters < 1000) return `${Math.round(meters)} m`
  return `${(meters / 1000).toFixed(meters > 10000 ? 0 : 1)} km`
}

export function formatDuration(seconds = 0) {
  const minutes = Math.max(1, Math.round(seconds / 60))
  if (minutes < 60) return `${minutes} min`

  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest ? `${hours} hr ${rest} min` : `${hours} hr`
}

export function formatFare(amount = 0) {
  return `Rs ${Math.round(amount)}`
}
