import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import BrandMark from './BrandMark';

const Userheader = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  let userName = '';
  try {
    const parsed = JSON.parse(localStorage.getItem('user') || 'null');
    userName = parsed?.name || '';
  } catch {
    userName = '';
  }

  const logout = () => {
    localStorage.removeItem('user');
    close();
  };

  return (
    <header className="rb-header">
      <div className="rb-container rb-header-inner">
        <Link to="/userhome" onClick={close} aria-label="Guest dashboard">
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

        <nav className={`rb-nav${open ? ' open' : ''}`} aria-label="Guest">
          <NavLink to="/userhome" className="rb-nav-link" onClick={close}>
            Home
          </NavLink>
          <NavLink to="/rooms" className="rb-nav-link" onClick={close}>
            Rooms
          </NavLink>
          <NavLink to="/mybooking" className="rb-nav-link" onClick={close}>
            My Bookings
          </NavLink>
          <NavLink to="/feedback" className="rb-nav-link" onClick={close}>
            Feedback
          </NavLink>
          <span className="rb-nav-divider" aria-hidden="true" />
          {userName ? <span className="rb-user-chip">{userName}</span> : null}
          <Link onClick={logout} to="/login" className="rb-btn rb-btn-secondary rb-btn-sm">
            Logout
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Userheader;
