import { demoDestinations } from '../data/demoDestinations'

const NOMINATIM_URL =
  import.meta.env.VITE_NOMINATIM_URL || 'https://nominatim.openstreetmap.org'

function localSearch(query) {
  const normalizedQuery = query.trim().toLowerCase()
  return demoDestinations.filter((location) =>
    location.displayName.toLowerCase().includes(normalizedQuery),
  )
}

export async function searchLocation(query) {
  const trimmedQuery = query.trim()
  if (trimmedQuery.length < 3) return []

  const url = new URL('/search', NOMINATIM_URL)
  url.searchParams.set('format', 'jsonv2')
  url.searchParams.set('limit', '6')
  url.searchParams.set('q', `${trimmedQuery}, Bengaluru, India`)
  url.searchParams.set('addressdetails', '1')
  url.searchParams.set('countrycodes', 'in')

  try {
    const response = await fetch(url, {
      headers: {
        Accept: 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error('Location search failed.')
    }

    const results = await response.json()
    const normalized = results.map((result) => ({
      name: result.name || result.display_name.split(',')[0],
      displayName: result.display_name,
      latitude: Number(result.lat),
      longitude: Number(result.lon),
    }))

    return normalized.length ? normalized : localSearch(trimmedQuery)
  } catch {
    return localSearch(trimmedQuery)
  }
}
