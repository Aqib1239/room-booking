import { useEffect, useState } from 'react';
import Adminheader from '../Common/Adminheader';
import { API_BASE_URL } from '../config';
import { getInitials } from '../utils/roomMedia';

const Viewfeedback = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const feedbackdata = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/viewfeedback`);
      const result = await response.json();
      if (response.ok && Array.isArray(result)) {
        setData(result);
      } else {
        setError('Unable to load feedback.');
      }
    } catch {
      setError('Unable to connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    feedbackdata();
  }, []);

  const delfeedback = async (id) => {
    if (!window.confirm('Are you sure you want to delete this feedback?')) {
      return;
    }
    try {
      const response = await fetch(`${API_BASE_URL}/deletefeedback/${id}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      if (response.ok && result) {
        feedbackdata();
      } else {
        setError(result.message || 'Failed to delete feedback.');
      }
    } catch {
      setError('Unable to delete feedback.');
    }
  };

  return (
    <div>
      <Adminheader />
      <main className="rb-page">
        <div className="rb-container rb-enter">
          <div className="rb-page-head">
            <div>
              <h1 className="rb-page-title">Guest feedback</h1>
              <p className="rb-page-lead">
                Notes submitted by residents from the feedback portal.
              </p>
            </div>
            <span className="rb-num" style={{ fontSize: 14, color: 'var(--ink-muted)' }}>
              {data.length} {data.length === 1 ? 'note' : 'notes'}
            </span>
          </div>

          {error ? (
            <div className="rb-alert rb-alert-error" role="alert">
              {error}
            </div>
          ) : null}

          {loading ? (
            <div className="rb-empty">
              <h3>Loading feedback</h3>
              <p>Fetching guest notes.</p>
            </div>
          ) : data.length > 0 ? (
            <div className="rb-room-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}>
              {data.map((item) => (
                <article className="rb-card" key={item._id}>
                  <div className="rb-card-body" style={{ display: 'flex', flexDirection: 'column', gap: 16, height: '100%' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span className="rb-avatar" aria-hidden="true">
                        {getInitials(item.name)}
                      </span>
                      <div>
                        <div style={{ fontWeight: 600 }}>{item.name}</div>
                        <div className="rb-table-cell-sub">{item.email}</div>
                      </div>
                    </div>

                    <p style={{ margin: 0, color: 'var(--ink-2)', fontSize: 14, lineHeight: 1.6, flex: 1 }}>
                      {item.feedback}
                    </p>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 12, borderTop: '1px solid var(--border)' }}>
                      <span className="rb-table-cell-sub rb-num">{item.contact}</span>
                      <button
                        type="button"
                        className="rb-btn rb-btn-danger rb-btn-sm"
                        onClick={() => delfeedback(item._id)}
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
              <h3>No feedback yet</h3>
              <p>Guest messages submitted from the feedback page will appear here.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Viewfeedback;
