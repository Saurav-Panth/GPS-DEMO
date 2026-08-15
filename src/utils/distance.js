const EARTH_RADIUS_KM = 6371

const toRadians = (degrees) => (degrees * Math.PI) / 180

export function getDistanceKm(from, to) {
  if (!from || !to) return 0

  const dLat = toRadians(to.latitude - from.latitude)
  const dLng = toRadians(to.longitude - from.longitude)
  const lat1 = toRadians(from.latitude)
  const lat2 = toRadians(to.latitude)

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) *
      Math.cos(lat2) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2)

  return EARTH_RADIUS_KM * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export function findNearestDriver(pickup, availableDrivers) {
  return availableDrivers
    .filter((driver) => driver.status === 'AVAILABLE')
    .map((driver) => ({
      ...driver,
      distanceKm: getDistanceKm(pickup, driver),
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm)[0]
}

export function interpolatePosition(from, to, progress) {
  return {
    latitude: from.latitude + (to.latitude - from.latitude) * progress,
    longitude: from.longitude + (to.longitude - from.longitude) * progress,
  }
}
