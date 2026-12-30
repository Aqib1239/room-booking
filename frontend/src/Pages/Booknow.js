import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Userheader from '../Common/Userheader';
import { API_BASE_URL } from '../config';
import {
  formatDuration,
  formatPrice,
  getRoomImage,
  getStatusBadgeClass,
} from '../utils/roomMedia';

const Booknow = () => {
  const navigate = useNavigate();
  const params = useParams();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [contact, setContact] = useState('');
  const [roomno, setRoomno] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [roomStatus, setRoomStatus] = useState('Available');
  const [duration, setDuration] = useState('1');
  const [type, setType] = useState('');
  const [bookingdate, setBookingdate] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    let user = null;
    try {
      user = JSON.parse(localStorage.getItem('user') || 'null');
    } catch {
      user = null;
    }
    if (!user) {
      navigate('/login');
      return undefined;
    }

    const bookingdata = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/editroom/${params.id}`);
        const result = await response.json();
        if (!active) return;
        if (response.ok) {
          setRoomno(result.rno || '');
          setPrice(result.price ?? '');
          setType(result.type || '');
          setImage(result.image || '');
          setRoomStatus(result.status || 'Available');
          setName(user.name || '');
          setEmail(user.email || '');
          setContact(user.contact ?? '');
        } else {
          setError(result.message || 'Failed to load room details.');
        }
      } catch {
        if (active) setError('Unable to load room details.');
      }
    };

    bookingdata();
    return () => {
      active = false;
    };
  }, [params.id, navigate]);

  const totalPrice = price === '' ? 0 : Number(price) * Number(duration);

  const bookroom = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/booking`, {
        method: 'POST',
        body: JSON.stringify({
          name,
          email,
          contact,
          roomno,
          price: totalPrice,
          duration,
          type,
          bookingdate,
          status: 'Pending',
        }),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const result = await response.json();
      if (response.ok) {
        alert('Booking Request Sent Successfully');
        navigate('/mybooking');
      } else {
        setError(result.message || 'Failed to create booking.');
      }
    } catch {
      setError('Unable to connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Userheader />
      <main className="rb-page">
        <div className="rb-container rb-enter">
          <div className="rb-page-head">
            <div>
              <h1 className="rb-page-title">Reserve Room {roomno || '—'}</h1>
              <p className="rb-page-lead">
                Review your room rate and stay duration before sending your request.
              </p>
            </div>
            <Link to="/rooms" className="rb-btn rb-btn-secondary rb-btn-sm">
              <i className="fa-solid fa-arrow-left" aria-hidden="true" />
              Back to rooms
            </Link>
          </div>

          <div className="rb-studio">
            <aside className="rb-card" style={{ overflow: 'hidden' }}>
              <div className="rb-preview-media">
                <img
                  src={getRoomImage({ _id: params.id, rno: roomno, type, image })}
                  alt={`Room ${roomno}`}
                />
              </div>
              <div className="rb-card-body">
                <div className="rb-room-top">
                  <h2 className="rb-room-title">Room {roomno || '—'}</h2>
                  <span className={getStatusBadgeClass(roomStatus)}>{roomStatus}</span>
                </div>

                <div className="rb-summary-rows">
                  <div className="rb-summary-row">
                    <span>Room type</span>
                    <strong>{type || '—'}</strong>
                  </div>
                  <div className="rb-summary-row">
                    <span>Monthly rate</span>
                    <strong>{formatPrice(price)}</strong>
                  </div>
                  <div className="rb-summary-row">
                    <span>Selected duration</span>
                    <strong>{formatDuration(duration)}</strong>
                  </div>
                  <div className="rb-summary-row rb-summary-total">
                    <span>Estimated total</span>
                    <strong>{formatPrice(totalPrice)}</strong>
                  </div>
                </div>
              </div>
            </aside>

            <section className="rb-card">
              <div className="rb-card-body">
                <h2 style={{ fontSize: 24, marginBottom: 6 }}>Guest details</h2>
                <p style={{ margin: '0 0 24px', color: 'var(--ink-muted)', fontSize: 14 }}>
                  Requests start in Pending status until confirmed by the admin team.
                </p>

                {error ? (
                  <div className="rb-alert rb-alert-error" role="alert">
                    {error}
                  </div>
                ) : null}

                <form onSubmit={bookroom}>
                  <div className="rb-form-grid">
                    <div className="rb-field rb-span-2">
                      <label className="rb-label" htmlFor="bk-name">Full name</label>
                      <input
                        id="bk-name"
                        type="text"
                        className="rb-input"
                        onChange={(e) => setName(e.target.value)}
                        value={name}
                        required
                      />
                    </div>

                    <div className="rb-field">
                      <label className="rb-label" htmlFor="bk-email">Email</label>
                      <input
                        id="bk-email"
                        type="email"
                        className="rb-input"
                        value={email}
                        readOnly
                      />
                    </div>

                    <div className="rb-field">
                      <label className="rb-label" htmlFor="bk-contact">Contact number</label>
                      <input
                        id="bk-contact"
                        type="tel"
                        inputMode="numeric"
                        className="rb-input"
                        onChange={(e) => setContact(e.target.value)}
                        value={contact}
                        required
                      />
                    </div>

                    <div className="rb-field">
                      <label className="rb-label" htmlFor="bk-duration">Stay duration</label>
                      <select
                        id="bk-duration"
                        className="rb-select"
                        onChange={(e) => setDuration(e.target.value)}
                        value={duration}
                        required
                      >
                        <option value="1">1 Month</option>
                        <option value="3">3 Months</option>
                        <option value="6">6 Months</option>
                        <option value="12">1 Year</option>
                      </select>
                    </div>

                    <div className="rb-field">
                      <label className="rb-label" htmlFor="bk-date">Move-in date</label>
                      <input
                        id="bk-date"
                        type="date"
                        className="rb-input"
                        onChange={(e) => setBookingdate(e.target.value)}
                        value={bookingdate}
                        required
                      />
                    </div>

                    <div className="rb-span-2" style={{ marginTop: 8 }}>
                      <button
                        type="submit"
                        className="rb-btn rb-btn-accent rb-btn-block"
                        disabled={loading}
                      >
                        {loading ? 'Sending request...' : `Confirm request (${formatPrice(totalPrice)})`}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Booknow;
