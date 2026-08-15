function Header({ pickup, user, menuOpen, onMenuToggle }) {
  return (
    <header className="app-header">
      <a className="brand" href="/" aria-label="aasan home">
        <span className="brand-mark" aria-hidden="true">
          <span />
        </span>
        <span className="brand-name">aasan</span>
      </a>

      <div className="header-location" aria-label="Current city">
        <span className="location-dot" aria-hidden="true" />
        <span>{pickup?.name || 'Finding location'}</span>
      </div>

      <div className="header-actions">
        <div className="user-chip" aria-label="Signed in user">
          <span>{user?.name?.slice(0, 1).toUpperCase()}</span>
          <strong>{user?.name}</strong>
        </div>

        <button
          className="icon-button"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={onMenuToggle}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

export default Header
