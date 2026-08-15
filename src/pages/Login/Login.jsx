import { useState } from 'react'

function Login({ onLogin }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
  })

  const handleSubmit = (event) => {
    event.preventDefault()

    onLogin({
      name: form.name.trim(),
      phone: form.phone.trim(),
      signedInAt: new Date().toISOString(),
    })
  }

  const canSubmit = form.name.trim().length >= 2 && form.phone.trim().length >= 6

  return (
    <main className="login-page" aria-label="aasan login">
      <section className="login-panel">
        <a className="brand login-brand" href="/" aria-label="aasan home">
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span className="brand-name">aasan</span>
        </a>

        <div className="login-copy">
          <p className="eyebrow">Frontend demo</p>
          <h1>Sign in to book your ride</h1>
          <p>Your details stay in this browser for the demo.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="login-name">Name</label>
          <input
            id="login-name"
            type="text"
            autoComplete="name"
            value={form.name}
            placeholder="Enter your name"
            onChange={(event) =>
              setForm((current) => ({ ...current, name: event.target.value }))
            }
          />

          <label htmlFor="login-phone">Phone</label>
          <input
            id="login-phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            placeholder="Enter phone number"
            onChange={(event) =>
              setForm((current) => ({ ...current, phone: event.target.value }))
            }
          />

          <button className="primary-action" type="submit" disabled={!canSubmit}>
            Continue
          </button>
        </form>
      </section>
    </main>
  )
}

export default Login
