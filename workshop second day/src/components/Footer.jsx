import React from 'react';
import { ArrowUp } from 'lucide-react';

const Instagram = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Pinterest = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M8 22c-.5-1.9-1-4.8 0-6.9 1-2 5.5-9.4 5.5-9.4s-1.4-2.8.2-6.5c2 0 3.2 1.4 3.2 3.1 0 3.2-1.9 6-1.9 8.7 0 2.2 1.6 3.9 3.8 3.9 4.2 0 7.2-4.5 7.2-10.9 0-5-3.4-8.8-9.4-8.8-6.7 0-10.8 4.9-10.8 10.6 0 1.9.5 3.3 1.4 4.3.4.4.4.6.3 1.1-.1.4-.3 1.3-.4 1.7-.1.4-.4.6-.9.4-2.7-1.1-4-4.1-4-7.5C2 5.1 7.2.5 14.5.5c5.7 0 10.5 4 10.5 9.8 0 6.1-3.1 11-7.8 11-1.6 0-3.1-.9-3.6-1.8 0 0-1 4.1-1.2 4.9-.4 1.5-1.2 3-1.9 4.1z" />
  </svg>
);

const Facebook = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <span className="footer-logo">HIKMA HUB</span>
          <p className="footer-brand-desc">
            Building a self-sustaining Islamic education ecosystem through digital media, smart systems, and dedicated studio infrastructure.
          </p>
          <div className="footer-socials">
            <a href="https://www.whatsapp.com/" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="WhatsApp">
              <Instagram size={18} />
            </a>
          </div>
        </div>

        <div className="footer-links-col">
          <h3>Quick Links</h3>
          <ul className="footer-links-list">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Ecosystem</a></li>
            <li><a href="#gallery">Studio Concept</a></li>
            <li><a href="#services">Pillars of Growth</a></li>
            <li><a href="#contact">Donation Pitch</a></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h3>3 Pillars of Transformation</h3>
          <ul className="footer-links-list">
            <li><a href="#services">1. Digital Media & Website</a></li>
            <li><a href="#services">2. Hikma Hub Mobile App</a></li>
            <li><a href="#services">3. Professional Media Studio</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom container">
        <p className="copyright-text">
          &copy; {currentYear} Hikma Hub Educational Studio. All Rights Reserved.
        </p>
        <button className="scroll-top-btn" onClick={scrollToTop} aria-label="Scroll to top">
          Back to Top <ArrowUp size={14} />
        </button>
      </div>

      <style>{`
        .footer {
          background-color: var(--primary-color);
          color: var(--text-white);
          padding: 6rem 0 2.5rem;
          border-top: 1px solid var(--border-color-dark);
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr;
          gap: 5rem;
          padding-bottom: 4rem;
          border-bottom: 1px solid var(--border-color-dark);
        }

        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }

        .footer-logo {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: var(--text-white);
          margin-bottom: 1.5rem;
          display: block;
          text-transform: uppercase;
        }

        .footer-brand-desc {
          color: var(--text-light);
          font-size: 0.92rem;
          line-height: 1.7;
          margin-bottom: 2rem;
          max-width: 360px;
          font-weight: 300;
        }

        .footer-socials {
          display: flex;
          gap: 1rem;
        }

        .footer-social-link {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: transparent;
          color: var(--text-light);
          border: 1px solid var(--border-color-dark);
          transition: var(--transition-fast);
        }

        .footer-social-link:hover {
          color: var(--primary-color);
          background-color: var(--accent-color);
          border-color: var(--accent-color);
          transform: translateY(-2px);
        }

        .footer-links-col h3 {
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-white);
          margin-bottom: 1.75rem;
          font-weight: 600;
        }

        .footer-links-list {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .footer-links-list a {
          color: var(--text-light);
          font-size: 0.92rem;
          font-weight: 300;
        }

        .footer-links-list a:hover {
          color: var(--accent-color);
          padding-left: 4px;
        }

        /* Footer Bottom */
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 2.25rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        @media (max-width: 576px) {
          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
        }

        .copyright-text {
          color: #55555d;
          font-size: 0.82rem;
          font-weight: 300;
        }

        .scroll-top-btn {
          background: none;
          border: none;
          color: var(--text-light);
          font-family: var(--font-sans);
          font-weight: 500;
          font-size: 0.82rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          transition: var(--transition-fast);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .scroll-top-btn:hover {
          color: var(--accent-color);
          transform: translateY(-2px);
        }
      `}</style>
    </footer>
  );
}
