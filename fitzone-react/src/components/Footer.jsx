import { useState } from 'react';

function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      alert('Thank you for subscribing to our newsletter!');
      setEmail('');
    }
  };

  const handleClick = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <i className="fas fa-dumbbell"></i>
              <span>FitZone</span>
            </div>
            <p>Transform your body and mind with expert guidance and state-of-the-art facilities.</p>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-youtube"></i></a>
            </div>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about" onClick={(e) => handleClick(e, '#about')}>About Us</a></li>
              <li><a href="#classes" onClick={(e) => handleClick(e, '#classes')}>Classes</a></li>
              <li><a href="#trainers" onClick={(e) => handleClick(e, '#trainers')}>Trainers</a></li>
              <li><a href="#schedule" onClick={(e) => handleClick(e, '#schedule')}>Schedule</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Membership</h4>
            <ul>
              <li><a href="#pricing" onClick={(e) => handleClick(e, '#pricing')}>Plans & Pricing</a></li>
              <li><a href="#">Member Portal</a></li>
              <li><a href="#">Personal Training</a></li>
              <li><a href="#">Corporate Programs</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Newsletter</h4>
            <p>Subscribe for fitness tips and exclusive offers</p>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit"><i className="fas fa-arrow-right"></i></button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 FitZone. All rights reserved. | <a href="#">Privacy Policy</a> | <a href="#">Terms of Service</a></p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
