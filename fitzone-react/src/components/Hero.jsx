import { useEffect, useRef } from 'react';

function Hero() {
  const statsRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const animateCounter = (element, target) => {
      let current = 0;
      const increment = target / (2000 / 16);

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          element.textContent = target + '+';
          clearInterval(timer);
        } else {
          element.textContent = Math.floor(current) + '+';
        }
      }, 16);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const stats = entry.target.querySelectorAll('.stat h3');
            const values = [5000, 50, 100];
            stats.forEach((stat, index) => {
              animateCounter(stat, values[index]);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    // Parallax effect
    const handleScroll = () => {
      const scrolled = window.scrollY;
      if (contentRef.current && scrolled < window.innerHeight) {
        contentRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
        contentRef.current.style.opacity = 1 - (scrolled / 700);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleClick = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content" ref={contentRef}>
          <h1 className="hero-title">
            Transform Your Body<br />
            <span className="gradient-text">Transform Your Life</span>
          </h1>
          <p className="hero-subtitle">
            Join the ultimate fitness community and achieve your goals with world-class trainers and state-of-the-art equipment
          </p>
          <div className="hero-buttons">
            <a href="#pricing" className="btn btn-primary" onClick={(e) => handleClick(e, '#pricing')}>
              Get Started
            </a>
            <a href="#classes" className="btn btn-secondary" onClick={(e) => handleClick(e, '#classes')}>
              Explore Classes
            </a>
          </div>
          <div className="hero-stats" ref={statsRef}>
            <div className="stat">
              <h3>0+</h3>
              <p>Active Members</p>
            </div>
            <div className="stat">
              <h3>0+</h3>
              <p>Expert Trainers</p>
            </div>
            <div className="stat">
              <h3>0+</h3>
              <p>Classes Weekly</p>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <i className="fas fa-chevron-down"></i>
      </div>
    </section>
  );
}

export default Hero;
