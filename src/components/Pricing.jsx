const plans = [
  {
    plan: 'Starter',
    price: '29',
    desc: 'Perfect for beginners ready to begin their fitness journey with essential access.',
    features: [
      { text: 'Gym Floor Access', available: true },
      { text: 'Locker Room & Showers', available: true },
      { text: '2 Group Classes / Month', available: true },
      { text: 'Fitness Assessment', available: true },
      { text: 'Personal Training Sessions', available: false },
      { text: 'Nutrition Guidance', available: false },
      { text: 'Guest Passes', available: false },
    ],
    cta: 'Get Started',
    featured: false,
  },
  {
    plan: 'Pro',
    price: '59',
    desc: 'Our most popular plan for serious athletes who want full access and coaching support.',
    features: [
      { text: 'Unlimited Gym Access', available: true },
      { text: 'Locker Room & Showers', available: true },
      { text: 'Unlimited Group Classes', available: true },
      { text: 'Fitness Assessment', available: true },
      { text: '2 PT Sessions / Month', available: true },
      { text: 'Basic Nutrition Guidance', available: true },
      { text: '1 Guest Pass / Month', available: false },
    ],
    cta: 'Join Pro',
    featured: true,
    badge: 'Most Popular',
  },
  {
    plan: 'Elite',
    price: '99',
    desc: 'The ultimate all-inclusive package for those who refuse to compromise on results.',
    features: [
      { text: 'Unlimited Gym Access', available: true },
      { text: 'Locker Room & Showers', available: true },
      { text: 'Unlimited Group Classes', available: true },
      { text: 'Fitness Assessment', available: true },
      { text: 'Unlimited PT Sessions', available: true },
      { text: 'Advanced Nutrition Plan', available: true },
      { text: '4 Guest Passes / Month', available: true },
    ],
    cta: 'Go Elite',
    featured: false,
  },
]

export default function Pricing() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <div className="pricing-header">
          <span className="section-label">Membership Plans</span>
          <h2 className="section-title">INVEST IN<br />YOUR POTENTIAL</h2>
          <p className="section-subtitle">
            No hidden fees, no long-term lock-ins. Choose the plan that fits your
            goals and start your transformation today.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((p) => (
            <div key={p.plan} className={`pricing-card${p.featured ? ' featured' : ''}`}>
              {p.badge && <div className="pricing-badge">{p.badge}</div>}
              <div className="pricing-plan">{p.plan}</div>
              <div className="pricing-price">
                <span className="price-currency">$</span>
                <span className="price-amount">{p.price}</span>
                <span className="price-period">/mo</span>
              </div>
              <p className="pricing-desc">{p.desc}</p>
              <ul className="pricing-features">
                {p.features.map((f) => (
                  <li key={f.text} className={`pricing-feature${!f.available ? ' disabled' : ''}`}>
                    <span className={f.available ? 'check' : 'cross'}>
                      {f.available ? '✓' : '✕'}
                    </span>
                    {f.text}
                  </li>
                ))}
              </ul>
              <button
                className={p.featured ? 'btn-primary' : 'btn-outline'}
                onClick={() => scrollTo('contact')}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
