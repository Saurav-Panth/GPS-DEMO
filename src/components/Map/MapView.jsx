import { useEffect, useRef } from 'react'
import L from 'leaflet'
import {
  MapContainer,
  Marker,
  Polyline,
  Popup,
  TileLayer,
  ZoomControl,
  useMap,
} from 'react-leaflet'
import { demoLocation } from '../../data/demoLocation'

const createMarkerIcon = (className, label) =>
  L.divIcon({
    className: `aasan-marker ${className}`,
    html: `<span>${label}</span>`,
    iconSize: [42, 42],
    iconAnchor: [21, 38],
    popupAnchor: [0, -36],
  })

const userIcon = createMarkerIcon('user-marker', 'You')
const destinationIcon = createMarkerIcon('destination-marker', 'End')
const driverIcon = createMarkerIcon('driver-marker', 'Go')

function MapBehavior({ pickup, destination, route, recenterSignal }) {
  const map = useMap()
  const hasInitialized = useRef(false)

  // Invalidate map size on mount, orientation change, and window resize
  useEffect(() => {
    const handleResize = () => {
      map.invalidateSize()
    }

    // Call immediately and after layout rendering
    map.invalidateSize()
    const timer1 = setTimeout(() => map.invalidateSize(), 100)
    const timer2 = setTimeout(() => map.invalidateSize(), 350)

    window.addEventListener('resize', handleResize)
    window.addEventListener('orientationchange', handleResize)

    // Attach ResizeObserver to the container
    const container = map.getContainer()
    let observer = null
    if (window.ResizeObserver && container) {
      observer = new ResizeObserver(() => {
        map.invalidateSize()
      })
      observer.observe(container)
    }

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('orientationchange', handleResize)
      if (observer) {
        observer.disconnect()
      }
    }
  }, [map])

  // Responsive padding calculation so routes & markers are never obscured by header or bottom sheet
  const getBoundsPadding = () => {
    const isMobile = window.innerWidth < 768
    if (isMobile) {
      return {
        paddingTopLeft: [20, 84], // Avoid header
        paddingBottomRight: [20, 240], // Avoid bottom sheet
        maxZoom: 15,
      }
    }
    return {
      paddingTopLeft: [60, 60],
      paddingBottomRight: [60, 60],
      maxZoom: 15,
    }
  }

  // Adjust view when destination, route, or pickup changes
  useEffect(() => {
    map.invalidateSize()

    if (route?.coordinates?.length) {
      map.fitBounds(route.coordinates, getBoundsPadding())
      return
    }

    if (pickup && destination) {
      map.fitBounds(
        [
          [pickup.latitude, pickup.longitude],
          [destination.latitude, destination.longitude],
        ],
        getBoundsPadding(),
      )
      return
    }

    if (pickup) {
      // Offset slightly on mobile so the marker is in the top-center of the screen above the sheet
      const isMobile = window.innerWidth < 768
      const zoom = 14
      map.setView([pickup.latitude, pickup.longitude], zoom)
      if (isMobile && !hasInitialized.current) {
        hasInitialized.current = true
        // Center nicely on mobile
        setTimeout(() => {
          map.invalidateSize()
          map.setView([pickup.latitude, pickup.longitude], zoom)
        }, 200)
      }
    }
  }, [destination, map, pickup, route])

  // Recenter explicitly on signal
  useEffect(() => {
    map.invalidateSize()
    if (pickup) {
      map.setView([pickup.latitude, pickup.longitude], 14)
    } else {
      map.setView([demoLocation.latitude, demoLocation.longitude], 12)
    }
  }, [map, pickup, recenterSignal])

  return null
}

function MapView({
  pickup,
  destination,
  route,
  assignedDriver,
  driverPosition,
  recenterSignal,
  onLocateUser,
  isLocating,
}) {
  const center = pickup
    ? [pickup.latitude, pickup.longitude]
    : [demoLocation.latitude, demoLocation.longitude]

  return (
    <section className="map-stage" aria-label="Interactive map">
      <MapContainer center={center} zoom={12} className="leaflet-map" zoomControl={false}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ZoomControl position="bottomright" />

        <MapBehavior
          pickup={pickup}
          destination={destination}
          route={route}
          recenterSignal={recenterSignal}
        />

        {pickup && (
          <Marker
            position={[pickup.latitude, pickup.longitude]}
            icon={userIcon}
            zIndexOffset={400}
          >
            <Popup>{pickup.name}</Popup>
          </Marker>
        )}

        {destination && (
          <Marker
            position={[destination.latitude, destination.longitude]}
            icon={destinationIcon}
            zIndexOffset={350}
          >
            <Popup>{destination.name}</Popup>
          </Marker>
        )}

        {route?.coordinates?.length > 0 && (
          <Polyline
            positions={route.coordinates}
            pathOptions={{ color: '#146443', weight: 5, opacity: 0.82 }}
          />
        )}

        {assignedDriver && driverPosition && (
          <Marker
            position={[driverPosition.latitude, driverPosition.longitude]}
            icon={driverIcon}
            zIndexOffset={500}
          >
            <Popup>{assignedDriver.name}</Popup>
          </Marker>
        )}
      </MapContainer>

      {/* Floating On-Map Action Controls */}
      <div className="map-floating-controls" aria-label="Map actions">
        {onLocateUser && (
          <button
            type="button"
            className="map-action-btn map-locate-btn"
            onClick={onLocateUser}
            aria-label="Locate my position on GPS"
            title="Locate my position"
            disabled={isLocating}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={isLocating ? 'spin-icon' : ''}
            >
              <polygon points="3 11 22 2 13 21 11 13 3 11" />
            </svg>
          </button>
        )}
      </div>

      {/* Live Status overlay card */}
      <div className="map-card map-status">
        <span className="status-kicker">Live demo</span>
        <strong>{pickup ? pickup.name : 'Choose pickup'}</strong>
        <p>
          {route?.isFallback
            ? 'Using demo fallback route (OSRM offline).'
            : 'OpenStreetMap is active.'}
        </p>
      </div>
    </section>
  )
}

export default MapView

