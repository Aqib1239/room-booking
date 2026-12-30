import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Adminheader from '../Common/Adminheader';
import { API_BASE_URL } from '../config';
import { PROPERTY_IMAGES } from '../utils/roomMedia';
import './UserHome.css';

const Adminhome = () => {
  const [counts, setCounts] = useState({
    rooms: '—',
    available: '—',
    bookings: '—',
    pending: '—',
    users: '—',
    feedback: '—',
  });

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const [roomsRes, bookingsRes, usersRes, fbRes] = await Promise.all([
          fetch(`${API_BASE_URL}/getroom`),
          fetch(`${API_BASE_URL}/bookings`),
          fetch(`${API_BASE_URL}/viewusers`),
          fetch(`${API_BASE_URL}/viewfeedback`),
        ]);
        const rooms = roomsRes.ok ? await roomsRes.json() : [];
        const bookings = bookingsRes.ok ? await bookingsRes.json() : [];
        const users = usersRes.ok ? await usersRes.json() : [];
        const feedback = fbRes.ok ? await fbRes.json() : [];
        if (!active) return;
        setCounts({
          rooms: Array.isArray(rooms) ? rooms.length : 0,
          available: Array.isArray(rooms)
            ? rooms.filter((r) => r.status === 'Available').length
            : 0,
          bookings: Array.isArray(bookings) ? bookings.length : 0,
          pending: Array.isArray(bookings)
            ? bookings.filter((b) => b.status === 'Pending').length
            : 0,
          users: Array.isArray(users) ? users.length : 0,
          feedback: Array.isArray(feedback) ? feedback.length : 0,
        });
      } catch {
        // Keep dashes if API is unreachable
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <Adminheader />
      <main className="rb-page">
        <div className="rb-container rb-enter">
          <section className="rb-dash-banner">
            <img
              src={PROPERTY_IMAGES.hero}
              alt="Residence courtyard and facade"
            />
            <div className="rb-dash-banner-content">
              <h1>Administration overview</h1>
              <p>
                Monitor room inventory, approve booking requests, manage guest
                accounts, and review submitted feedback.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <Link to="/viewbooking" className="rb-btn rb-btn-light">
                  Review bookings
                </Link>
                <Link to="/addroom" className="rb-btn rb-btn-ghost-light">
                  Add room
                </Link>
              </div>
            </div>
          </section>

          <section className="rb-stat-row" aria-label="Residence totals">
            <div className="rb-stat-card">
              <p className="rb-stat-label">Total rooms</p>
              <p className="rb-stat-value">{counts.rooms}</p>
            </div>
            <div className="rb-stat-card">
              <p className="rb-stat-label">Available now</p>
              <p className="rb-stat-value">{counts.available}</p>
            </div>
            <div className="rb-stat-card">
              <p className="rb-stat-label">Pending bookings</p>
              <p className="rb-stat-value">{counts.pending}</p>
            </div>
            <div className="rb-stat-card">
              <p className="rb-stat-label">Total bookings</p>
              <p className="rb-stat-value">{counts.bookings}</p>
            </div>
            <div className="rb-stat-card">
              <p className="rb-stat-label">Registered users</p>
              <p className="rb-stat-value">{counts.users}</p>
            </div>
            <div className="rb-stat-card">
              <p className="rb-stat-label">Feedback notes</p>
              <p className="rb-stat-value">{counts.feedback}</p>
            </div>
          </section>

          <section className="rb-action-grid" aria-label="Management shortcuts">
            <Link to="/viewroom" className="rb-action-card">
              <i className="fa-solid fa-bed" aria-hidden="true" />
              <h2>Manage rooms</h2>
              <p>Update room pricing, photos, occupancy types, and availability status.</p>
            </Link>
            <Link to="/viewbooking" className="rb-action-card">
              <i className="fa-regular fa-calendar-check" aria-hidden="true" />
              <h2>Bookings queue</h2>
              <p>Search reservations and update status between Pending, Confirm, and Canceled.</p>
            </Link>
            <Link to="/users" className="rb-action-card">
              <i className="fa-regular fa-address-book" aria-hidden="true" />
              <h2>Guest directory</h2>
              <p>View registered user profiles and manage account entries cleanly.</p>
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Adminhome;
