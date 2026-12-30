import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../Common/Header';
import Footer from '../Common/Footer';
import { API_BASE_URL } from '../config';
import { PROPERTY_IMAGES } from '../utils/roomMedia';

const Adminlogin = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const login = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/adminlogin`, {
        method: 'POST',
        body: JSON.stringify({ username, password }),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const result = await response.json();
      if (response.ok && result.username) {
        localStorage.setItem('admin', JSON.stringify(result));
        navigate('/adminhome');
      } else {
        setError(result.message || 'Invalid username or password.');
      }
    } catch {
      setError('Unable to reach the server. Please try again in a moment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Header />
      <main className="rb-split">
        <div className="rb-split-media">
          <img
            src={PROPERTY_IMAGES.hero}
            alt="Residence courtyard exterior at morning light"
          />
          <div className="rb-split-caption">
            <h2>Residence administration</h2>
            <p>
              Manage room inventory, confirm guest bookings, review users, and
              read resident feedback from one console.
            </p>
          </div>
        </div>

        <div className="rb-split-panel">
          <div className="rb-auth-box rb-enter">
            <h1 className="rb-auth-title">Admin sign in</h1>
            <p className="rb-auth-sub">Restricted to authorized residence administrators.</p>

            {error ? (
              <div className="rb-alert rb-alert-error" role="alert">
                {error}
              </div>
            ) : null}

            <form onSubmit={login} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="rb-field">
                <label className="rb-label" htmlFor="admin-username">Username</label>
                <input
                  id="admin-username"
                  type="text"
                  name="username"
                  className="rb-input"
                  placeholder="Enter admin username"
                  onChange={(e) => setUsername(e.target.value)}
                  value={username}
                  autoComplete="username"
                  required
                />
              </div>

              <div className="rb-field">
                <label className="rb-label" htmlFor="admin-password">Password</label>
                <input
                  id="admin-password"
                  type="password"
                  name="pswd"
                  className="rb-input"
                  placeholder="Enter admin password"
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  autoComplete="current-password"
                  required
                />
              </div>

              <button type="submit" className="rb-btn rb-btn-primary rb-btn-block" disabled={loading}>
                {loading ? 'Signing in...' : 'Open console'}
              </button>
            </form>

            <p className="rb-auth-footer">
              Looking for a room? <Link to="/login">Go to guest sign in</Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Adminlogin;
