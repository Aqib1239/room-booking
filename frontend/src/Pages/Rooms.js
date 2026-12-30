import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Userheader from '../Common/Userheader';
import { API_BASE_URL } from '../config';
import { formatPrice, getRoomImage, getStatusBadgeClass } from '../utils/roomMedia';

const TYPE_FILTERS = ['All', '1 Person', '2 Person', '3 Person', '4 Person'];

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [availableOnly, setAvailableOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadRooms = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/getroom`);
      const data = await response.json();
      if (response.ok && Array.isArray(data)) {
        setRooms(data);
      } else {
        setError('Unable to load rooms right now.');
      }
    } catch {
      setError('Unable to connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRooms();
  }, []);

  const searchroom = async (e) => {
    const val = e.target.value;
    setQuery(val);
    const key = val.trim();
    if (!key) {
      loadRooms();
      return;
    }
    try {
      const response = await fetch(`${API_BASE_URL}/searchroom/${encodeURIComponent(key)}`);
      const result = await response.json();
      if (response.ok && Array.isArray(result)) {
        setRooms(result);
        setError('');
      }
    } catch {
      setError('Search failed. Please try again.');
    }
  };

  const filteredRooms = useMemo(() => {
    return rooms.filter((item) => {
      if (typeFilter !== 'All' && item.type !== typeFilter) return false;
      if (availableOnly && item.status !== 'Available') return false;
      return true;
    });
  }, [rooms, typeFilter, availableOnly]);

  return (
    <div>
      <Userheader />
      <main className="rb-page">
        <div className="rb-container rb-enter">
          <div className="rb-page-head">
            <div>
              <h1 className="rb-page-title">Available rooms</h1>
              <p className="rb-page-lead">
                Browse furnished monthly residences from solo studios to four-person suites.
              </p>
            </div>
            <span className="rb-num" style={{ fontSize: 14, color: 'var(--ink-muted)' }}>
              {filteredRooms.length} {filteredRooms.length === 1 ? 'room' : 'rooms'} shown
            </span>
          </div>

          {error ? (
            <div className="rb-alert rb-alert-error" role="alert">
              {error}
            </div>
          ) : null}

          <div className="rb-toolbar">
            <div className="rb-search-wrap">
              <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
              <input
                type="search"
                className="rb-input"
                placeholder="Search by room number, type, or status"
                value={query}
                onChange={searchroom}
                aria-label="Search rooms"
              />
            </div>

            <div className="rb-filter-group" role="group" aria-label="Filter rooms">
              {TYPE_FILTERS.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`rb-chip${typeFilter === t ? ' active' : ''}`}
                  onClick={() => setTypeFilter(t)}
                >
                  {t}
                </button>
              ))}
              <button
                type="button"
                className={`rb-chip${availableOnly ? ' active' : ''}`}
                onClick={() => setAvailableOnly((v) => !v)}
              >
                Available only
              </button>
            </div>
          </div>

          {loading ? (
            <div className="rb-empty">
              <h3>Loading rooms</h3>
              <p>Fetching current room availability from the residence.</p>
            </div>
          ) : filteredRooms.length > 0 ? (
            <div className="rb-room-grid">
              {filteredRooms.map((item) => (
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
                      <span>
                        <i className="fa-regular fa-calendar" aria-hidden="true" />
                        1–12 months
                      </span>
                    </div>

                    <div className="rb-room-actions">
                      {item.status === 'Available' ? (
                        <Link to={`/booknow/${item._id}`} className="rb-btn rb-btn-primary">
                          Book now
                        </Link>
                      ) : (
                        <button type="button" className="rb-btn rb-btn-secondary" disabled>
                          Not available
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rb-empty">
              <h3>No matching rooms</h3>
              <p>Try clearing your search or selecting a different capacity filter.</p>
              <button
                type="button"
                className="rb-btn rb-btn-secondary"
                onClick={() => {
                  setQuery('');
                  setTypeFilter('All');
                  setAvailableOnly(false);
                  loadRooms();
                }}
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Rooms;
