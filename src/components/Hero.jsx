export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-accent-bar" aria-hidden="true" />

      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-eyebrow">Welcome to Titan Fitness</div>
          <h1 className="hero-title">
            FORGE YOUR<br />
            <span>LEGEND</span>
          </h1>
          <p className="hero-description">
            Transform your body, sharpen your mind, and unleash your full potential.
            Premium training, elite coaches, and a community built to push you beyond your limits.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => scrollTo('contact')}>
              Start Training
            </button>
            <button className="btn-outline" onClick={() => scrollTo('programs')}>
              Explore Programs
            </button>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-badge-ring">
            <div className="hero-dot" />
            <div className="hero-dot" />
            <div className="hero-dot" />
            <div className="hero-badge-inner">
              <div className="hero-badge-icon">🏋️</div>
              <div className="hero-badge-label">Since 2014</div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll" onClick={() => scrollTo('stats')} role="button" aria-label="Scroll down">
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  )
}
