import { useCallback, useState } from 'react'
import { demoLocation } from '../data/demoLocation'
import { getCurrentLocation } from '../services/location'

export function useLocation() {
  const [pickup, setPickup] = useState(null)
  const [locationError, setLocationError] = useState('')
  const [locationMessage, setLocationMessage] = useState('')
  const [isLocating, setIsLocating] = useState(false)

  const locateUser = useCallback(async () => {
    setIsLocating(true)
    setLocationError('')
    setLocationMessage('Getting your current location...')

    try {
      const currentLocation = await getCurrentLocation()
      setPickup(currentLocation)
      setLocationMessage('Current location selected.')
      return currentLocation
    } catch (error) {
      setLocationError(error.message || 'Unable to access your location.')
      setLocationMessage('')
      return null
    } finally {
      setIsLocating(false)
    }
  }, [])

  const useDemoLocation = useCallback(() => {
    setLocationError('')
    setLocationMessage('Demo location selected.')
    setPickup(demoLocation)
    return demoLocation
  }, [])

  return {
    pickup,
    setPickup,
    locationError,
    locationMessage,
    setLocationError,
    isLocating,
    locateUser,
    useDemoLocation,
  }
}
