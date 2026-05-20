const stats = [
  { number: '500+', label: 'Active Members' },
  { number: '50+', label: 'Weekly Classes' },
  { number: '15+', label: 'Expert Trainers' },
  { number: '10+', label: 'Years of Excellence' },
]

export default function Stats() {
  return (
    <section id="stats" className="stats">
      <div className="stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-item">
            <div className="stat-number">{stat.number}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
