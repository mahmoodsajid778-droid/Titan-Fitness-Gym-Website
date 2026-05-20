import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo" onClick={() => scrollTo('hero')}>
          <span className="logo-icon">⚡</span>
          <span className="logo-text">TITAN <span className="logo-accent">FITNESS</span></span>
        </div>

        <div className={`nav-links${menuOpen ? ' open' : ''}`}>
          <a onClick={() => scrollTo('about')}>About</a>
          <a onClick={() => scrollTo('programs')}>Programs</a>
          <a onClick={() => scrollTo('pricing')}>Pricing</a>
          <a onClick={() => scrollTo('trainers')}>Trainers</a>
          <a onClick={() => scrollTo('contact')}>Contact</a>
          <button className="nav-cta" onClick={() => scrollTo('contact')}>Join Now</button>
        </div>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
    </nav>
  )
}
