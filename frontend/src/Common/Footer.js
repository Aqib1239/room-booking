import { Link } from 'react-router-dom';
import BrandMark from './BrandMark';

const Footer = () => {
  return (
    <footer id="footer" className="rb-footer">
      <div className="rb-container">
        <div className="rb-footer-grid">
          <div>
            <BrandMark light />
            <p className="rb-footer-desc">
              Furnished private and shared rooms for monthly stays. Check live room
              availability, preview rates by stay length, and follow every booking
              request from pending to confirmed.
            </p>
          </div>

          <div>
            <h3>Navigate</h3>
            <ul className="rb-footer-links">
              <li><Link to="/">Home</Link></li>
              <li><a href="/#residence">Residence</a></li>
              <li><a href="/#rooms-preview">Rooms</a></li>
              <li><Link to="/signup">Create account</Link></li>
            </ul>
          </div>

          <div>
            <h3>Portals</h3>
            <ul className="rb-footer-links">
              <li><Link to="/login">Guest sign in</Link></li>
              <li><Link to="/rooms">Browse rooms</Link></li>
              <li><Link to="/mybooking">My bookings</Link></li>
              <li><Link to="/adminlogin">Admin console</Link></li>
            </ul>
          </div>
        </div>

        <div className="rb-footer-bottom">
          <span>© {new Date().getFullYear()} Room Booking</span>
          <span>1, 3, 6 &amp; 12 month flexible stays</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
