import { useState, useEffect } from 'react';

function Navbar({ onAdminClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#classes', label: 'Classes' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#trainers', label: 'Trainers' },
    { href: '#schedule', label: 'Schedule' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="nav-wrapper">
          <div className="logo">
            <i className="fas fa-dumbbell"></i>
            <span>FitZone</span>
          </div>
          <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
            {navLinks.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="nav-link"
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="btn-join" onClick={(e) => handleNavClick(e, '#contact')}>
                Join Now
              </a>
            </li>
            <li>
              <button className="btn-admin" onClick={onAdminClick} title="Admin Panel">
                <i className="fas fa-user-shield"></i>
              </button>
            </li>
          </ul>
          <div
            className={`hamburger ${menuOpen ? 'active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span style={menuOpen ? { transform: 'rotate(45deg) translateY(10px)' } : {}}></span>
            <span style={menuOpen ? { opacity: 0 } : {}}></span>
            <span style={menuOpen ? { transform: 'rotate(-45deg) translateY(-10px)' } : {}}></span>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
