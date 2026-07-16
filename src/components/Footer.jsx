import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <span className="footer-logo-icon">🏠</span>
            <span className="footer-logo-text">Smart Hostel</span>
          </div>

          <div className="footer-info">
            <p className="footer-description">
              A modern platform for seamless hostel living, payments, support, and management.
            </p>

            <div className="footer-actions">
              <nav className="footer-links" aria-label="Footer">
                <Link to="/" className="footer-link">About</Link>
                <Link to="/announcements" className="footer-link">Contact</Link>
                <Link to="/rooms" className="footer-link">Rooms</Link>
              </nav>

              <div className="footer-icons" aria-label="Support highlights">
                <span aria-label="Phone support">📞</span>
                <span aria-label="Email support">✉️</span>
                <span aria-label="Secure access">🔒</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} Smart Hostel Management System. All rights reserved.
          </p>
          <div className="footer-badges">
            <span>24/7 Support</span>
            <span>Secure Access</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
