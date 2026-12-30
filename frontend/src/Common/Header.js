import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import BrandMark from './BrandMark';

const Header = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="rb-header">
      <div className="rb-container rb-header-inner">
        <Link to="/" onClick={close} aria-label="Room Booking home">
          <BrandMark />
        </Link>

        <button
          type="button"
          className="rb-menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <i className={open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'} />
        </button>

        <nav className={`rb-nav${open ? ' open' : ''}`} aria-label="Primary">
          <NavLink to="/" end className="rb-nav-link" onClick={close}>
            Home
          </NavLink>
          <a href="/#residence" className="rb-nav-link" onClick={close}>
            Residence
          </a>
          <a href="/#rooms-preview" className="rb-nav-link" onClick={close}>
            Rooms
          </a>
          <NavLink to="/adminlogin" className="rb-nav-link" onClick={close}>
            Admin
          </NavLink>
          <span className="rb-nav-divider" aria-hidden="true" />
          <NavLink to="/login" className="rb-nav-link" onClick={close}>
            Sign in
          </NavLink>
          <Link to="/signup" className="rb-btn rb-btn-primary rb-btn-sm" onClick={close}>
            Create account
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
