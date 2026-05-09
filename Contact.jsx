import React, { useState } from 'react';
import { FaEnvelope, FaPhone, FaWhatsapp, FaLinkedin } from 'react-icons/fa';
import './Contact.css';

const Contact = ({ profile }) => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');
    try {
      const res = await fetch('http://localhost:5117/api/Public/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setStatus('Message sent successfully!');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('Failed to send message.');
      }
    } catch (err) {
      setStatus('Error sending message.');
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-title text-center">
          <span className="subtitle">— GET IN TOUCH —</span>
          <h2>Let's Work <span>Together</span></h2>
          <p>Have a project in mind or just want to say hi? My inbox is always open.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <div className="info-item">
              <FaEnvelope /> <span>{profile?.email || "Email"}</span>
            </div>
            <div className="info-item">
              <FaPhone /> <span>{profile?.phone || "Phone"}</span>
            </div>
            <div className="social-links">
              <a href={profile?.linkedInUrl} className="linkedin" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
              <a href={profile?.whatsAppUrl} className="whatsapp" target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a>
              <a href={`mailto:${profile?.email}`} className="email">
                <FaEnvelope />
              </a>

            </div>
          </div>

          <form className="contact-form glass-card" onSubmit={handleSubmit}>
            <div className="form-row">
              <input
                type="text"
                placeholder="Name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <input
                type="email"
                placeholder="Email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <input
              type="text"
              placeholder="Subject"
              required
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            />
            <textarea
              placeholder="Message"
              rows="5"
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            ></textarea>
            <button type="submit" className="btn-primary">Send Message →</button>
            {status && <p className="status-msg">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
