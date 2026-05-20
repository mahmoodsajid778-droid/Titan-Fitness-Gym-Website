const testimonials = [
  {
    text: "Titan Fitness completely changed my life. In just 6 months I lost 40 lbs and gained confidence I never thought possible. Marcus and his team are absolutely elite.",
    name: 'James R.',
    detail: 'Member since 2023 · Lost 40 lbs',
    initials: 'JR',
    stars: 5,
  },
  {
    text: "Best gym investment I've ever made. The Pro membership gives you everything — the classes are challenging, the trainers genuinely care, and the community keeps you accountable.",
    name: 'Priya M.',
    detail: 'Member since 2022 · Pro Plan',
    initials: 'PM',
    stars: 5,
  },
  {
    text: "Sofia's HIIT classes are no joke! I've tried every gym in the city and nothing comes close to the energy and results at Titan. I'm stronger and fitter than I was at 25.",
    name: 'Carlos T.',
    detail: 'Member since 2024 · Elite Plan',
    initials: 'CT',
    stars: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="testimonials-header">
          <span className="section-label">Member Stories</span>
          <h2 className="section-title">REAL RESULTS,<br />REAL PEOPLE</h2>
          <p className="section-subtitle">
            Don't take our word for it — hear from the members who've transformed
            their bodies and lives at Titan Fitness.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div key={t.name} className="testimonial-card">
              <div className="testimonial-quote-icon">"</div>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-stars">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <span key={i} className="star">★</span>
                ))}
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">{t.initials}</div>
                <div>
                  <div className="author-name">{t.name}</div>
                  <div className="author-detail">{t.detail}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
