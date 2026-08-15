import { formatDistance, formatDuration, formatFare } from '../../utils/format'

function RideSummary({ route, fare, vehicle, isRouting }) {
  if (isRouting) {
    return <p className="notice">Calculating route...</p>
  }

  if (!route) return null

  return (
    <section className="summary-grid" aria-label="Route summary">
      <div>
        <span>Distance</span>
        <strong>{formatDistance(route.distanceMeters)}</strong>
      </div>
      <div>
        <span>Duration</span>
        <strong>{formatDuration(route.durationSeconds)}</strong>
      </div>
      <div>
        <span>Fare</span>
        <strong>{vehicle ? formatFare(fare) : 'Select ride'}</strong>
      </div>
    </section>
  )
}

export default RideSummary
