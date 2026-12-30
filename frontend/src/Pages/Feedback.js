import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Userheader from '../Common/Userheader';
import { API_BASE_URL } from '../config';
import { getRoomImageByType } from '../utils/roomMedia';

const Feedback = () => {
  const navigate = useNavigate();
  let initialUser = null;
  try {
    initialUser = JSON.parse(localStorage.getItem('user') || 'null');
  } catch {
    initialUser = null;
  }

  const [name, setName] = useState(initialUser?.name || '');
  const [email, setEmail] = useState(initialUser?.email || '');
  const [contact, setContact] = useState(initialUser?.contact ?? '');
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submitfeedback = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/feedback`, {
        method: 'POST',
        body: JSON.stringify({ name, email, contact, feedback }),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const result = await response.json();
      if (response.ok && result) {
        alert('Feedback Submitted Successfully');
        navigate('/userhome');
      } else {
        setError(result.message || 'Could not submit feedback.');
      }
    } catch {
      setError('Unable to connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Userheader />
      <main className="rb-split">
        <div className="rb-split-media">
          <img
            src={getRoomImageByType('1 Person')}
            alt="Sunlit single studio room with desk and sheer curtains"
          />
          <div className="rb-split-caption">
            <h2>Share your experience</h2>
            <p>
              Tell the residence team what worked well or what we can improve
              for future stays.
            </p>
          </div>
        </div>

        <div className="rb-split-panel">
          <div className="rb-auth-box rb-auth-box-wide rb-enter">
            <h1 className="rb-auth-title">Guest feedback</h1>
            <p className="rb-auth-sub">Your message goes directly to the administration console.</p>

            {error ? (
              <div className="rb-alert rb-alert-error" role="alert">
                {error}
              </div>
            ) : null}

            <form onSubmit={submitfeedback}>
              <div className="rb-form-grid">
                <div className="rb-field rb-span-2">
                  <label className="rb-label" htmlFor="fb-name">Name</label>
                  <input
                    id="fb-name"
                    type="text"
                    className="rb-input"
                    placeholder="Enter your name"
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    required
                  />
                </div>

                <div className="rb-field">
                  <label className="rb-label" htmlFor="fb-email">Email</label>
                  <input
                    id="fb-email"
                    type="email"
                    className="rb-input"
                    placeholder="Enter your email"
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                    required
                  />
                </div>

                <div className="rb-field">
                  <label className="rb-label" htmlFor="fb-contact">Contact number</label>
                  <input
                    id="fb-contact"
                    type="tel"
                    inputMode="numeric"
                    className="rb-input"
                    placeholder="Phone number"
                    onChange={(e) => setContact(e.target.value)}
                    value={contact}
                    required
                  />
                </div>

                <div className="rb-field rb-span-2">
                  <label className="rb-label" htmlFor="fb-note">Feedback</label>
                  <textarea
                    id="fb-note"
                    className="rb-textarea"
                    placeholder="Share your thoughts about the rooms or booking flow"
                    onChange={(e) => setFeedback(e.target.value)}
                    value={feedback}
                    required
                  />
                </div>

                <div className="rb-span-2" style={{ marginTop: 4 }}>
                  <button
                    type="submit"
                    className="rb-btn rb-btn-primary rb-btn-block"
                    disabled={loading}
                  >
                    {loading ? 'Submitting...' : 'Submit feedback'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Feedback;
