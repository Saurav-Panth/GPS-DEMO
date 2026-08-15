import { useState, useRef, useEffect, useCallback } from 'react'
import { RIDE_STATUS } from '../../constants/rideStatus'
import DriverCard from '../DriverCard/DriverCard'
import LocationSearch from '../LocationSearch/LocationSearch'
import RatingSelector from '../RatingSelector/RatingSelector'
import RideHistory from '../RideHistory/RideHistory'
import RideStatus from '../RideStatus/RideStatus'
import RideSummary from '../RideSummary/RideSummary'
import VehicleSelector from '../VehicleSelector/VehicleSelector'

const STATES = {
  CLOSED: 'closed',
  PARTIAL: 'partial',
  OPEN: 'open',
}

function BottomSheet({
  pickup,
  locationError,
  locationMessage,
  isLocating,
  onUseDemoLocation,
  onLocateUser,
  ride,
}) {
  const [sheetState, setSheetState] = useState(STATES.PARTIAL)
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState(0)

  const dragStartY = useRef(0)
  const dragStartTime = useRef(0)
  const isPointerDown = useRef(false)
  const pointerIdRef = useRef(null)
  const sheetRef = useRef(null)

  const canBook =
    pickup && ride.destination && ride.route && ride.selectedVehicle && !ride.isRouting
  const canEditBooking = [
    RIDE_STATUS.IDLE,
    RIDE_STATUS.LOCATION_SELECTED,
    RIDE_STATUS.DESTINATION_SELECTED,
    RIDE_STATUS.ROUTE_CALCULATED,
    RIDE_STATUS.VEHICLE_SELECTED,
  ].includes(ride.rideStatus)
  const canShowBookButton = canEditBooking || ride.rideStatus === RIDE_STATUS.SEARCHING_DRIVER
  const isCompleted =
    ride.rideStatus === RIDE_STATUS.RIDE_COMPLETED ||
    ride.rideStatus === RIDE_STATUS.RATING

  const openSheet = useCallback(() => {
    setSheetState(STATES.OPEN)
    setDragOffset(0)
  }, [])

  const closeSheet = useCallback(() => {
    setSheetState(STATES.CLOSED)
    setDragOffset(0)
  }, [])

  const setPartialSheet = useCallback(() => {
    setSheetState(STATES.PARTIAL)
    setDragOffset(0)
  }, [])

  const toggleSheet = useCallback(() => {
    setSheetState((prev) => (prev === STATES.CLOSED ? STATES.OPEN : STATES.CLOSED))
    setDragOffset(0)
  }, [])

  // Invalidate Leaflet map size on transition
  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'))
    }, 300)
    return () => clearTimeout(timer)
  }, [sheetState])

  // Drag handlers using Pointer Events (compatible with Mouse + Touch + Stylus)
  const handlePointerDown = (e) => {
    // Only allow primary mouse button or touch
    if (e.button !== undefined && e.button !== 0) return

    // If clicking a button directly inside the header, let it handle its own click
    if (e.target.closest('button')) {
      return
    }

    isPointerDown.current = true
    pointerIdRef.current = e.pointerId
    dragStartY.current = e.clientY
    dragStartTime.current = Date.now()

    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // ignore in environments where capture fails
    }

    setIsDragging(true)
    setDragOffset(0)
  }

  const handlePointerMove = (e) => {
    if (!isPointerDown.current) return

    const deltaY = e.clientY - dragStartY.current

    // Apply drag constraints depending on current state
    if (sheetState === STATES.CLOSED) {
      // In closed state, user can only drag upward (negative deltaY)
      // Allow minor resistance downward
      const clampedDelta = deltaY < 0 ? deltaY : deltaY * 0.2
      setDragOffset(clampedDelta)
    } else if (sheetState === STATES.OPEN) {
      // In open state, user can drag downward (positive deltaY)
      // Allow minor resistance upward
      const clampedDelta = deltaY > 0 ? deltaY : deltaY * 0.2
      setDragOffset(clampedDelta)
    } else {
      // In partial state, user can drag either upward or downward
      setDragOffset(deltaY)
    }
  }

  const handlePointerUp = (e) => {
    if (!isPointerDown.current) return
    isPointerDown.current = false

    if (pointerIdRef.current !== null) {
      try {
        e.currentTarget.releasePointerCapture(pointerIdRef.current)
      } catch {
        // ignore
      }
      pointerIdRef.current = null
    }

    const deltaY = e.clientY - dragStartY.current
    const duration = Date.now() - dragStartTime.current
    const velocity = deltaY / (duration || 1) // px per ms

    setIsDragging(false)
    setDragOffset(0)

    // Tap / Click detection: minimal drag movement
    if (Math.abs(deltaY) < 8) {
      toggleSheet()
      return
    }

    // Snapping based on velocity and drag distance
    if (sheetState === STATES.CLOSED) {
      if (velocity < -0.35 || deltaY < -160) {
        openSheet()
      } else if (velocity < -0.15 || deltaY < -45) {
        setPartialSheet()
      } else {
        closeSheet()
      }
    } else if (sheetState === STATES.OPEN) {
      if (velocity > 0.35 || deltaY > 160) {
        closeSheet()
      } else if (velocity > 0.15 || deltaY > 45) {
        setPartialSheet()
      } else {
        openSheet()
      }
    } else if (sheetState === STATES.PARTIAL) {
      if (velocity < -0.2 || deltaY < -60) {
        openSheet()
      } else if (velocity > 0.2 || deltaY > 60) {
        closeSheet()
      } else {
        setPartialSheet()
      }
    }
  }

  const handlePointerCancel = (e) => {
    if (!isPointerDown.current) return
    isPointerDown.current = false

    if (pointerIdRef.current !== null) {
      try {
        e.currentTarget.releasePointerCapture(pointerIdRef.current)
      } catch {
        // ignore
      }
      pointerIdRef.current = null
    }

    setIsDragging(false)
    setDragOffset(0)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggleSheet()
    } else if (e.key === 'Escape' && sheetState !== STATES.CLOSED) {
      e.preventDefault()
      closeSheet()
    }
  }

  const getDynamicTitle = () => {
    if (isCompleted) return 'Ride completed'
    if (ride.rideStatus === RIDE_STATUS.RIDE_IN_PROGRESS) return 'On your way'
    return 'Book your ride'
  }

  // Dynamic inline transform for active drag smoothness
  const dragTransformStyle = isDragging && dragOffset !== 0
    ? { transform: `translate3d(0, ${dragOffset}px, 0)`, transition: 'none' }
    : undefined

  return (
    <aside
      ref={sheetRef}
      className={`booking-panel bottom-sheet state-${sheetState} ${isDragging ? 'is-dragging' : ''}`}
      style={dragTransformStyle}
      aria-label="Booking panel"
    >
      {/* Draggable header region */}
      <div
        className="sheet-drag-zone"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        role="button"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label={sheetState === STATES.CLOSED ? 'Open ride booking panel' : 'Close ride booking panel'}
        aria-expanded={sheetState !== STATES.CLOSED}
      >
        <div className="sheet-handle" aria-hidden="true">
          <span className="sheet-handle-bar" />
        </div>

        <div className="booking-panel-header">
          <div className="booking-panel-title-wrap">
            <p className="eyebrow">aasan rides</p>
            <h1>{getDynamicTitle()}</h1>
          </div>

          <div className="header-meta-actions">
            <span className="step-pill">{ride.rideStatus.replaceAll('_', ' ')}</span>
            <button
              type="button"
              className="sheet-toggle-btn"
              onClick={(e) => {
                e.stopPropagation()
                toggleSheet()
              }}
              aria-label={sheetState === STATES.CLOSED ? 'Expand booking panel' : 'Collapse booking panel'}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`chevron-icon ${sheetState !== STATES.CLOSED ? 'rotated' : ''}`}
              >
                <polyline points="18 15 12 9 6 15" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Sheet Content Body - Isolated from dragging so normal form interactions work seamlessly */}
      <div className="sheet-body-content" aria-hidden={sheetState === STATES.CLOSED}>
        {locationError && (
          <div className="error-card">
            <strong>Unable to access your location.</strong>
            <span>{locationError}</span>
          </div>
        )}

        {locationMessage && !locationError && (
          <div className="start-card">
            <strong>{locationMessage}</strong>
            <span>
              {pickup
                ? 'The map is centered on your selected pickup.'
                : 'Please approve the browser permission prompt.'}
            </span>
          </div>
        )}

        {!pickup && !locationError && !locationMessage && (
          <div className="start-card">
            <strong>Start here</strong>
            <span>
              Allow location access or use the Bengaluru demo location to begin booking.
            </span>
          </div>
        )}

        <div className="location-stack">
          <article className="location-row">
            <span className="route-dot pickup" aria-hidden="true" />
            <div>
              <p>Pickup</p>
              <strong>{pickup?.name || 'Choose current or demo location'}</strong>
            </div>
          </article>
        </div>

        <div className="quick-actions">
          <button type="button" disabled={!canEditBooking} onClick={onUseDemoLocation}>
            Use demo location
          </button>
          <button type="button" disabled={!canEditBooking} onClick={onLocateUser}>
            {isLocating ? 'Locating...' : 'Locate me'}
          </button>
        </div>

        <LocationSearch
          disabled={!pickup || !canEditBooking || isCompleted}
          onSelect={ride.selectDestination}
        />

        {ride.destination && (
          <article className="location-row destination-row">
            <span className="route-dot destination" aria-hidden="true" />
            <div>
              <p>Destination</p>
              <strong>{ride.destination.name}</strong>
              <small>{ride.destination.displayName}</small>
            </div>
          </article>
        )}

        {ride.routeError && <p className="error-text">{ride.routeError}</p>}

        <RideSummary
          route={ride.route}
          fare={ride.fare}
          vehicle={ride.selectedVehicle}
          isRouting={ride.isRouting}
        />

        {canEditBooking && (
          <VehicleSelector
            vehicles={ride.vehicles}
            selectedVehicleId={ride.selectedVehicleId}
            distanceMeters={ride.route?.distanceMeters}
            onSelect={ride.selectVehicle}
          />
        )}

        <RideStatus
          status={ride.rideStatus}
          destination={ride.destination}
          remainingDistance={ride.remainingDistance}
          remainingDuration={ride.remainingDuration}
        />

        {[
          RIDE_STATUS.DRIVER_ASSIGNED,
          RIDE_STATUS.DRIVER_ARRIVING,
          RIDE_STATUS.DRIVER_ARRIVED,
        ].includes(ride.rideStatus) && (
          <DriverCard
            driver={ride.assignedDriver}
            status={ride.rideStatus}
            onStartRide={ride.startRide}
          />
        )}

        {ride.rideStatus === RIDE_STATUS.RIDE_COMPLETED && (
          <RatingSelector value={ride.rating} onRate={ride.submitRating} />
        )}

        {ride.rideStatus === RIDE_STATUS.RATING && (
          <RatingSelector value={ride.rating} onRate={ride.submitRating} />
        )}

        {canShowBookButton && (
          <button
            className="primary-action"
            type="button"
            disabled={!canBook || ride.rideStatus === RIDE_STATUS.SEARCHING_DRIVER}
            onClick={ride.bookRide}
          >
            {ride.rideStatus === RIDE_STATUS.SEARCHING_DRIVER
              ? 'Finding driver...'
              : 'Book Ride'}
          </button>
        )}

        {isCompleted && (
          <button className="primary-action" type="button" onClick={() => ride.resetDemo()}>
            Reset Demo
          </button>
        )}

        <RideHistory rides={ride.history} />
      </div>
    </aside>
  )
}

export default BottomSheet
