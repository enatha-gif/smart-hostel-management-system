import './HeroSection.css'

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <p className="hero-kicker">Comfort • Safety • Community</p>
        <h2>Stay connected to your hostel life</h2>
        <p>Book rooms, track payments, follow announcements, and raise support requests from one calm dashboard.</p>
      </div>
      <div className="hero-panel">
        <h3>Today at a glance</h3>
        <ul>
          <li>New maintenance notice</li>
          <li>Upcoming payment reminder</li>
          <li>Room availability updated</li>
        </ul>
      </div>
    </section>
  )
}

export default HeroSection
