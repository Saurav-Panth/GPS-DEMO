const OSRM_URL = import.meta.env.VITE_OSRM_URL || 'https://router.project-osrm.org'

function createFallbackRoute(pickup, destination) {
  const coordinates = []
  const steps = 28

  for (let index = 0; index <= steps; index += 1) {
    const progress = index / steps
    const bend = Math.sin(progress * Math.PI) * 0.018
    coordinates.push([
      pickup.latitude + (destination.latitude - pickup.latitude) * progress + bend,
      pickup.longitude + (destination.longitude - pickup.longitude) * progress - bend / 2,
    ])
  }

  const distanceMeters =
    Math.hypot(
      (destination.latitude - pickup.latitude) * 111000,
      (destination.longitude - pickup.longitude) * 111000,
    ) * 1.25

  return {
    coordinates,
    distanceMeters,
    durationSeconds: (distanceMeters / 1000 / 22) * 3600,
    isFallback: true,
  }
}

export async function getRoute(pickup, destination) {
  const coordinates = `${pickup.longitude},${pickup.latitude};${destination.longitude},${destination.latitude}`
  const url = new URL(`/route/v1/driving/${coordinates}`, OSRM_URL)
  url.searchParams.set('overview', 'full')
  url.searchParams.set('geometries', 'geojson')
  url.searchParams.set('alternatives', 'false')
  url.searchParams.set('steps', 'false')

  try {
    const response = await fetch(url)

    if (!response.ok) {
      throw new Error('Route request failed.')
    }

    const data = await response.json()
    const route = data.routes?.[0]

    if (!route) {
      throw new Error('No route found.')
    }

    return {
      coordinates: route.geometry.coordinates.map(([longitude, latitude]) => [
        latitude,
        longitude,
      ]),
      distanceMeters: route.distance,
      durationSeconds: route.duration,
      isFallback: false,
    }
  } catch {
    return createFallbackRoute(pickup, destination)
  }
}
