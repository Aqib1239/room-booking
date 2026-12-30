import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Userheader from '../Common/Userheader';
import { API_BASE_URL } from '../config';
import { PROPERTY_IMAGES } from '../utils/roomMedia';
import './UserHome.css';

const Userhome = () => {
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem('user') || 'null');
  } catch {
    user = null;
  }

  const [stats, setStats] = useState({ available: '—', total: '—', bookings: '—' });

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const [roomsRes, bookingsRes] = await Promise.all([
          fetch(`${API_BASE_URL}/getroom`),
          user?.email
            ? fetch(`${API_BASE_URL}/userbooking/${encodeURIComponent(user.email)}`)
            : Promise.resolve(null),
        ]);
        const roomsData = roomsRes.ok ? await roomsRes.json() : [];
        const bookingsData = bookingsRes && bookingsRes.ok ? await bookingsRes.json() : [];
        if (!active) return;
        setStats({
          total: Array.isArray(roomsData) ? roomsData.length : 0,
          available: Array.isArray(roomsData)
            ? roomsData.filter((r) => r.status === 'Available').length
            : 0,
          bookings: Array.isArray(bookingsData) ? bookingsData.length : 0,
        });
      } catch {
        // Keep placeholder dashes if offline
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [user?.email]);

  return (
    <div>
      <Userheader />
      <main className="rb-page">
        <div className="rb-container rb-enter">
          <section className="rb-dash-banner">
            <img
              src={PROPERTY_IMAGES.lounge}
              alt="Sunlit guest lounge inside the residence"
            />
            <div className="rb-dash-banner-content">
              <h1>Room rental portal</h1>
              <p>
                Signed in as {user?.name || 'Guest'}. Check open rooms, calculate
                stay pricing, or review the status of your booking requests.
              </p>
              <Link to="/rooms" className="rb-btn rb-btn-light">
                Browse rooms
              </Link>
            </div>
          </section>

          <section className="rb-stat-row" aria-label="Availability summary">
            <div className="rb-stat-card">
              <p className="rb-stat-label">Available rooms</p>
              <p className="rb-stat-value">{stats.available}</p>
            </div>
            <div className="rb-stat-card">
              <p className="rb-stat-label">Total listed rooms</p>
              <p className="rb-stat-value">{stats.total}</p>
            </div>
            <div className="rb-stat-card">
              <p className="rb-stat-label">Your booking requests</p>
              <p className="rb-stat-value">{stats.bookings}</p>
            </div>
          </section>

          <section className="rb-action-grid" aria-label="Quick actions">
            <Link to="/rooms" className="rb-action-card">
              <i className="fa-solid fa-door-open" aria-hidden="true" />
              <h2>Explore rooms</h2>
              <p>Filter 1 to 4 person furnished rooms by type and availability.</p>
            </Link>
            <Link to="/mybooking" className="rb-action-card">
              <i className="fa-regular fa-calendar-check" aria-hidden="true" />
              <h2>My bookings</h2>
              <p>Check room numbers, stay duration, total price, and approval status.</p>
            </Link>
            <Link to="/feedback" className="rb-action-card">
              <i className="fa-regular fa-message" aria-hidden="true" />
              <h2>Share feedback</h2>
              <p>Send a note about your room or booking experience to the team.</p>
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Userhome;
