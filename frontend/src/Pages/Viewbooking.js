import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Adminheader from '../Common/Adminheader';
import { API_BASE_URL } from '../config';
import {
  formatDuration,
  formatPrice,
  getRoomImage,
  getStatusBadgeClass,
} from '../utils/roomMedia';

const Viewbooking = () => {
  const [data, setData] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const bookingdata = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/bookings`);
      const result = await response.json();
      if (response.ok && Array.isArray(result)) {
        setData(result);
      } else {
        setError('Unable to load bookings.');
      }
    } catch {
      setError('Unable to connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    bookingdata();
  }, []);

  const delbooking = async (id) => {
    if (!window.confirm('Are you sure?')) {
      return;
    }
    try {
      const response = await fetch(`${API_BASE_URL}/deletebooking/${id}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      if (response.ok && result) {
        bookingdata();
      } else {
        setError(result.message || 'Failed to delete booking.');
      }
    } catch {
      setError('Unable to delete booking.');
    }
  };

  const searchbooking = async (e) => {
    const val = e.target.value;
    setQuery(val);
    const key = val.trim();
    if (!key) {
      bookingdata();
      return;
    }
    try {
      const response = await fetch(
        `${API_BASE_URL}/searchbooking/${encodeURIComponent(key)}`
      );
      const result = await response.json();
      if (response.ok && Array.isArray(result)) {
        setData(result);
        setError('');
      }
    } catch {
      setError('Search failed. Please try again.');
    }
  };

  return (
    <div>
      <Adminheader />
      <main className="rb-page">
        <div className="rb-container rb-enter">
          <div className="rb-page-head">
            <div>
              <h1 className="rb-page-title">Bookings</h1>
              <p className="rb-page-lead">
                Search guest reservations and update status between Pending, Confirm, and Canceled.
              </p>
            </div>
            <span className="rb-num" style={{ fontSize: 14, color: 'var(--ink-muted)' }}>
              {data.length} {data.length === 1 ? 'booking' : 'bookings'}
            </span>
          </div>

          {error ? (
            <div className="rb-alert rb-alert-error" role="alert">
              {error}
            </div>
          ) : null}

          <div className="rb-toolbar">
            <div className="rb-search-wrap" style={{ maxWidth: 460 }}>
              <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
              <input
                type="search"
                className="rb-input"
                placeholder="Search by email, name, room number, or date"
                value={query}
                onChange={searchbooking}
                aria-label="Search bookings"
              />
            </div>
          </div>

          {loading ? (
            <div className="rb-empty">
              <h3>Loading bookings</h3>
              <p>Fetching guest reservation requests.</p>
            </div>
          ) : data.length > 0 ? (
            <div className="rb-table-card">
              <div className="rb-table-scroll">
                <table className="rb-table">
                  <thead>
                    <tr>
                      <th>Room</th>
                      <th>Guest</th>
                      <th>Contact</th>
                      <th>Duration</th>
                      <th>Move-in</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((item) => (
                      <tr key={item._id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <img
                              src={getRoomImage({ rno: item.roomno, type: item.type })}
                              alt={`Room ${item.roomno}`}
                              className="rb-table-thumb"
                            />
                            <div>
                              <div style={{ fontWeight: 500 }}>Room {item.roomno}</div>
                              <div className="rb-table-cell-sub">{item.type}</div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div>{item.name}</div>
                          <div className="rb-table-cell-sub">{item.email}</div>
                        </td>
                        <td className="rb-num">{item.contact}</td>
                        <td>{formatDuration(item.duration)}</td>
                        <td className="rb-num">{item.bookingdate}</td>
                        <td className="rb-num" style={{ fontWeight: 600 }}>
                          {formatPrice(item.price)}
                        </td>
                        <td>
                          <span className={getStatusBadgeClass(item.status)}>{item.status}</span>
                        </td>
                        <td>
                          <div className="rb-actions-cell">
                            <Link
                              to={`/editbooking/${item._id}`}
                              className="rb-btn rb-btn-secondary rb-btn-sm"
                              title="Edit booking"
                            >
                              Update
                            </Link>
                            <button
                              type="button"
                              onClick={() => delbooking(item._id)}
                              className="rb-btn rb-btn-danger rb-btn-sm"
                              title="Delete booking"
                              aria-label="Delete booking"
                            >
                              <i className="fa-solid fa-trash" aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="rb-empty">
              <h3>No booking found</h3>
              <p>Try clearing your search, or check back when guests send new requests.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Viewbooking;
