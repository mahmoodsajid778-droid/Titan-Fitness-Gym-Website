const programs = [
  {
    icon: '🏋️',
    tag: 'Strength',
    title: 'Powerlifting',
    desc: 'Build raw strength through compound movements. Squat, bench, deadlift — dominate every lift.',
    duration: '60 min',
    level: 'All Levels',
    bg: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80&auto=format&fit=crop',
  },
  {
    icon: '🔥',
    tag: 'HIIT',
    title: 'HIIT Blast',
    desc: 'High-intensity interval training to torch fat, boost metabolism, and maximize cardio in less time.',
    duration: '45 min',
    level: 'Intermediate',
    bg: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80&auto=format&fit=crop',
  },
  {
    icon: '🥊',
    tag: 'Combat',
    title: 'Boxing & MMA',
    desc: 'Sharpen your reflexes and build full-body power with our boxing and martial arts conditioning.',
    duration: '60 min',
    level: 'Beginner+',
    bg: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600&q=80&auto=format&fit=crop',
  },
  {
    icon: '🤸',
    tag: 'Functional',
    title: 'CrossFit',
    desc: 'Varied functional movements performed at high intensity for total-body athleticism and endurance.',
    duration: '55 min',
    level: 'All Levels',
    bg: 'https://images.unsplash.com/photo-1581009137042-c552e485697a?w=600&q=80&auto=format&fit=crop',
  },
  {
    icon: '🧘',
    tag: 'Recovery',
    title: 'Yoga & Mobility',
    desc: 'Improve flexibility, prevent injury, and accelerate recovery with guided yoga and mobility work.',
    duration: '50 min',
    level: 'All Levels',
    bg: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80&auto=format&fit=crop',
  },
  {
    icon: '🚴',
    tag: 'Cardio',
    title: 'Cycle & Spin',
    desc: 'High-energy indoor cycling classes designed to push your cardiovascular limits and burn calories fast.',
    duration: '45 min',
    level: 'Beginner+',
    bg: 'https://images.unsplash.com/photo-1517344884509-a0c97ec11bcc?w=600&q=80&auto=format&fit=crop',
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
              <div
                className="program-card-img"
                style={{ backgroundImage: `url(${p.bg})` }}
              >
                <span className="program-icon">{p.icon}</span>
                <span className="program-tag">{p.tag}</span>
              </div>
              <div className="program-card-body">
                <div className="program-title">{p.title}</div>
                <p className="program-desc">{p.desc}</p>
                <div className="program-meta">
                  <span>⏱ {p.duration}</span>
                  <span>📊 {p.level}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
