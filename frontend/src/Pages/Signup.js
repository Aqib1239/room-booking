import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../Common/Header';
import Footer from '../Common/Footer';
import { API_BASE_URL } from '../config';
import { getRoomImageByType } from '../utils/roomMedia';

const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [contact, setContact] = useState('');
  const [gender, setGender] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const register = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/signup`, {
        method: 'POST',
        body: JSON.stringify({ name, email, contact, gender, password, address }),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const result = await response.json();
      if (response.ok) {
        alert('Signup Successful');
        navigate('/login');
      } else {
        setError(result.message || 'Could not create account. Please review your details.');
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
            src={getRoomImageByType('2 Person')}
            alt="Sunlit double room with linen bedding and walnut headboard"
          />
          <div className="rb-split-caption">
            <h2>Start your stay</h2>
            <p>
              Register once to browse live room availability, calculate total
              rates by duration, and manage your booking requests.
            </p>
          </div>
        </div>

        <div className="rb-split-panel">
          <div className="rb-auth-box rb-auth-box-wide rb-enter">
            <h1 className="rb-auth-title">Create guest account</h1>
            <p className="rb-auth-sub">All fields are used to prefill your booking requests.</p>

            {error ? (
              <div className="rb-alert rb-alert-error" role="alert">
                {error}
              </div>
            ) : null}

            <form onSubmit={register}>
              <div className="rb-form-grid">
                <div className="rb-field rb-span-2">
                  <label className="rb-label" htmlFor="signup-name">Full name</label>
                  <input
                    id="signup-name"
                    type="text"
                    className="rb-input"
                    placeholder="Enter your full name"
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    required
                  />
                </div>

                <div className="rb-field">
                  <label className="rb-label" htmlFor="signup-email">Email</label>
                  <input
                    id="signup-email"
                    type="email"
                    className="rb-input"
                    placeholder="you@example.com"
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                    required
                  />
                </div>

                <div className="rb-field">
                  <label className="rb-label" htmlFor="signup-contact">Contact number</label>
                  <input
                    id="signup-contact"
                    type="tel"
                    inputMode="numeric"
                    className="rb-input"
                    placeholder="Phone number"
                    onChange={(e) => setContact(e.target.value)}
                    value={contact}
                    required
                  />
                </div>

                <div className="rb-field">
                  <label className="rb-label" htmlFor="signup-gender">Gender</label>
                  <select
                    id="signup-gender"
                    className="rb-select"
                    onChange={(e) => setGender(e.target.value)}
                    value={gender}
                    required
                  >
                    <option value="" hidden>Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <div className="rb-field">
                  <label className="rb-label" htmlFor="signup-password">Password</label>
                  <input
                    id="signup-password"
                    type="password"
                    className="rb-input"
                    placeholder="Create a password"
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                    required
                  />
                </div>

                <div className="rb-field rb-span-2">
                  <label className="rb-label" htmlFor="signup-address">Address</label>
                  <input
                    id="signup-address"
                    type="text"
                    className="rb-input"
                    placeholder="Street, city"
                    onChange={(e) => setAddress(e.target.value)}
                    value={address}
                    required
                  />
                </div>

                <div className="rb-span-2" style={{ marginTop: 4 }}>
                  <button
                    className="rb-btn rb-btn-primary rb-btn-block"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? 'Creating account...' : 'Create account'}
                  </button>
                </div>
              </div>
            </form>

            <p className="rb-auth-footer">
              Already registered? <Link to="/login">Sign in</Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Signup;
