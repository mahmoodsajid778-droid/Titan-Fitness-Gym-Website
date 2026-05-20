export default function CtaBanner() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="cta-banner">
      <div className="cta-banner-content">
        <h2 className="cta-banner-title">
          YOUR JOURNEY<br />STARTS <span>TODAY</span>
        </h2>
        <p className="cta-banner-sub">
          Stop waiting for the perfect moment. Join Titan Fitness now and become
          the strongest version of yourself — one rep at a time.
        </p>
        <div className="cta-banner-actions">
          <button className="btn-primary" onClick={() => scrollTo('contact')}>
            Claim Free Trial
          </button>
          <button className="btn-outline" onClick={() => scrollTo('pricing')}>
            View Pricing
          </button>
        </div>
      </div>
    </section>
  )
}
