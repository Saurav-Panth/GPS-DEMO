export function getCurrentLocation() {
  return new Promise((resolve, reject) => {
    if (!window.isSecureContext) {
      reject(
        new Error(
          'Browser GPS requires HTTPS or localhost. Open the app over HTTPS or at http://127.0.0.1:5173.',
        ),
      )
      return
    }

    if (!('geolocation' in navigator)) {
      reject(new Error('Geolocation is not supported by this browser.'))
      return
    }

    const handleSuccess = (position) => {
      resolve({
        name: 'Current Location',
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      })
    }

    const messages = {
      1: 'Location permission was denied. Please allow location access in your browser settings and try again.',
      2: 'Device location is unavailable. Ensure device GPS / Location Services are turned on.',
      3: 'Location request timed out. Retrying with network location...',
    }

    // Try high accuracy first, fallback to standard accuracy if timeout occurs
    navigator.geolocation.getCurrentPosition(
      handleSuccess,
      (error) => {
        if (error.code === 3) {
          // Timeout with high accuracy, try lower accuracy (cell/Wi-Fi triangulation)
          navigator.geolocation.getCurrentPosition(
            handleSuccess,
            (fallbackError) => {
              reject(new Error(messages[fallbackError.code] || 'Unable to access your location.'))
            },
            {
              enableHighAccuracy: false,
              timeout: 10000,
              maximumAge: 60000,
            },
          )
          return
        }

        reject(new Error(messages[error.code] || 'Unable to access your location.'))
      },
      {
        enableHighAccuracy: true,
        timeout: 8000,
        maximumAge: 30000,
      },
    )
  })
}

