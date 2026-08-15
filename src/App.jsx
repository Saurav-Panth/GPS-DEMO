import { useState } from 'react'
import Home from './pages/Home/Home.jsx'
import Login from './pages/Login/Login.jsx'
import { getStoredUser, saveUser } from './services/auth'
import './styles/app.css'

function App() {
  const [user, setUser] = useState(() => getStoredUser())

  const handleLogin = (nextUser) => {
    setUser(saveUser(nextUser))
  }

  if (!user) {
    return <Login onLogin={handleLogin} />
  }

  return <Home user={user} />
}

export default App
