import { useState } from 'react'

const contactDetails = [
  { icon: '📍', label: 'Address', value: 'Bata pur, Lahore' },
  { icon: '📞', label: 'Phone', value: '+92 340 7166377 ' },
  { icon: '✉️', label: 'Email', value: 'hello@titanfitness.com' },
  { icon: '🕐', label: 'Hours', value: 'Mon–Fri: 5am–11pm · Sat–Sun: 6am–9pm' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', plan: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('https://formspree.io/f/xkoebyrq', {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setSubmitted(true)
      } else {
        const data = await res.json()
        setError(data?.errors?.[0]?.message || 'Something went wrong. Please try again.')
      }
    } catch {
      setError('Network error. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-header">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">START YOUR<br />TRANSFORMATION</h2>
          <p className="section-subtitle">
            Ready to forge your legend? Fill out the form and our team will reach out
            within 24 hours to get you started.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-info-title">We'd Love to Hear From You</div>
            <p className="contact-info-desc">
              Whether you have questions about membership, programs, or just want a
              free gym tour — we're here and ready to help you take the first step.
            </p>

            <div className="contact-details">
              {contactDetails.map((d) => (
                <div key={d.label} className="contact-detail">
                  <div className="contact-detail-icon">{d.icon}</div>
                  <div>
                    <div className="contact-detail-label">{d.label}</div>
                    <div className="contact-detail-value">{d.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-social">
              {['📘', '📸', '🐦', '▶️'].map((icon, i) => (
                <button key={i} className="social-btn" aria-label="Social media link">{icon}</button>
              ))}
            </div>
          </div>

          <div className="contact-form">
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ fontSize: '56px', marginBottom: '20px' }}>🎉</div>
                <div style={{ fontFamily: 'var(--heading-font)', fontSize: '28px', color: 'var(--white)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '12px' }}>
                  You're In!
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: 1.7 }}>
                  Thanks for reaching out! Our team will contact you within 24 hours
                  to welcome you to the Titan Fitness family.
                </p>
              </div>
            ) : (
              <>
                <div className="form-title">Join Titan Fitness</div>
                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="John Doe"
                        value={form.name}
                        onChange={handleChange}
                        required
                        autoComplete="name"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={form.phone}
                        onChange={handleChange}
                        autoComplete="tel"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="plan">Interested Plan</label>
                      <select id="plan" name="plan" value={form.plan} onChange={handleChange}>
                        <option value="">Select a plan…</option>
                        <option value="starter">Starter — $29/mo</option>
                        <option value="pro">Pro — $59/mo</option>
                        <option value="elite">Elite — $99/mo</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message (Optional)</label>
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your fitness goals…"
                      value={form.message}
                      onChange={handleChange}
                    />
                  </div>

                  {error && (
                    <p style={{ color: '#ff4d4d', fontSize: '14px', marginBottom: '12px' }}>{error}</p>
                  )}
                  <button type="submit" className="btn-primary form-submit" disabled={loading}>
                    {loading ? 'Sending…' : 'Send Message ➜'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
