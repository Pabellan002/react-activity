import React, { useState, useEffect } from 'react';

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/css/Contacts.css';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="contacts-page">
      <section className="page-header">
        <div className="page-header-overlay">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you</p>
        </div>
      </section>

      <section className="contacts-section">
        <div className="container">
          <div className="contact-intro">
            <h2>Get in Touch</h2>
            <p>Have questions about admissions, programs, or anything else? Our team is here to help. Reach out to us using any of the methods below.</p>
          </div>

          <div className="contact-main">
            <div className="contact-form-section">
              <h3>Send Us a Message</h3>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="admissions">Admissions Inquiry</option>
                    <option value="academics">Academic Programs</option>
                    <option value="activities">Activities & Sports</option>
                    <option value="general">General Information</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn">
                  Send Message
                </button>
              </form>
            </div>

            <div className="contact-info-section">
              <h3>Contact Information</h3>
              
              <div className="info-card">
                <div className="info-icon">📍</div>
                <div className="info-details">
                  <h4>Address</h4>
                  <p>123 Education Street<br/>City, State 12345<br/>United States</p>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">📞</div>
                <div className="info-details">
                  <h4>Phone</h4>
                  <p>Main Office: +1 (555) 123-4567<br/>Admissions: +1 (555) 123-4568<br/>Fax: +1 (555) 123-4569</p>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">✉️</div>
                <div className="info-details">
                  <h4>Email</h4>
                  <p>General: info@lapasannhs.edu<br/>Admissions: admissions@lapasannhs.edu<br/>Support: support@lapasannhs.edu</p>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">🕒</div>
                <div className="info-details">
                  <h4>Office Hours</h4>
                  <p>Monday - Friday: 8:00 AM - 4:00 PM<br/>Saturday: 9:00 AM - 1:00 PM<br/>Sunday: Closed</p>
                </div>
              </div>

              <div className="social-section">
                <h4>Follow Us</h4>
                <div className="social-icons">
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">
                    📘 Facebook
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">
                    🐦 Twitter
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
                    📷 Instagram
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
                    💼 LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="map-section">
            <h2>Visit Our Campus</h2>
            <div className="map-placeholder">
              <div className="map-content">
                <span className="map-icon">🗺️</span>
                <h3>Lapasan National High School Campus</h3>
                <p>123 Education Street, City, State 12345</p>
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="directions-btn">
                  Get Directions
                </a>
              </div>
            </div>
          </div>

          <div className="departments-section">
            <h2>Department Contacts</h2>
            <div className="departments-grid">
              <div className="department-card">
                <h4>👨‍💼 Administration</h4>
                <p>Principal's Office</p>
                <p>📞 Ext. 101</p>
              </div>
              <div className="department-card">
                <h4>📚 Academics</h4>
                <p>Academic Affairs</p>
                <p>📞 Ext. 102</p>
              </div>
              <div className="department-card">
                <h4>🎓 Admissions</h4>
                <p>Enrollment Office</p>
                <p>📞 Ext. 103</p>
              </div>
              <div className="department-card">
                <h4>💰 Finance</h4>
                <p>Billing & Payments</p>
                <p>📞 Ext. 104</p>
              </div>
              <div className="department-card">
                <h4>🏃‍♂️ Athletics</h4>
                <p>Sports Department</p>
                <p>📞 Ext. 105</p>
              </div>
              <div className="department-card">
                <h4>🏥 Health Services</h4>
                <p>School Nurse</p>
                <p>📞 Ext. 106</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contacts;
