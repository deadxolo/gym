import { useEffect, useRef } from 'react';
import { trainers } from '../data/scheduleData';

function Trainers() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    cardsRef.current.forEach(card => {
      if (card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="trainers" id="trainers">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Meet Our Trainers</h2>
          <p className="section-subtitle">Expert guidance from certified professionals</p>
        </div>
        <div className="trainers-grid">
          {trainers.map((trainer, index) => (
            <div
              key={index}
              className="trainer-card"
              ref={el => cardsRef.current[index] = el}
            >
              <div className="trainer-image">
                <div className="trainer-overlay">
                  <div className="trainer-social">
                    <a href="#"><i className="fab fa-facebook-f"></i></a>
                    <a href="#"><i className="fab fa-instagram"></i></a>
                    <a href="#"><i className="fab fa-twitter"></i></a>
                  </div>
                </div>
              </div>
              <div className="trainer-info">
                <h3>{trainer.name}</h3>
                <p className="trainer-specialty">{trainer.specialty}</p>
                <p className="trainer-bio">{trainer.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Trainers;
