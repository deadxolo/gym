import { useEffect, useRef } from 'react';
import { classes } from '../data/scheduleData';

function Classes() {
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
    <section className="classes" id="classes">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Classes</h2>
          <p className="section-subtitle">Find the perfect workout for you</p>
        </div>
        <div className="classes-grid">
          {classes.map((classItem, index) => (
            <div
              key={index}
              className="class-card"
              ref={el => cardsRef.current[index] = el}
            >
              <div className="class-image">
                <div className="class-overlay"></div>
                <div className="class-icon">
                  <i className={`fas ${classItem.icon}`}></i>
                </div>
              </div>
              <div className="class-content">
                <h3>{classItem.title}</h3>
                <p>{classItem.description}</p>
                <div className="class-meta">
                  <span><i className="fas fa-clock"></i> {classItem.duration}</span>
                  <span><i className="fas fa-signal"></i> {classItem.level}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Classes;
