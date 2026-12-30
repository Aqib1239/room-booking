import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../Common/Header';
import Footer from '../Common/Footer';
import { API_BASE_URL } from '../config';
import {
  PROPERTY_IMAGES,
  SHOWCASE_ROOMS,
  formatPrice,
  getRoomImage,
  getStatusBadgeClass,
} from '../utils/roomMedia';
import './Home.css';

const Home = () => {
  const [rooms, setRooms] = useState(SHOWCASE_ROOMS);
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || 'null');
      setIsSignedIn(Boolean(user && user.email));
    } catch {
      setIsSignedIn(false);
    }

    let active = true;
    fetch(`${API_BASE_URL}/getroom`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          const picked = [];
          const seenTypes = new Set();
          for (const item of data) {
            if (!seenTypes.has(item.type) && picked.length < 4) {
              picked.push(item);
              seenTypes.add(item.type);
            }
          }
          for (const item of data) {
            if (picked.length >= 4) break;
            if (!picked.some((p) => p._id === item._id)) picked.push(item);
          }
          setRooms(picked);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const browseHref = isSignedIn ? '/rooms' : '/signup';

  return (
    <div>
      <Header />

      <main>
        <section className="rb-hero">
          <img
            src={PROPERTY_IMAGES.hero}
            alt="Sunlit courtyard and travertine facade of the Room Booking residence"
            className="rb-hero-media"
            loading="eager"
          />
          <div className="rb-hero-scrim" aria-hidden="true" />

          <div className="rb-container rb-hero-inner rb-enter">
            <div className="rb-hero-copy">
              <h1 className="rb-hero-title">Spaces shaped for calm stays</h1>
              <p className="rb-hero-lead">
                Browse sunlit furnished rooms for one to four guests, choose a{' '}
                <span style={{ whiteSpace: 'nowrap' }}>1–12 month</span> duration,
                and track your booking status online.
              </p>
              <div className="rb-hero-actions">
                <Link to={browseHref} className="rb-btn rb-btn-light">
                  {isSignedIn ? 'Browse available rooms' : 'Get started'}
                </Link>
                <Link to="/login" className="rb-btn rb-btn-ghost-light">
                  Sign in
                </Link>
              </div>
            </div>
          </div>

          <div className="rb-hero-caption">
            <div className="rb-container">
              <div className="rb-hero-caption-row">
                <span>1 to 4 person furnished residences</span>
                <span>Flexible 1, 3, 6 &amp; 12 month plans</span>
              </div>
            </div>
          </div>
        </section>

        <section id="residence" className="rb-section">
          <div className="rb-container">
            <div className="rb-editorial">
              <div className="rb-editorial-media">
                <img
                  src={PROPERTY_IMAGES.lounge}
                  alt="Guest lounge with arched window, bouclé armchairs, and travertine table"
                />
              </div>

              <div>
                <h2 className="rb-section-title">
                  Designed for straightforward monthly living
                </h2>
                <p className="rb-section-lead">
                  Every room listing shows its live availability, occupancy type,
                  and monthly rate before you send a reservation request.
                </p>

                <div className="rb-feature-list">
                  <div className="rb-feature-item">
                    <i className="fa-regular fa-calendar" aria-hidden="true" />
                    <div>
                      <h3>Flexible stay durations</h3>
                      <p>
                        Pick 1, 3, 6, or 12 months with your total stay cost
                        calculated automatically before you confirm.
                      </p>
                    </div>
                  </div>
                  <div className="rb-feature-item">
                    <i className="fa-solid fa-layer-group" aria-hidden="true" />
                    <div>
                      <h3>Solo rooms to family suites</h3>
                      <p>
                        Filter residences by capacity — from quiet 1-person
                        studios to spacious 4-person group suites.
                      </p>
                    </div>
                  </div>
                  <div className="rb-feature-item">
                    <i className="fa-regular fa-circle-check" aria-hidden="true" />
                    <div>
                      <h3>Clear booking tracking</h3>
                      <p>
                        Review every request in My Bookings as it moves from
                        Pending to Confirmed by the residence team.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="rooms-preview" className="rb-section rb-section-alt">
          <div className="rb-container">
            <div className="rb-section-head">
              <div>
                <h2 className="rb-section-title">Inside the residence</h2>
                <p className="rb-section-lead">
                  A selection of room types currently open for monthly stays.
                </p>
              </div>
              <Link to={isSignedIn ? '/rooms' : '/login'} className="rb-btn rb-btn-secondary">
                View all rooms
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>

            <div className="rb-room-grid">
              {rooms.map((room) => {
                const isPreview = String(room._id).startsWith('preview-');
                const bookTarget = isSignedIn && !isPreview ? `/booknow/${room._id}` : '/login';
                return (
                  <article className="rb-room-card" key={room._id}>
                    <div className="rb-room-media">
                      <img src={getRoomImage(room)} alt={`Room ${room.rno} (${room.type})`} />
                      <span className={`${getStatusBadgeClass(room.status)} rb-room-status-float`}>
                        {room.status}
                      </span>
                    </div>
                    <div className="rb-room-content">
                      <div className="rb-room-top">
                        <h3 className="rb-room-title">Room {room.rno}</h3>
                        <div className="rb-room-price">
                          {formatPrice(room.price)}
                          <span> / mo</span>
                        </div>
                      </div>
                      <div className="rb-room-meta">
                        <span>
                          <i className="fa-regular fa-user" aria-hidden="true" />
                          {room.type}
                        </span>
                        <span>
                          <i className="fa-regular fa-clock" aria-hidden="true" />
                          Monthly stay
                        </span>
                      </div>
                      <div className="rb-room-actions">
                        {room.status === 'Available' ? (
                          <Link to={bookTarget} className="rb-btn rb-btn-primary rb-btn-sm">
                            {isSignedIn ? 'Book now' : 'Sign in to book'}
                          </Link>
                        ) : (
                          <button type="button" className="rb-btn rb-btn-secondary rb-btn-sm" disabled>
                            Currently occupied
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="rb-section">
          <div className="rb-container">
            <div className="rb-cta-band">
              <div>
                <h2>Ready to reserve your room?</h2>
                <p>
                  Create a guest account to compare live rooms, estimate stay
                  totals, and send your booking request in minutes.
                </p>
              </div>
              <div className="rb-hero-actions">
                <Link to={browseHref} className="rb-btn rb-btn-light">
                  {isSignedIn ? 'Explore rooms' : 'Create account'}
                </Link>
                <Link to="/adminlogin" className="rb-btn rb-btn-ghost-light">
                  Admin console
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
