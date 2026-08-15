export function getCurrentLocation() {
  return new Promise((resolve, reject) => {
    if (!window.isSecureContext) {
      reject(
        new Error(
          'Browser GPS only works on localhost or HTTPS. Open the app at http://127.0.0.1:5173.',
        ),
      )
      return
    }

    if (!('geolocation' in navigator)) {
      reject(new Error('Location is not supported by this browser.'))
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          name: 'Current Location',
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        })
      },
      (error) => {
        const messages = {
          1: 'Location permission was denied. Allow location access in your browser settings, then try again.',
          2: 'Your device location is unavailable. Turn on Location Services and try again.',
          3: 'Location request timed out. Move near a window or try again.',
        }

        reject(new Error(messages[error.code] || 'Unable to access your location.'))
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      },
    )
  })
}
