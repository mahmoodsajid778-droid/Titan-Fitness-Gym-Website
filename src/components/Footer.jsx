const quickLinks = ['About Us', 'Programs', 'Pricing', 'Our Trainers', 'Contact']
const programs = ['Powerlifting', 'HIIT Blast', 'Boxing & MMA', 'CrossFit', 'Yoga & Mobility', 'Cycle & Spin']
const hours = [
  { day: 'Mon — Fri', time: '5:00am – 11:00pm' },
  { day: 'Saturday', time: '6:00am – 9:00pm' },
  { day: 'Sunday', time: '7:00am – 8:00pm' },
  { day: 'Holidays', time: '8:00am – 6:00pm' },
]

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const linkIds = { 'About Us': 'about', 'Programs': 'programs', 'Pricing': 'pricing', 'Our Trainers': 'trainers', 'Contact': 'contact' }

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">TITAN <span className="logo-accent">FITNESS</span></span>
          </div>
          <p className="footer-tagline">
            Forging legends since 2014. A premium fitness experience built for those
            who refuse to settle for ordinary.
          </p>
          <div className="footer-social">
            {['📘', '📸', '🐦', '▶️'].map((icon, i) => (
              <button key={i} className="social-btn" aria-label="Social media">{icon}</button>
            ))}
          </div>
        </div>

        <div>
          <div className="footer-col-title">Quick Links</div>
          <ul className="footer-links">
            {quickLinks.map((link) => (
              <li key={link}>
                <a onClick={() => scrollTo(linkIds[link])}>{link}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="footer-col-title">Programs</div>
          <ul className="footer-links">
            {programs.map((p) => (
              <li key={p}>
                <a onClick={() => scrollTo('programs')}>{p}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="footer-col-title">Hours</div>
          <div className="footer-hours">
            {hours.map((h) => (
              <div key={h.day} className="hour-item">
                <span className="hour-day">{h.day}</span>
                <span className="hour-time">{h.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">
          © 2024 <span>Titan Fitness</span>. All rights reserved.
        </p>
        <div className="footer-legal">
          <a>Privacy Policy</a>
          <a>Terms of Service</a>
          <a>Cookie Policy</a>
        </div>
      </div>
    </footer>
  )
}
