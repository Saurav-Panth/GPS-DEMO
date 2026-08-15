function DriverCard({ driver, status, onStartRide }) {
  if (!driver) return null

  const hasArrived = status === 'DRIVER_ARRIVED'

  return (
    <section className="driver-card" aria-label="Driver details">
      <p className="eyebrow">{hasArrived ? 'Driver arrived' : 'Driver found'}</p>
      <div className="driver-row">
        <div className="driver-avatar">{driver.name.slice(0, 1)}</div>
        <div>
          <h2>{driver.name}</h2>
          <p>Rating {driver.rating} · {driver.vehicle}</p>
          <strong>{driver.vehicleNumber}</strong>
        </div>
      </div>
      <p className="notice">
        {hasArrived
          ? `${driver.name} is waiting at your pickup location.`
          : 'Arriving in about 3 min.'}
      </p>
      {hasArrived && (
        <button className="primary-action" type="button" onClick={onStartRide}>
          Start Ride
        </button>
      )}
    </section>
  )
}

export default DriverCard
