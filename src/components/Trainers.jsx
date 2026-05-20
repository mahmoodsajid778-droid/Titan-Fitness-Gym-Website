const trainers = [
  {
    initials: 'MK',
    name: 'Marcus Kane',
    role: 'Head Strength Coach',
    specialty: 'Powerlifting',
    experience: '12 yrs',
    clients: '200+',
    bg: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500&q=80&auto=format&fit=crop',
  },
  {
    initials: 'SA',
    name: 'Sofia Alvarez',
    role: 'HIIT & Cardio Specialist',
    specialty: 'HIIT',
    experience: '8 yrs',
    clients: '150+',
    bg: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&q=80&auto=format&fit=crop',
  },
  {
    initials: 'DJ',
    name: 'Derek Johnson',
    role: 'Combat Sports Coach',
    specialty: 'Boxing & MMA',
    experience: '10 yrs',
    clients: '120+',
    bg: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=500&q=80&auto=format&fit=crop',
  },
  {
    initials: 'LP',
    name: 'Lena Park',
    role: 'Yoga & Mobility Expert',
    specialty: 'Recovery',
    experience: '7 yrs',
    clients: '180+',
    bg: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&q=80&auto=format&fit=crop',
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
              <div className="trainer-photo" style={{ backgroundImage: `url(${t.bg})` }}>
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
