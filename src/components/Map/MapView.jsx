import { useEffect } from 'react'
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

  useEffect(() => {
    if (route?.coordinates?.length) {
      map.fitBounds(route.coordinates, { padding: [58, 58], maxZoom: 15 })
      return
    }

    if (pickup && destination) {
      map.fitBounds(
        [
          [pickup.latitude, pickup.longitude],
          [destination.latitude, destination.longitude],
        ],
        { padding: [58, 58], maxZoom: 15 },
      )
      return
    }

    if (pickup) {
      map.setView([pickup.latitude, pickup.longitude], 14)
    }
  }, [destination, map, pickup, route])

  useEffect(() => {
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

      <div className="map-card map-status">
        <span className="status-kicker">Live demo</span>
        <strong>{pickup ? pickup.name : 'Choose pickup'}</strong>
        <p>
          {route?.isFallback
            ? 'Using a demo fallback route because OSRM was unavailable.'
            : 'OpenStreetMap is active and ready.'}
        </p>
      </div>
    </section>
  )
}

export default MapView
