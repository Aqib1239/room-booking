import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import BrandMark from './BrandMark';

const Adminheader = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const logout = () => {
    localStorage.removeItem('admin');
    close();
  };

  return (
    <header className="rb-header rb-header-dark">
      <div className="rb-container rb-header-inner">
        <Link to="/adminhome" onClick={close} aria-label="Admin dashboard">
          <BrandMark light />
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

        <nav className={`rb-nav${open ? ' open' : ''}`} aria-label="Admin">
          <NavLink to="/adminhome" className="rb-nav-link" onClick={close}>
            Overview
          </NavLink>
          <NavLink to="/users" className="rb-nav-link" onClick={close}>
            Users
          </NavLink>
          <NavLink to="/addroom" className="rb-nav-link" onClick={close}>
            Add Room
          </NavLink>
          <NavLink to="/viewroom" className="rb-nav-link" onClick={close}>
            Rooms
          </NavLink>
          <NavLink to="/viewbooking" className="rb-nav-link" onClick={close}>
            Bookings
          </NavLink>
          <NavLink to="/viewfeedback" className="rb-nav-link" onClick={close}>
            Feedback
          </NavLink>
          <span className="rb-nav-divider" aria-hidden="true" />
          <Link onClick={logout} to="/adminlogin" className="rb-btn rb-btn-ghost-light rb-btn-sm">
            Logout
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Adminheader;
