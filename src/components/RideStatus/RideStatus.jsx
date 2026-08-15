import { RIDE_STATUS } from '../../constants/rideStatus'
import { formatDistance, formatDuration } from '../../utils/format'

function RideStatus({ status, destination, remainingDistance, remainingDuration }) {
  if (status === RIDE_STATUS.SEARCHING_DRIVER) {
    return (
      <section className="status-panel">
        <span className="loader" aria-hidden="true" />
        <strong>Finding your driver...</strong>
      </section>
    )
  }

  if (status === RIDE_STATUS.DRIVER_ARRIVING) {
    return <p className="notice">Driver is on the way to your pickup.</p>
  }

  if (status === RIDE_STATUS.RIDE_IN_PROGRESS) {
    return (
      <section className="status-panel">
        <strong>Ride in progress</strong>
        <span>{destination?.name}</span>
        <small>
          {formatDistance(remainingDistance)} · {formatDuration(remainingDuration)} left
        </small>
      </section>
    )
  }

  return null
}

export default RideStatus
