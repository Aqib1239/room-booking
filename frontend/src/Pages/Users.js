import { useEffect, useState } from 'react';
import Adminheader from '../Common/Adminheader';
import { API_BASE_URL } from '../config';
import { getInitials } from '../utils/roomMedia';

const Users = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const users = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/viewusers`);
      const result = await response.json();
      if (response.ok && Array.isArray(result)) {
        setData(result);
      } else {
        setError('Unable to load users.');
      }
    } catch {
      setError('Unable to connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    users();
  }, []);

  const deluser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }
    try {
      const response = await fetch(`${API_BASE_URL}/deleteuser/${id}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      if (response.ok && result) {
        users();
      } else {
        setError(result.message || 'Failed to delete user.');
      }
    } catch {
      setError('Unable to delete user.');
    }
  };

  return (
    <div>
      <Adminheader />
      <main className="rb-page">
        <div className="rb-container rb-enter">
          <div className="rb-page-head">
            <div>
              <h1 className="rb-page-title">Registered users</h1>
              <p className="rb-page-lead">
                View guest accounts enrolled in Room Booking.
              </p>
            </div>
            <span className="rb-num" style={{ fontSize: 14, color: 'var(--ink-muted)' }}>
              {data.length} {data.length === 1 ? 'user' : 'users'}
            </span>
          </div>

          {error ? (
            <div className="rb-alert rb-alert-error" role="alert">
              {error}
            </div>
          ) : null}

          {loading ? (
            <div className="rb-empty">
              <h3>Loading users</h3>
              <p>Fetching guest directory.</p>
            </div>
          ) : data.length > 0 ? (
            <div className="rb-table-card">
              <div className="rb-table-scroll">
                <table className="rb-table">
                  <thead>
                    <tr>
                      <th>Guest</th>
                      <th>Contact</th>
                      <th>Gender</th>
                      <th>Address</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((item) => (
                      <tr key={item._id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <span className="rb-avatar" aria-hidden="true">
                              {getInitials(item.name)}
                            </span>
                            <div>
                              <div style={{ fontWeight: 500 }}>{item.name}</div>
                              <div className="rb-table-cell-sub">{item.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="rb-num">{item.contact}</td>
                        <td>{item.gender}</td>
                        <td>{item.address}</td>
                        <td>
                          <button
                            type="button"
                            className="rb-btn rb-btn-danger rb-btn-sm"
                            onClick={() => deluser(item._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="rb-empty">
              <h3>No users registered yet</h3>
              <p>Guest accounts will appear here after signup.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Users;
