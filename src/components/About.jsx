const features = [
  {
    icon: '🏆',
    title: 'World-Class Equipment',
    desc: 'State-of-the-art machines, free weights, and functional training zones designed for peak performance.',
  },
  {
    icon: '🔥',
    title: 'Expert Coaching',
    desc: 'Certified trainers with years of experience craft personalized programs tailored to your goals.',
  },
  {
    icon: '💪',
    title: 'Proven Results',
    desc: 'Our science-backed training methods deliver measurable, lasting transformations — guaranteed.',
  },
]

export default function About() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="about" className="about">
      <div className="about-grid">
        <div className="about-visual">
          <div className="about-corner-accent" />
          <div className="about-image-box">
            <img
              src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=900&q=80&auto=format&fit=crop"
              alt="Elite Training at Titan Fitness"
              className="about-gym-img"
            />
            <div className="about-img-overlay">
              <div className="about-image-label">Train. Grow. Dominate.</div>
            </div>
          </div>
          <div className="about-badge">
            <div className="about-badge-num">10+</div>
            <div className="about-badge-text">Years of Excellence</div>
          </div>
        </div>

        <div className="about-content">
          <span className="section-label">About Us</span>
          <h2 className="section-title">WHY CHOOSE<br />TITAN FITNESS?</h2>
          <p className="about-intro">
            Founded in 2014, Titan Fitness has grown from a single gym floor to a full-service
            performance center. We believe fitness is a lifestyle — and we've built every inch of
            our facility to support yours. Whether you're a first-timer or a seasoned athlete,
            Titan Fitness is your arena.
          </p>

          <div className="about-features">
            {features.map((f) => (
              <div key={f.title} className="about-feature">
                <div className="feature-icon">{f.icon}</div>
                <div>
                  <div className="feature-title">{f.title}</div>
                  <div className="feature-desc">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <button className="btn-primary" onClick={() => scrollTo('contact')}>
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  )
}
