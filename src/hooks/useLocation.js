import { useCallback, useEffect, useState } from 'react'
import { demoLocation } from '../data/demoLocation'
import { getCurrentLocation } from '../services/location'

export function useLocation() {
  const [pickup, setPickup] = useState(demoLocation)
  const [locationError, setLocationError] = useState('')
  const [locationMessage, setLocationMessage] = useState('Demo location active (Bengaluru)')
  const [isLocating, setIsLocating] = useState(false)

  const locateUser = useCallback(async () => {
    setIsLocating(true)
    setLocationError('')
    setLocationMessage('Getting your current location...')

    try {
      const currentLocation = await getCurrentLocation()
      setPickup(currentLocation)
      setLocationMessage('Current GPS location selected.')
      return currentLocation
    } catch (error) {
      setLocationError(error.message || 'Unable to access your location.')
      setLocationMessage('Using demo location (Bengaluru).')
      setPickup(demoLocation)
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

  // Automatically request real GPS location on first mount
  useEffect(() => {
    let isMounted = true

    const initLocation = async () => {
      setIsLocating(true)
      setLocationMessage('Detecting your location...')

      try {
        const currentLocation = await getCurrentLocation()
        if (isMounted) {
          setPickup(currentLocation)
          setLocationMessage('Current GPS location active.')
          setLocationError('')
        }
      } catch (error) {
        if (isMounted) {
          // Keep demo location active as fallback so map markers and features are immediately visible
          setPickup(demoLocation)
          setLocationError(error.message || 'Unable to access your location.')
          setLocationMessage('Demo location active (Bengaluru).')
        }
      } finally {
        if (isMounted) {
          setIsLocating(false)
        }
      }
    }

    initLocation()

    return () => {
      isMounted = false
    }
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

