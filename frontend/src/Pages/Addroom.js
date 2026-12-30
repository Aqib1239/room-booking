import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Adminheader from '../Common/Adminheader';
import { API_BASE_URL } from '../config';
import {
  formatPrice,
  getRoomImageByType,
  getStatusBadgeClass,
  isRealUploadedPhoto,
} from '../utils/roomMedia';

const Addroom = () => {
  const navigate = useNavigate();
  const [rno, setRno] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [type, setType] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const convert = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setImage(reader.result);
    };
  };

  const addroom = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/addroom`, {
        method: 'POST',
        body: JSON.stringify({ rno, price, image, type, status }),
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      });
      const result = await response.json();
      if (response.ok) {
        alert('Room Added Successfully');
        navigate('/viewroom');
      } else {
        setError(result.message || 'Failed to add room.');
      }
    } catch {
      setError('Unable to connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const previewSrc = isRealUploadedPhoto(image) ? image : getRoomImageByType(type);

  return (
    <div>
      <Adminheader />
      <main className="rb-page">
        <div className="rb-container rb-enter">
          <div className="rb-page-head">
            <div>
              <h1 className="rb-page-title">Add new room</h1>
              <p className="rb-page-lead">
                Upload a custom photo or leave it blank to use the curated room image for its type.
              </p>
            </div>
            <Link to="/viewroom" className="rb-btn rb-btn-secondary rb-btn-sm">
              View rooms
            </Link>
          </div>

          <div className="rb-studio">
            <aside className="rb-card" style={{ overflow: 'hidden' }}>
              <div className="rb-preview-media">
                <img src={previewSrc} alt="Room preview" />
              </div>
              <div className="rb-card-body">
                <div className="rb-room-top">
                  <h2 className="rb-room-title">Room {rno || '—'}</h2>
                  {status ? <span className={getStatusBadgeClass(status)}>{status}</span> : null}
                </div>
                <div className="rb-summary-rows">
                  <div className="rb-summary-row">
                    <span>Type</span>
                    <strong>{type || 'Not selected'}</strong>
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

                <form onSubmit={addroom}>
                  <div className="rb-form-grid">
                    <div className="rb-field">
                      <label className="rb-label" htmlFor="add-rno">Room number</label>
                      <input
                        id="add-rno"
                        type="text"
                        placeholder="e.g. 401"
                        className="rb-input"
                        onChange={(e) => setRno(e.target.value)}
                        value={rno}
                        required
                      />
                    </div>

                    <div className="rb-field">
                      <label className="rb-label" htmlFor="add-price">Monthly price (₹)</label>
                      <input
                        id="add-price"
                        type="number"
                        min="0"
                        placeholder="e.g. 8500"
                        className="rb-input"
                        onChange={(e) => setPrice(e.target.value)}
                        value={price}
                        required
                      />
                    </div>

                    <div className="rb-field">
                      <label className="rb-label" htmlFor="add-type">Room type</label>
                      <select
                        id="add-type"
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
                      <label className="rb-label" htmlFor="add-status">Status</label>
                      <select
                        id="add-status"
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
                      <label className="rb-label" htmlFor="add-img">Custom room photo (optional)</label>
                      <input
                        id="add-img"
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp"
                        className="rb-file"
                        onChange={convert}
                      />
                    </div>

                    <div className="rb-span-2" style={{ marginTop: 8 }}>
                      <button
                        type="submit"
                        className="rb-btn rb-btn-primary rb-btn-block"
                        disabled={loading}
                      >
                        {loading ? 'Adding room...' : 'Add room'}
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

export default Addroom;
