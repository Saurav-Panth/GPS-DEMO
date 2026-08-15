import { formatFare } from '../../utils/format'
import { calculateFare } from '../../utils/fare'

function VehicleSelector({ vehicles, selectedVehicleId, distanceMeters, onSelect }) {
  if (!distanceMeters) return null

  return (
    <section className="vehicle-section" aria-label="Vehicle options">
      <div className="section-title">
        <h2>Choose your ride</h2>
      </div>

      <div className="vehicle-list">
        {vehicles.map((vehicle) => (
          <button
            key={vehicle.id}
            type="button"
            className={vehicle.id === selectedVehicleId ? 'vehicle selected' : 'vehicle'}
            onClick={() => onSelect(vehicle.id)}
          >
            <span className="vehicle-icon">{vehicle.icon}</span>
            <span>
              <strong>{vehicle.name}</strong>
              <small>{vehicle.estimatedArrival} away</small>
            </span>
            <b>{formatFare(calculateFare(vehicle, distanceMeters))}</b>
          </button>
        ))}
      </div>
    </section>
  )
}

export default VehicleSelector
