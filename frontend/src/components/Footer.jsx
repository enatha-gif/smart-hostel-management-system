import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div>
            <div className="footer-brand">
              <span className="footer-logo-icon">🏠</span>
              <span className="footer-logo-text">Smart Hostel</span>
            </div>
            <p className="footer-description">
              A modern platform for seamless hostel living, payments, support, and announcements.
            </p>
          </div>

          <div className="footer-section">
            <h4>Navigation</h4>
            <nav className="footer-links" aria-label="Footer navigation">
              <Link to="/" className="footer-link">Home</Link>
              <Link to="/rooms" className="footer-link">Rooms</Link>
              <Link to="/announcements" className="footer-link">Announcements</Link>
            </nav>
          </div>

          <div className="footer-section">
            <h4>Support</h4>
            <p className="footer-contact">Need help? Reach us by email or check your portal for support updates.</p>
            <div className="footer-badges">
              <span>24/7 Support</span>
              <span>Secure access</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-note">
            © {new Date().getFullYear()} Smart Hostel Management System. All rights reserved.
          </p>
          <p className="footer-note">Designed for student living, payments, and campus communication.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
