import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { RIDE_STATUS } from '../constants/rideStatus'
import { drivers } from '../data/drivers'
import { vehicles } from '../data/vehicles'
import { getRoute } from '../services/routing'
import { getRideHistory, saveRide } from '../services/storage'
import { findNearestDriver, interpolatePosition } from '../utils/distance'
import { calculateFare } from '../utils/fare'

export function useRide(pickup) {
  const [destination, setDestination] = useState(null)
  const [route, setRoute] = useState(null)
  const [routeError, setRouteError] = useState('')
  const [isRouting, setIsRouting] = useState(false)
  const [selectedVehicleId, setSelectedVehicleId] = useState('')
  const [rideStatus, setRideStatus] = useState(RIDE_STATUS.IDLE)
  const [assignedDriver, setAssignedDriver] = useState(null)
  const [driverPosition, setDriverPosition] = useState(null)
  const [rideProgress, setRideProgress] = useState(0)
  const [rating, setRating] = useState(0)
  const [history, setHistory] = useState(() => getRideHistory())
  const rideSavedRef = useRef(false)

  const selectedVehicle = useMemo(
    () => vehicles.find((vehicle) => vehicle.id === selectedVehicleId) || null,
    [selectedVehicleId],
  )

  const fare = useMemo(
    () => calculateFare(selectedVehicle, route?.distanceMeters),
    [route?.distanceMeters, selectedVehicle],
  )

  const selectDestination = useCallback(
    async (location) => {
      if (!pickup || !location) return

      setDestination(location)
      setRoute(null)
      setRouteError('')
      setIsRouting(true)
      setRideStatus(RIDE_STATUS.DESTINATION_SELECTED)

      try {
        const nextRoute = await getRoute(pickup, location)
        setRoute(nextRoute)
        setRideStatus(RIDE_STATUS.ROUTE_CALCULATED)
      } catch {
        setRouteError('Unable to calculate route. Please try again.')
      } finally {
        setIsRouting(false)
      }
    },
    [pickup],
  )

  const selectVehicle = useCallback((vehicleId) => {
    setSelectedVehicleId(vehicleId)
    setRideStatus(RIDE_STATUS.VEHICLE_SELECTED)
  }, [])

  const bookRide = useCallback(() => {
    if (!pickup || !destination || !route || !selectedVehicle) return
    setRideStatus(RIDE_STATUS.SEARCHING_DRIVER)
  }, [destination, pickup, route, selectedVehicle])

  const startRide = useCallback(() => {
    if (!route?.coordinates.length) return
    setRideStatus(RIDE_STATUS.RIDE_STARTED)
    setRideProgress(0)
    setDriverPosition({
      latitude: route.coordinates[0][0],
      longitude: route.coordinates[0][1],
    })
  }, [route])

  const submitRating = useCallback(
    (value) => {
      setRating(value)
      setHistory((currentHistory) => {
        if (!currentHistory.length) return currentHistory

        const [latest, ...rest] = currentHistory
        const nextHistory = [{ ...latest, rating: value }, ...rest]
        localStorage.setItem('aasan_ride_history', JSON.stringify(nextHistory))
        return nextHistory
      })
      setRideStatus(RIDE_STATUS.RATING)
    },
    [],
  )

  const resetDemo = useCallback(
    ({ keepHistory = true } = {}) => {
      setDestination(null)
      setRoute(null)
      setRouteError('')
      setIsRouting(false)
      setSelectedVehicleId('')
      setRideStatus(pickup ? RIDE_STATUS.LOCATION_SELECTED : RIDE_STATUS.IDLE)
      setAssignedDriver(null)
      setDriverPosition(null)
      setRideProgress(0)
      setRating(0)
      rideSavedRef.current = false

      if (!keepHistory) {
        localStorage.removeItem('aasan_ride_history')
        setHistory([])
      }
    },
    [pickup],
  )

  useEffect(() => {
    if (!pickup || rideStatus !== RIDE_STATUS.SEARCHING_DRIVER) return undefined

    const timerId = window.setTimeout(() => {
      const nearestDriver = findNearestDriver(pickup, drivers)
      setAssignedDriver(nearestDriver)
      setDriverPosition({
        latitude: nearestDriver.latitude,
        longitude: nearestDriver.longitude,
      })
      setRideStatus(RIDE_STATUS.DRIVER_ASSIGNED)
    }, 2600)

    return () => window.clearTimeout(timerId)
  }, [pickup, rideStatus])

  useEffect(() => {
    if (!assignedDriver || rideStatus !== RIDE_STATUS.DRIVER_ASSIGNED) {
      return undefined
    }

    const timerId = window.setTimeout(
      () => setRideStatus(RIDE_STATUS.DRIVER_ARRIVING),
      700,
    )

    return () => window.clearTimeout(timerId)
  }, [assignedDriver, rideStatus])

  useEffect(() => {
    if (!assignedDriver || !pickup || rideStatus !== RIDE_STATUS.DRIVER_ARRIVING) {
      return undefined
    }

    let step = 0
    const totalSteps = 42
    const start = {
      latitude: assignedDriver.latitude,
      longitude: assignedDriver.longitude,
    }

    const intervalId = window.setInterval(() => {
      step += 1
      const progress = Math.min(step / totalSteps, 1)
      setDriverPosition(interpolatePosition(start, pickup, progress))

      if (progress >= 1) {
        window.clearInterval(intervalId)
        setRideStatus(RIDE_STATUS.DRIVER_ARRIVED)
      }
    }, 160)

    return () => window.clearInterval(intervalId)
  }, [assignedDriver, pickup, rideStatus])

  useEffect(() => {
    if (rideStatus !== RIDE_STATUS.RIDE_STARTED) return undefined

    const timerId = window.setTimeout(
      () => setRideStatus(RIDE_STATUS.RIDE_IN_PROGRESS),
      350,
    )

    return () => window.clearTimeout(timerId)
  }, [rideStatus])

  useEffect(() => {
    if (rideStatus !== RIDE_STATUS.RIDE_IN_PROGRESS || !route?.coordinates.length) {
      return undefined
    }

    let index = 0
    const maxIndex = route.coordinates.length - 1
    const skip = Math.max(1, Math.floor(route.coordinates.length / 90))

    const intervalId = window.setInterval(() => {
      index = Math.min(index + skip, maxIndex)
      const [latitude, longitude] = route.coordinates[index]
      setDriverPosition({ latitude, longitude })
      setRideProgress(index / maxIndex)

      if (index >= maxIndex) {
        window.clearInterval(intervalId)
        setRideProgress(1)
        setRideStatus(RIDE_STATUS.RIDE_COMPLETED)
      }
    }, 170)

    return () => window.clearInterval(intervalId)
  }, [rideStatus, route])

  useEffect(() => {
    if (
      rideStatus !== RIDE_STATUS.RIDE_COMPLETED ||
      rideSavedRef.current ||
      !pickup ||
      !destination ||
      !assignedDriver ||
      !selectedVehicle ||
      !route
    ) {
      return
    }

    rideSavedRef.current = true
    setHistory(
      saveRide({
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        pickup,
        destination,
        driver: assignedDriver,
        vehicle: selectedVehicle,
        distance: route.distanceMeters,
        duration: route.durationSeconds,
        fare,
        rating: 0,
      }),
    )
  }, [
    assignedDriver,
    destination,
    fare,
    pickup,
    rideStatus,
    route,
    selectedVehicle,
  ])

  const remainingDistance = route
    ? Math.max(0, route.distanceMeters * (1 - rideProgress))
    : 0
  const remainingDuration = route
    ? Math.max(0, route.durationSeconds * (1 - rideProgress))
    : 0

  const effectiveRideStatus =
    pickup && rideStatus === RIDE_STATUS.IDLE
      ? RIDE_STATUS.LOCATION_SELECTED
      : rideStatus

  return {
    destination,
    route,
    routeError,
    isRouting,
    vehicles,
    selectedVehicle,
    selectedVehicleId,
    rideStatus: effectiveRideStatus,
    assignedDriver,
    driverPosition,
    rideProgress,
    remainingDistance,
    remainingDuration,
    fare,
    rating,
    history,
    selectDestination,
    selectVehicle,
    bookRide,
    startRide,
    submitRating,
    resetDemo,
  }
}
