import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Userheader from '../Common/Userheader';
import { API_BASE_URL } from '../config';
import {
  formatDuration,
  formatPrice,
  getRoomImage,
  getStatusBadgeClass,
} from '../utils/roomMedia';

const Mybooking = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    let user = null;
    try {
      user = JSON.parse(localStorage.getItem('user') || 'null');
    } catch {
      user = null;
    }
    if (!user || !user.email) {
      setLoading(false);
      return undefined;
    }

    const bookingdata = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/userbooking/${encodeURIComponent(user.email)}`
        );
        const result = await response.json();
        if (active && response.ok && Array.isArray(result)) {
          setData(result);
        } else if (active) {
          setError('Unable to load your bookings.');
        }
      } catch {
        if (active) setError('Unable to connect to the server.');
      } finally {
        if (active) setLoading(false);
      }
    };

    bookingdata();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <Userheader />
      <main className="rb-page">
        <div className="rb-container rb-enter">
          <div className="rb-page-head">
            <div>
              <h1 className="rb-page-title">My bookings</h1>
              <p className="rb-page-lead">
                Track every room reservation request and its current approval status.
              </p>
            </div>
            <Link to="/rooms" className="rb-btn rb-btn-primary rb-btn-sm">
              Browse rooms
            </Link>
          </div>

          {error ? (
            <div className="rb-alert rb-alert-error" role="alert">
              {error}
            </div>
          ) : null}

          {loading ? (
            <div className="rb-empty">
              <h3>Loading bookings</h3>
              <p>Fetching your reservation history.</p>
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
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="rb-empty">
              <h3>No bookings yet</h3>
              <p>Browse our furnished rooms to send your first reservation request.</p>
              <Link to="/rooms" className="rb-btn rb-btn-primary">
                Explore rooms
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Mybooking;
