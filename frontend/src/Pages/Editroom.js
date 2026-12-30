import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Adminheader from '../Common/Adminheader';
import { API_BASE_URL } from '../config';
import {
  formatPrice,
  getRoomImage,
  getStatusBadgeClass,
} from '../utils/roomMedia';

const Editroom = () => {
  const navigate = useNavigate();
  const params = useParams();
  const [rno, setRno] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [type, setType] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    const loadRoom = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/editroom/${params.id}`);
        const result = await response.json();
        if (!active) return;
        if (response.ok) {
          setRno(result.rno || '');
          setPrice(result.price ?? '');
          setType(result.type || '');
          setStatus(result.status || '');
          setImage(result.image || '');
        } else {
          setError(result.message || 'Failed to load room.');
        }
      } catch {
        if (active) setError('Unable to load room details.');
      }
    };
    loadRoom();
    return () => {
      active = false;
    };
  }, [params.id]);

  const convert = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setImage(reader.result);
    };
  };

  const updateroom = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/updateroom/${params.id}`, {
        method: 'PUT',
        body: JSON.stringify({ rno, price, image, type, status }),
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      });
      const result = await response.json();
      if (response.ok) {
        alert('Room Updated Successfully');
        navigate('/viewroom');
      } else {
        setError(result.message || 'Failed to update room.');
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
              <h1 className="rb-page-title">Edit Room {rno || '—'}</h1>
              <p className="rb-page-lead">
                Adjust pricing, occupancy type, availability, or upload a new photo.
              </p>
            </div>
            <Link to="/viewroom" className="rb-btn rb-btn-secondary rb-btn-sm">
              <i className="fa-solid fa-arrow-left" aria-hidden="true" />
              Back to rooms
            </Link>
          </div>

          <div className="rb-studio">
            <aside className="rb-card" style={{ overflow: 'hidden' }}>
              <div className="rb-preview-media">
                <img
                  src={getRoomImage({ _id: params.id, rno, type, image })}
                  alt={`Room ${rno}`}
                />
              </div>
              <div className="rb-card-body">
                <div className="rb-room-top">
                  <h2 className="rb-room-title">Room {rno || '—'}</h2>
                  {status ? <span className={getStatusBadgeClass(status)}>{status}</span> : null}
                </div>
                <div className="rb-summary-rows">
                  <div className="rb-summary-row">
                    <span>Type</span>
                    <strong>{type || '—'}</strong>
                  </div>
                  <div className="rb-summary-row">
                    <span>Monthly rate</span>
                    <strong>{price !== '' ? formatPrice(price) : '—'}</strong>
                  </div>
                </div>
              </div>
            </aside>

            <section className="rb-card">
              <div className="rb-card-body">
                {error ? (
                  <div className="rb-alert rb-alert-error" role="alert">
                    {error}
                  </div>
                ) : null}

                <form onSubmit={updateroom}>
                  <div className="rb-form-grid">
                    <div className="rb-field">
                      <label className="rb-label" htmlFor="edit-rno">Room number</label>
                      <input
                        id="edit-rno"
                        type="text"
                        className="rb-input"
                        onChange={(e) => setRno(e.target.value)}
                        value={rno}
                        required
                      />
                    </div>

                    <div className="rb-field">
                      <label className="rb-label" htmlFor="edit-price">Monthly price (₹)</label>
                      <input
                        id="edit-price"
                        type="number"
                        min="0"
                        className="rb-input"
                        onChange={(e) => setPrice(e.target.value)}
                        value={price}
                        required
                      />
                    </div>

                    <div className="rb-field">
                      <label className="rb-label" htmlFor="edit-type">Room type</label>
                      <select
                        id="edit-type"
                        className="rb-select"
                        onChange={(e) => setType(e.target.value)}
                        value={type}
                        required
                      >
                        <option value="" hidden>Select room type</option>
                        <option value="1 Person">1 Person</option>
                        <option value="2 Person">2 Person</option>
                        <option value="3 Person">3 Person</option>
                        <option value="4 Person">4 Person</option>
                      </select>
                    </div>

                    <div className="rb-field">
                      <label className="rb-label" htmlFor="edit-status">Status</label>
                      <select
                        id="edit-status"
                        className="rb-select"
                        onChange={(e) => setStatus(e.target.value)}
                        value={status}
                        required
                      >
                        <option value="" hidden>Select status</option>
                        <option value="Available">Available</option>
                        <option value="Not Available">Not Available</option>
                      </select>
                    </div>

                    <div className="rb-field rb-span-2">
                      <label className="rb-label" htmlFor="edit-img">Replace photo (optional)</label>
                      <input
                        id="edit-img"
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp"
                        onChange={convert}
                        className="rb-file"
                      />
                    </div>

                    <div className="rb-span-2" style={{ marginTop: 8 }}>
                      <button
                        type="submit"
                        className="rb-btn rb-btn-primary rb-btn-block"
                        disabled={loading}
                      >
                        {loading ? 'Saving changes...' : 'Update room'}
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

export default Editroom;
