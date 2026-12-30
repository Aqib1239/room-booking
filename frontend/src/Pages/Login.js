import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../Common/Header';
import Footer from '../Common/Footer';
import { API_BASE_URL } from '../config';
import { PROPERTY_IMAGES } from '../utils/roomMedia';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const login = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        body: JSON.stringify({ email, password }),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const result = await response.json();
      if (response.ok && result.email) {
        localStorage.setItem('user', JSON.stringify(result));
        navigate('/userhome');
      } else {
        setError(result.message || 'Email and password do not match.');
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
            src={PROPERTY_IMAGES.lounge}
            alt="Sunlit guest lounge inside the residence"
          />
          <div className="rb-split-caption">
            <h2>Return to your stays</h2>
            <p>
              Sign in to browse open rooms, request a monthly booking, or check
              updates on your reservations.
            </p>
          </div>
        </div>

        <div className="rb-split-panel">
          <div className="rb-auth-box rb-enter">
            <h1 className="rb-auth-title">Guest sign in</h1>
            <p className="rb-auth-sub">Enter the email and password for your account.</p>

            {error ? (
              <div className="rb-alert rb-alert-error" role="alert">
                {error}
              </div>
            ) : null}

            <form onSubmit={login} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="rb-field">
                <label className="rb-label" htmlFor="login-email">Email</label>
                <input
                  id="login-email"
                  type="email"
                  name="email"
                  className="rb-input"
                  placeholder="you@example.com"
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="rb-field">
                <label className="rb-label" htmlFor="login-password">Password</label>
                <input
                  id="login-password"
                  type="password"
                  name="pswd"
                  className="rb-input"
                  placeholder="Enter your password"
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  autoComplete="current-password"
                  required
                />
              </div>

              <button type="submit" className="rb-btn rb-btn-primary rb-btn-block" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </form>

            <p className="rb-auth-footer">
              New here? <Link to="/signup">Create a guest account</Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Login;
