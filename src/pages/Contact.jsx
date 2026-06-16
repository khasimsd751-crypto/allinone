import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all required fields.');
      return;
    }
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="page-container">
      <h1>Contact Us</h1>
      
      <div className="page-content">
        <section>
          <h2>Get in Touch</h2>
          <p>
            Have questions, suggestions, or feedback about the Country, State & City Manager? 
            We'd love to hear from you!
          </p>
        </section>

        <div className="contact-wrapper">
          <div className="contact-form">
            <h3>Send us a Message</h3>
            {submitted && (
              <div className="success-message">
                ✓ Thank you! Your message has been received. We'll get back to you soon.
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject of your message"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you think..."
                  rows="6"
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>

          <div className="contact-info">
            <h3>Contact Information</h3>
            
            <div className="info-box">
              <h4>📧 Email</h4>
              <p>support@example.com</p>
            </div>

            <div className="info-box">
              <h4>💬 Support</h4>
              <p>Visit the Help page for frequently asked questions and troubleshooting guides.</p>
            </div>

            <div className="info-box">
              <h4>🐛 Report a Bug</h4>
              <p>If you encounter any issues, please describe them in the contact form above and we'll investigate.</p>
            </div>

            <div className="info-box">
              <h4>💡 Feature Request</h4>
              <p>Have an idea for a new feature? We'd love to hear your suggestions!</p>
            </div>

            <div className="info-box">
              <h4>📱 Social Media</h4>
              <p>
                Follow us on:
                <br />
                Twitter: @CityManager
                <br />
                Facebook: CityManagerApp
              </p>
            </div>
          </div>
        </div>

        <section className="response-time">
          <h3>Response Time</h3>
          <p>
            We typically respond to inquiries within 24-48 hours during business days. 
            Thank you for your patience!
          </p>
        </section>
      </div>
    </div>
  );
}
