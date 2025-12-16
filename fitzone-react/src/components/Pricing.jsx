import { useEffect, useRef } from 'react';
import { pricingPlans } from '../data/scheduleData';

function Pricing() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = entry.target.classList.contains('featured')
              ? 'scale(1.05)'
              : 'translateY(0)';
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

  const handleClick = (e) => {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Membership Plans</h2>
          <p className="section-subtitle">Choose the plan that fits your lifestyle</p>
        </div>
        <div className="pricing-grid">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`pricing-card ${plan.featured ? 'featured' : ''}`}
              ref={el => cardsRef.current[index] = el}
            >
              {plan.featured && <div className="popular-badge">Most Popular</div>}
              <div className="pricing-header">
                <h3>{plan.name}</h3>
                <div className="price">
                  <span className="currency">$</span>
                  <span className="amount">{plan.price}</span>
                  <span className="period">/month</span>
                </div>
              </div>
              <ul className="pricing-features">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className={feature.included ? '' : 'disabled'}>
                    <i className={`fas ${feature.included ? 'fa-check' : 'fa-times'}`}></i>
                    {feature.text}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`btn ${plan.featured ? 'btn-primary' : 'btn-outline'}`}
                onClick={handleClick}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
