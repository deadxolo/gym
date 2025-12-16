import { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: '',
    message: ''
  });
  const [formMessage, setFormMessage] = useState({ text: '', type: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, phone, interest, message } = formData;

    if (!name || !email || !phone || !interest || !message) {
      setFormMessage({ text: 'Please fill in all fields', type: 'error' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFormMessage({ text: 'Please enter a valid email address', type: 'error' });
      return;
    }

    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(phone)) {
      setFormMessage({ text: 'Please enter a valid phone number', type: 'error' });
      return;
    }

    setIsSubmitting(true);
    setFormMessage({ text: 'Sending message...', type: 'sending' });

    setTimeout(() => {
      setFormMessage({
        text: 'Thank you! Your message has been sent successfully. We will contact you soon!',
        type: 'success'
      });
      setFormData({ name: '', email: '', phone: '', interest: '', message: '' });
      setIsSubmitting(false);

      setTimeout(() => {
        setFormMessage({ text: '', type: '' });
      }, 5000);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: 'fa-map-marker-alt',
      title: 'Location',
      lines: ['123 Fitness Street, Downtown', 'New York, NY 10001']
    },
    {
      icon: 'fa-phone',
      title: 'Phone',
      lines: ['+1 (555) 123-4567', 'Mon-Fri: 6AM - 10PM']
    },
    {
      icon: 'fa-envelope',
      title: 'Email',
      lines: ['info@fitzone.com', 'support@fitzone.com']
    },
    {
      icon: 'fa-clock',
      title: 'Hours',
      lines: ['24/7 Access for Members', 'Staff: 6AM - 10PM Daily']
    }
  ];

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">Ready to start your fitness journey?</p>
        </div>
        <div className="contact-wrapper">
          <div className="contact-info">
            {contactInfo.map((item, index) => (
              <div key={index} className="contact-item">
                <div className="contact-icon">
                  <i className={`fas ${item.icon}`}></i>
                </div>
                <div className="contact-details">
                  <h4>{item.title}</h4>
                  <p>{item.lines.map((line, i) => (
                    <span key={i}>{line}{i < item.lines.length - 1 && <br />}</span>
                  ))}</p>
                </div>
              </div>
            ))}
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <i className="fas fa-user"></i>
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <i className="fas fa-envelope"></i>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Your Phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
                <i className="fas fa-phone"></i>
              </div>
              <div className="form-group">
                <select
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Membership</option>
                  <option value="basic">Basic - $29/month</option>
                  <option value="premium">Premium - $59/month</option>
                  <option value="elite">Elite - $99/month</option>
                </select>
                <i className="fas fa-tag"></i>
              </div>
            </div>
            <div className="form-group">
              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <i className="fas fa-comment"></i>
            </div>
            <button type="submit" className="btn btn-primary btn-submit" disabled={isSubmitting}>
              <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              <i className="fas fa-paper-plane"></i>
            </button>
            {formMessage.text && (
              <div className={`form-message ${formMessage.type}`}>
                {formMessage.text}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
