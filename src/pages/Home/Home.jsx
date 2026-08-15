import { useState } from 'react'
import BottomSheet from '../../components/BottomSheet/BottomSheet.jsx'
import Header from '../../components/Header/Header.jsx'
import MapView from '../../components/Map/MapView.jsx'
import { useLocation } from '../../hooks/useLocation'
import { useRide } from '../../hooks/useRide'
import { clearUser } from '../../services/auth'

function Home({ user }) {
  const location = useLocation()
  const ride = useRide(location.pickup)
  const [recenterSignal, setRecenterSignal] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const { locateUser, useDemoLocation: applyDemoLocation } = location

  const handleUseDemoLocation = () => {
    applyDemoLocation()
    ride.resetDemo()
    setRecenterSignal((value) => value + 1)
  }

  const handleLocateUser = async () => {
    const pickup = await locateUser()
    if (pickup) {
      ride.resetDemo()
      setRecenterSignal((value) => value + 1)
    }
  }

  return (
    <main className="app-shell" aria-label="aasan ride booking demo">
      <Header
        pickup={location.pickup}
        user={user}
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((open) => !open)}
      />

      <section className="workspace" aria-label="Booking workspace">
        <MapView
          pickup={location.pickup}
          destination={ride.destination}
          route={ride.route}
          assignedDriver={ride.assignedDriver}
          driverPosition={ride.driverPosition}
          recenterSignal={recenterSignal}
          onLocateUser={handleLocateUser}
          isLocating={location.isLocating}
        />

        {menuOpen && (
          <div className="menu-popover" role="dialog" aria-label="Demo menu">
            <button type="button" onClick={() => ride.resetDemo()}>
              Reset demo
            </button>
            <button type="button" onClick={() => ride.resetDemo({ keepHistory: false })}>
              Reset and clear history
            </button>
            <button
              type="button"
              onClick={() => {
                clearUser()
                window.location.reload()
              }}
            >
              Log out
            </button>
          </div>
        )}

        <BottomSheet
          pickup={location.pickup}
          locationError={location.locationError}
          locationMessage={location.locationMessage}
          isLocating={location.isLocating}
          onUseDemoLocation={handleUseDemoLocation}
          onLocateUser={handleLocateUser}
          ride={ride}
        />
      </section>
    </main>
  )
}

export default Home
