const trainers = [
  {
    initials: 'MK',
    name: 'Marcus Kane',
    role: 'Head Strength Coach',
    specialty: 'Powerlifting',
    experience: '12 yrs',
    clients: '200+',
  },
  {
    initials: 'SA',
    name: 'Sofia Alvarez',
    role: 'HIIT & Cardio Specialist',
    specialty: 'HIIT',
    experience: '8 yrs',
    clients: '150+',
  },
  {
    initials: 'DJ',
    name: 'Derek Johnson',
    role: 'Combat Sports Coach',
    specialty: 'Boxing & MMA',
    experience: '10 yrs',
    clients: '120+',
  },
  {
    initials: 'LP',
    name: 'Lena Park',
    role: 'Yoga & Mobility Expert',
    specialty: 'Recovery',
    experience: '7 yrs',
    clients: '180+',
  },
]

export default function Trainers() {
  return (
    <section id="trainers" className="trainers">
      <div className="container">
        <div className="trainers-header">
          <span className="section-label">Our Team</span>
          <h2 className="section-title">MEET YOUR<br />ELITE COACHES</h2>
          <p className="section-subtitle">
            Our certified trainers bring decades of combined experience to every session.
            They don't just coach — they transform lives.
          </p>
        </div>

        <div className="trainers-grid">
          {trainers.map((t) => (
            <div key={t.name} className="trainer-card">
              <div className="trainer-photo">
                <div className="trainer-photo-bg" aria-hidden="true" />
                <div className="trainer-initials">{t.initials}</div>
                <div className="trainer-specialty-badge">
                  <span className="trainer-specialty">{t.specialty}</span>
                </div>
              </div>
              <div className="trainer-info">
                <div className="trainer-name">{t.name}</div>
                <div className="trainer-role">{t.role}</div>
                <div className="trainer-stats">
                  <span>⏱ {t.experience}</span>
                  <span>👥 {t.clients} clients</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
