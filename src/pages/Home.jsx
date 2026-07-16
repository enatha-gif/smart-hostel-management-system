import './Home.css'

function Home() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="home-eyebrow">Campus living, reimagined</p>
          <h1>Smart Hostel Management System</h1>
          <p>Handle room booking, payments, complaints, and announcements through a calm, modern dashboard.</p>
          <div className="home-hero-actions">
            <a href="/rooms" className="home-btn home-btn-primary">Explore rooms</a>
            <a href="/announcements" className="home-btn home-btn-secondary">View updates</a>
          </div>
        </div>
        <div className="home-hero-visual" aria-hidden="true">
          <div className="home-hero-card">
            <h3>Residence Highlights</h3>
            <p>Wi‑Fi • Laundry • 24/7 Security</p>
          </div>
        </div>
      </section>

      <section className="home-grid">
        <div className="home-card">
          <h3>Room booking</h3>
          <p>Browse and reserve rooms quickly.</p>
        </div>
        <div className="home-card">
          <h3>Payments</h3>
          <p>Track outstanding fees and payments.</p>
        </div>
        <div className="home-card">
          <h3>Complaints</h3>
          <p>Submit and monitor support requests.</p>
        </div>
        <div className="home-card">
          <h3>Announcements</h3>
          <p>Stay informed with updates from admins.</p>
        </div>
      </section>
    </div>
  )
}

export default Home
