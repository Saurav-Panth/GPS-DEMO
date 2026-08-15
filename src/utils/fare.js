export function calculateFare(vehicle, distanceMeters) {
  if (!vehicle || !distanceMeters) return 0

  const distanceKm = distanceMeters / 1000
  return Math.round(vehicle.baseFare + distanceKm * vehicle.pricePerKm)
}
