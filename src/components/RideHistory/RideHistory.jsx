import { formatDistance, formatFare } from '../../utils/format'

function RideHistory({ rides }) {
  return (
    <section className="history-card" aria-label="Recent rides">
      <div className="section-title">
        <h2>Recent rides</h2>
      </div>
      {!rides.length && <p className="notice">Completed rides will appear here.</p>}
      {rides.slice(0, 3).map((ride) => (
        <article className="history-item" key={ride.id}>
          <strong>
            {ride.pickup.name} to {ride.destination.name}
          </strong>
          <span>
            {formatFare(ride.fare)} · {formatDistance(ride.distance)}
          </span>
        </article>
      ))}
    </section>
  )
}

export default RideHistory
