import { useEffect, useState } from 'react'
import { searchLocation } from '../../services/geocoding'

function LocationSearch({ disabled, onSelect }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [isSearching, setIsSearching] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (disabled || query.trim().length < 3) {
      return undefined
    }

    const timerId = window.setTimeout(async () => {
      setIsSearching(true)
      setError('')

      try {
        const locations = await searchLocation(query)
        setResults(locations)
        if (!locations.length) setError('No matching places found.')
      } catch {
        setError('Unable to search locations right now.')
      } finally {
        setIsSearching(false)
      }
    }, 450)

    return () => window.clearTimeout(timerId)
  }, [disabled, query])

  const handleSelect = (location) => {
    setQuery(location.name)
    setResults([])
    setError('')
    onSelect(location)
  }

  const handleChange = (event) => {
    setQuery(event.target.value)
    setError('')
    if (event.target.value.trim().length < 3) {
      setResults([])
    }
  }

  const shouldShowSuggestions =
    !disabled && query.trim().length >= 3 && (isSearching || error || results.length > 0)

  return (
    <div className="search-field">
      <label htmlFor="destination-search">Destination</label>
      <input
        id="destination-search"
        type="search"
        value={query}
        disabled={disabled}
        placeholder={disabled ? 'Choose pickup first' : 'Where do you want to go?'}
        onChange={handleChange}
      />

      {shouldShowSuggestions && (
        <div className="suggestions" role="listbox" aria-label="Destination suggestions">
          {isSearching && <p className="inline-message">Searching locations...</p>}
          {!isSearching && error && <p className="inline-message">{error}</p>}
          {!isSearching &&
            results.map((location) => (
              <button
                key={`${location.name}-${location.latitude}-${location.longitude}`}
                type="button"
                onClick={() => handleSelect(location)}
              >
                <strong>{location.name}</strong>
                <span>{location.displayName}</span>
              </button>
            ))}
        </div>
      )}
    </div>
  )
}

export default LocationSearch
