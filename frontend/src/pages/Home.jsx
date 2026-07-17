import { Link } from 'react-router-dom'
import './Home.css'

const highlightCards = [
  {
    title: 'Comfortable Rooms',
    subtitle: 'Choose private beds, shared suites, and premium hostel spaces with fast booking.',
    image: '/hostel-room.jpg',
    accent: '#2563eb',
  },
  {
    title: 'Smart Payments',
    subtitle: 'Track payments, upload receipts, and manage fees in a secure student dashboard.',
    image: '/hostel-payment.jpg',
    accent: '#16a34a',
  },
  {
    title: 'Real-time Support',
    subtitle: 'Submit maintenance requests, receive announcements, and stay connected with staff.',
    image: '/hostel-support.jpg',
    accent: '#f97316',
  },
]

function Home() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-hero-background"></div>
        <div className="home-hero-copy">
          <div className="home-hero-badge">
            <span>🏨</span>
            <span>Smart hostel portal</span>
          </div>

          <h1>Login or create an account to manage your hostel stay</h1>

          <p>
            Access room booking, secure payment tracking, help requests, and announcements in one polished student
            portal.
          </p>

          <div className="home-hero-actions">
            <Link to="/login" className="home-btn home-btn-primary">Login</Link>
            <Link to="/register" className="home-btn home-btn-secondary">Create account</Link>
          </div>

          <div className="home-hero-features">
            <div>
              <strong>Secure</strong>
              <span>Protected student access.</span>
            </div>
            <div>
              <strong>Simple</strong>
              <span>One account for all hostel tools.</span>
            </div>
            <div>
              <strong>Fast</strong>
              <span>Register in under a minute.</span>
            </div>
          </div>
        </div>

        <div className="home-hero-visual" aria-hidden="true">
          <div className="home-building-card">
            <div className="home-building-head">
              <div className="home-building-icon">🛏️</div>
              <div>
                <p>Featured hostel</p>
                <h3>Sunrise Residence</h3>
              </div>
            </div>

            <p className="home-building-copy">
              Login to see room availability, payment status, and the latest hostel announcements.
            </p>

            <div className="home-building-meta">
              <div>
                <strong>28</strong>
                <span>rooms ready</span>
              </div>
              <div>
                <strong>12</strong>
                <span>current notices</span>
              </div>
              <div>
                <strong>98%</strong>
                <span>student satisfaction</span>
              </div>
            </div>
          </div>

          <div className="home-visual-badge">
            <span>Best-rated hostel</span>
            <strong>4.9/5 student score</strong>
          </div>
        </div>
      </section>

      <section className="home-highlights-section">
        <div className="home-section-intro">
          <p className="section-label">Highlights</p>
          <h2>Animated hostel features with image previews</h2>
          <p>
            Explore the core features in grouped cards with subtle motion and bright images for a modern homepage feel.
          </p>
        </div>

        <div className="home-highlights-grid">
          {highlightCards.map((card) => (
            <article className={`home-highlight-card home-highlight-card--${card.accent === '#2563eb' ? 'rooms' : card.accent === '#16a34a' ? 'payments' : 'support'}`} key={card.title}>
              <div className="home-highlight-image-wrapper">
                <img src={card.image} alt={card.title} className="home-highlight-image" />
              </div>
              <div className="home-highlight-copy">
                <span className="home-highlight-pill">
                  {card.title}
                </span>
                <h3>{card.title}</h3>
                <p>{card.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-cta-section">
        <div className="home-cta-card">
          <h2>Ready to find your perfect hostel?</h2>
          <p>Join hundreds of students who trust Sunrise Residence for a comfortable, secure, and connected stay.</p>
          <div className="home-cta-actions">
            <Link to="/register" className="home-cta-btn home-cta-btn--primary">Get Started</Link>
            <Link to="/rooms" className="home-cta-btn home-cta-btn--secondary">Explore Rooms</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
