import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Adminheader from '../Common/Adminheader';
import { API_BASE_URL } from '../config';
import {
  formatDuration,
  formatPrice,
  getRoomImage,
  getStatusBadgeClass,
} from '../utils/roomMedia';

const Editbooking = () => {
  const navigate = useNavigate();
  const params = useParams();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [contact, setContact] = useState('');
  const [roomno, setRoomno] = useState('');
  const [price, setPrice] = useState('');
  const [duration, setDuration] = useState('');
  const [type, setType] = useState('');
  const [bookingdate, setBookingdate] = useState('');
  const [status, setStatus] = useState('Pending');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    const editBooking = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/editbooking/${params.id}`);
        const result = await response.json();
        if (!active) return;
        if (response.ok) {
          setName(result.name || '');
          setEmail(result.email || '');
          setContact(result.contact ?? '');
          setRoomno(result.roomno || '');
          setPrice(result.price ?? '');
          setDuration(result.duration || '');
          setType(result.type || '');
          setBookingdate(result.bookingdate || '');
          setStatus(result.status || 'Pending');
        } else {
          setError(result.message || 'Failed to load booking.');
        }
      } catch {
        if (active) setError('Unable to load booking details.');
      }
    };

    editBooking();
    return () => {
      active = false;
    };
  }, [params.id]);

  const updatebooking = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/updatebooking/${params.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          name,
          email,
          contact,
          roomno,
          price,
          duration,
          type,
          bookingdate,
          status,
        }),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const result = await response.json();
      if (response.ok) {
        alert('Status Updated Successfully');
        navigate('/viewbooking');
      } else {
        setError(result.message || 'Failed to update booking.');
      }
    } catch {
      setError('Unable to connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Adminheader />
      <main className="rb-page">
        <div className="rb-container rb-enter">
          <div className="rb-page-head">
            <div>
              <h1 className="rb-page-title">Review booking</h1>
              <p className="rb-page-lead">
                Inspect reservation details and update the approval status.
              </p>
            </div>
            <Link to="/viewbooking" className="rb-btn rb-btn-secondary rb-btn-sm">
              <i className="fa-solid fa-arrow-left" aria-hidden="true" />
              Back to bookings
            </Link>
          </div>

          <div className="rb-studio">
            <aside className="rb-card" style={{ overflow: 'hidden' }}>
              <div className="rb-preview-media">
                <img src={getRoomImage({ rno: roomno, type })} alt={`Room ${roomno}`} />
              </div>
              <div className="rb-card-body">
                <div className="rb-room-top">
                  <h2 className="rb-room-title">Room {roomno || '—'}</h2>
                  <span className={getStatusBadgeClass(status)}>{status}</span>
                </div>
                <div className="rb-summary-rows">
                  <div className="rb-summary-row">
                    <span>Guest</span>
                    <strong>{name || '—'}</strong>
                  </div>
                  <div className="rb-summary-row">
                    <span>Email</span>
                    <strong>{email || '—'}</strong>
                  </div>
                  <div className="rb-summary-row">
                    <span>Contact</span>
                    <strong>{contact || '—'}</strong>
                  </div>
                  <div className="rb-summary-row">
                    <span>Move-in date</span>
                    <strong>{bookingdate || '—'}</strong>
                  </div>
                  <div className="rb-summary-row">
                    <span>Duration</span>
                    <strong>{duration ? formatDuration(duration) : '—'}</strong>
                  </div>
                  <div className="rb-summary-row rb-summary-total">
                    <span>Total amount</span>
                    <strong>{price !== '' ? formatPrice(price) : '—'}</strong>
                  </div>
                </div>
              </div>
            </aside>

            <section className="rb-card">
              <div className="rb-card-body">
                <h2 style={{ fontSize: 24, marginBottom: 6 }}>Update approval status</h2>
                <p style={{ margin: '0 0 24px', color: 'var(--ink-muted)', fontSize: 14 }}>
                  Changes take effect immediately in the guest&apos;s My Bookings view.
                </p>

                {error ? (
                  <div className="rb-alert rb-alert-error" role="alert">
                    {error}
                  </div>
                ) : null}

                <form onSubmit={updatebooking} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  <div className="rb-field">
                    <label className="rb-label" htmlFor="eb-status">Booking status</label>
                    <select
                      id="eb-status"
                      className="rb-select"
                      onChange={(e) => setStatus(e.target.value)}
                      value={status}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirm">Confirm</option>
                      <option value="Canceled">Cancel</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="rb-btn rb-btn-primary rb-btn-block"
                    disabled={loading}
                  >
                    {loading ? 'Updating...' : 'Update status'}
                  </button>
                </form>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Editbooking;
