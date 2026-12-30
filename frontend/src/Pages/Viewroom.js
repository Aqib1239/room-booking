import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Adminheader from '../Common/Adminheader';
import { API_BASE_URL } from '../config';
import { formatPrice, getRoomImage, getStatusBadgeClass } from '../utils/roomMedia';

const Viewroom = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const roomdata = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/getroom`);
      const data = await response.json();
      if (response.ok && Array.isArray(data)) {
        setRooms(data);
      } else {
        setError('Unable to load rooms.');
      }
    } catch {
      setError('Unable to connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    roomdata();
  }, []);

  const deleteroom = async (id) => {
    if (!window.confirm('Are you sure you want to delete this room?')) {
      return;
    }
    try {
      const response = await fetch(`${API_BASE_URL}/deleteroom/${id}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      if (response.ok && result) {
        roomdata();
      } else {
        setError(result.message || 'Failed to delete room.');
      }
    } catch {
      setError('Unable to delete room.');
    }
  };

  return (
    <div>
      <Adminheader />
      <main className="rb-page">
        <div className="rb-container rb-enter">
          <div className="rb-page-head">
            <div>
              <h1 className="rb-page-title">Manage rooms</h1>
              <p className="rb-page-lead">
                Review room cards, adjust pricing or status, and add new listings.
              </p>
            </div>
            <Link to="/addroom" className="rb-btn rb-btn-primary rb-btn-sm">
              <i className="fa-solid fa-plus" aria-hidden="true" />
              Add room
            </Link>
          </div>

          {error ? (
            <div className="rb-alert rb-alert-error" role="alert">
              {error}
            </div>
          ) : null}

          {loading ? (
            <div className="rb-empty">
              <h3>Loading rooms</h3>
              <p>Fetching room inventory.</p>
            </div>
          ) : rooms.length > 0 ? (
            <div className="rb-room-grid">
              {rooms.map((item) => (
                <article className="rb-room-card" key={item._id}>
                  <div className="rb-room-media">
                    <img
                      src={getRoomImage(item)}
                      alt={`Room ${item.rno}, ${item.type}`}
                    />
                    <span className={`${getStatusBadgeClass(item.status)} rb-room-status-float`}>
                      {item.status}
                    </span>
                  </div>

                  <div className="rb-room-content">
                    <div className="rb-room-top">
                      <h2 className="rb-room-title">Room {item.rno}</h2>
                      <div className="rb-room-price">
                        {formatPrice(item.price)}
                        <span> / mo</span>
                      </div>
                    </div>

                    <div className="rb-room-meta">
                      <span>
                        <i className="fa-regular fa-user" aria-hidden="true" />
                        {item.type}
                      </span>
                    </div>

                    <div className="rb-room-actions">
                      <Link to={`/editroom/${item._id}`} className="rb-btn rb-btn-secondary rb-btn-sm">
                        Edit
                      </Link>
                      <button
                        type="button"
                        className="rb-btn rb-btn-danger rb-btn-sm"
                        onClick={() => deleteroom(item._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rb-empty">
              <h3>No rooms found</h3>
              <p>Add your first furnished room to start accepting bookings.</p>
              <Link to="/addroom" className="rb-btn rb-btn-primary">
                Add room
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Viewroom;
