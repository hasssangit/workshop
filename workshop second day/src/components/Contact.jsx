import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, Check } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', contact: '', type: 'general', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormState({ name: '', contact: '', type: 'general', message: '' });
      setSubmitted(false);
    }, 4000);
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="contact-section section section-dark">
      <div className="container contact-container">
        <div className="contact-info-panel">
          <span className="section-tag">Private viewings & Advisory</span>
          <h2 className="section-title text-white">Get in Touch</h2>
          <p className="contact-subtitle">
            To register for upcoming fine art masterclasses, arrange a private gallery viewing, or commission a bespoke canvas, please submit an inquiry.
          </p>

          <div className="info-items">
            <div className="info-item">
              <div className="info-icon">
                <MapPin size={18} />
              </div>
              <div className="info-text">
                <h3>The Studio Location</h3>
                <p>Studio 4B, Linen & Canvas Alley, Arts District, NY 10013</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <Phone size={18} />
              </div>
              <div className="info-text">
                <h3>Studio Telephone</h3>
                <p>+1 (212) 555-0189 (Curator Liaison)</p>
                <p>+1 (212) 555-0190 (Exhibition Inquiries)</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <Mail size={18} />
              </div>
              <div className="info-text">
                <h3>Electronic Inquiries</h3>
                <p>inquiry@artidio.com</p>
                <p>masterclasses@artidio.com</p>
              </div>
            </div>
          </div>

          <div className="viewing-hours">
            <h3>Viewing Hours</h3>
            <p>Tuesday — Saturday: 11:00 AM — 7:00 PM</p>
            <p className="hours-note">Sunday & Monday: By Private Appointment Only</p>
          </div>
        </div>

        <div className="contact-form-panel">
          {submitted ? (
            <div className="submission-success">
              <div className="success-icon">
                <Check size={28} />
              </div>
              <h3>Inquiry Logged</h3>
              <p>Thank you. Your inquiry has been routed to curator Minha Maryam. Our liaison will contact you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formState.name} 
                  onChange={handleChange}
                  placeholder="Your Name" 
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact">Email Address</label>
                <input 
                  type="email" 
                  id="contact" 
                  name="contact" 
                  value={formState.contact} 
                  onChange={handleChange}
                  placeholder="name@email.com" 
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="type">Inquiry Type</label>
                <select 
                  id="type" 
                  name="type" 
                  value={formState.type} 
                  onChange={handleChange}
                  required
                >
                  <option value="general">General Studio Inquiry</option>
                  <option value="viewing">Book Private Gallery Viewing</option>
                  <option value="masterclass">Register for Masterclass</option>
                  <option value="commission">Bespoke Fine Art Commission</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="4" 
                  value={formState.message} 
                  onChange={handleChange}
                  placeholder="Tell us about your project, target space, or desired class dates..." 
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-accent form-submit-btn">
                Submit Inquiry <Send size={14} />
              </button>
            </form>
          )}

          {/* Architectural Map Card */}
          <div className="map-placeholder">
            <div className="map-glow"></div>
            <MapPin size={22} className="map-pin-pulse" />
            <div className="map-text">
              <h4>Linen & Canvas Alley</h4>
              <p>Arts District, NY, United States</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .contact-section {
          background-color: var(--bg-dark);
          border-top: 1px solid var(--border-color-dark);
          position: relative;
          overflow: hidden;
        }

        .contact-container {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 6rem;
        }

        @media (max-width: 992px) {
          .contact-container {
            grid-template-columns: 1fr;
            gap: 4.5rem;
          }
        }

        .contact-info-panel {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .contact-subtitle {
          color: var(--text-light);
          font-size: 1.1rem;
          margin-bottom: 3.5rem;
          line-height: 1.7;
          font-weight: 300;
        }

        .info-items {
          display: flex;
          flex-direction: column;
          gap: 2.25rem;
          margin-bottom: 3.5rem;
        }

        .info-item {
          display: flex;
          gap: 1.25rem;
          align-items: flex-start;
        }

        .info-icon {
          width: 40px;
          height: 40px;
          border-radius: 0px;
          background-color: rgba(197, 168, 92, 0.1);
          border: 1px solid rgba(197, 168, 92, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-color);
          flex-shrink: 0;
        }

        .info-text h3 {
          font-size: 1.05rem;
          color: var(--text-white);
          margin-bottom: 0.35rem;
          font-weight: 600;
        }

        .info-text p {
          color: var(--text-light);
          font-size: 0.92rem;
          line-height: 1.6;
          font-weight: 300;
        }

        .viewing-hours h3 {
          font-size: 1.2rem;
          color: var(--text-white);
          margin-bottom: 0.75rem;
          font-weight: 600;
        }

        .viewing-hours p {
          color: var(--text-light);
          font-size: 0.92rem;
          font-weight: 300;
          line-height: 1.6;
        }

        .viewing-hours .hours-note {
          color: var(--accent-color);
          font-weight: 500;
        }

        /* Form Panel */
        .contact-form-panel {
          background-color: #121212;
          border: 1px solid var(--border-color-dark);
          border-radius: 0px;
          padding: 3.5rem;
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
          box-shadow: var(--shadow-lg);
        }

        @media (max-width: 576px) {
          .contact-form-panel {
            padding: 2rem 1.5rem;
          }
        }

        .submission-success {
          text-align: center;
          padding: 4rem 1rem;
        }

        .success-icon {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background-color: rgba(197, 168, 92, 0.1);
          border: 1px solid rgba(197, 168, 92, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-color);
          margin: 0 auto 1.5rem;
          animation: scaleUp 0.3s ease-out;
        }

        @keyframes scaleUp {
          0% { transform: scale(0.9); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }

        .submission-success h3 {
          font-size: 1.5rem;
          color: var(--text-white);
          margin-bottom: 0.75rem;
        }

        .submission-success p {
          color: var(--text-light);
          font-size: 0.95rem;
          line-height: 1.6;
          font-weight: 300;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-light);
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .form-group input, 
        .form-group select,
        .form-group textarea {
          background-color: #0A0A0A;
          border: 1px solid var(--border-color-dark);
          border-radius: 0px;
          padding: 0.95rem 1.25rem;
          color: var(--text-white);
          font-size: 0.92rem;
          transition: var(--transition-fast);
        }

        .form-group select {
          appearance: none;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%238E919F' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
          background-repeat: no-repeat;
          background-position: right 1.25rem center;
          background-size: 1rem;
          padding-right: 3rem;
        }

        .form-group input:focus, 
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--accent-color);
          box-shadow: 0 0 0 3px rgba(197, 168, 92, 0.15);
        }

        .form-submit-btn {
          margin-top: 1rem;
          width: 100%;
        }

        /* Map Placeholder */
        .map-placeholder {
          height: 150px;
          border-radius: 0px;
          background-color: #0A0A0A;
          border: 1px solid var(--border-color-dark);
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          overflow: hidden;
          padding: 1.5rem;
        }

        .map-glow {
          position: absolute;
          width: 100px;
          height: 100px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(197, 168, 92, 0.1) 0%, rgba(197, 168, 92, 0) 70%);
          filter: blur(8px);
          animation: mapPulse 3.5s infinite;
        }

        @keyframes mapPulse {
          0%, 100% { transform: scale(0.95); opacity: 0.6; }
          50% { transform: scale(1.15); opacity: 0.9; }
        }

        .map-pin-pulse {
          color: var(--accent-color);
          z-index: 2;
          margin-bottom: 0.65rem;
          animation: pinBounce 2s infinite;
        }

        @keyframes pinBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }

        .map-text h4 {
          font-size: 0.95rem;
          color: var(--text-white);
          margin-bottom: 0.2rem;
          font-weight: 600;
        }

        .map-text p {
          color: var(--text-light);
          font-size: 0.8rem;
          font-weight: 300;
        }
      `}</style>
    </section>
  );
}
