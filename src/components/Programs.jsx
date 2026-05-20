const programs = [
  {
    icon: '🏋️',
    tag: 'Strength',
    title: 'Powerlifting',
    desc: 'Build raw strength through compound movements. Squat, bench, deadlift — dominate every lift.',
    duration: '60 min',
    level: 'All Levels',
  },
  {
    icon: '🔥',
    tag: 'HIIT',
    title: 'HIIT Blast',
    desc: 'High-intensity interval training to torch fat, boost metabolism, and maximize cardio in less time.',
    duration: '45 min',
    level: 'Intermediate',
  },
  {
    icon: '🥊',
    tag: 'Combat',
    title: 'Boxing & MMA',
    desc: 'Sharpen your reflexes and build full-body power with our boxing and martial arts conditioning.',
    duration: '60 min',
    level: 'Beginner+',
  },
  {
    icon: '🤸',
    tag: 'Functional',
    title: 'CrossFit',
    desc: 'Varied functional movements performed at high intensity for total-body athleticism and endurance.',
    duration: '55 min',
    level: 'All Levels',
  },
  {
    icon: '🧘',
    tag: 'Recovery',
    title: 'Yoga & Mobility',
    desc: 'Improve flexibility, prevent injury, and accelerate recovery with guided yoga and mobility work.',
    duration: '50 min',
    level: 'All Levels',
  },
  {
    icon: '🚴',
    tag: 'Cardio',
    title: 'Cycle & Spin',
    desc: 'High-energy indoor cycling classes designed to push your cardiovascular limits and burn calories fast.',
    duration: '45 min',
    level: 'Beginner+',
  },
]

export default function Programs() {
  return (
    <section id="programs" className="programs">
      <div className="container">
        <div className="programs-header">
          <span className="section-label">Training Programs</span>
          <h2 className="section-title">PROGRAMS BUILT<br />TO PUSH LIMITS</h2>
          <p className="section-subtitle" style={{ marginTop: '16px' }}>
            From strength and HIIT to combat sports and recovery — every program is crafted
            by certified experts to deliver real, measurable results.
          </p>
        </div>

        <div className="programs-grid">
          {programs.map((p) => (
            <div key={p.title} className="program-card">
              <span className="program-icon">{p.icon}</span>
              <span className="program-tag">{p.tag}</span>
              <div className="program-title">{p.title}</div>
              <p className="program-desc">{p.desc}</p>
              <div className="program-meta">
                <span>⏱ {p.duration}</span>
                <span>📊 {p.level}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
