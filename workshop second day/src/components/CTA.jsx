import React, { useState } from 'react';
import { Send, Check } from 'lucide-react';

export default function CTA() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 4000);
    }
  };

  return (
    <section className="cta-section section section-dark">
      <div className="glow-effect" style={{ top: '20%', right: '10%', opacity: 0.4 }}></div>
      <div className="container">
        <div className="cta-box glass-dark">
          <span className="cta-tag">Exclusive Access</span>
          <h2 className="cta-title">Join The Collector's List</h2>
          <p className="cta-desc">
            Subscribe to receive invitations to private gallery previews ("Vernissages"), workshop updates, and exclusive releases of new works by Minha Maryam.
          </p>

          {subscribed ? (
            <div className="cta-success">
              <div className="success-icon">
                <Check size={20} />
              </div>
              <p>You have successfully joined the Collector's List. Welcome to ARTIDIO.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="cta-form">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
                aria-label="Email address"
              />
              <button type="submit" className="btn btn-accent">
                Subscribe <Send size={14} />
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        .cta-section {
          background-color: var(--bg-dark);
          overflow: hidden;
          padding: 7.5rem 0;
        }

        .cta-box {
          border: 1px solid var(--border-color-dark);
          padding: 5.5rem 4rem;
          text-align: center;
          position: relative;
          z-index: 2;
          max-width: 900px;
          margin: 0 auto;
        }

        @media (max-width: 768px) {
          .cta-box {
            padding: 3.5rem 2rem;
          }
        }

        .cta-tag {
          display: inline-block;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: var(--accent-color);
          margin-bottom: 1.25rem;
          font-family: var(--font-sans);
        }

        .cta-title {
          font-size: 2.75rem;
          color: var(--text-white);
          margin-bottom: 1.25rem;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .cta-title {
            font-size: 2.15rem;
          }
        }

        .cta-desc {
          color: var(--text-light);
          max-width: 580px;
          margin: 0 auto 3rem;
          font-size: 1.05rem;
          line-height: 1.7;
          font-weight: 300;
        }

        /* Form */
        .cta-form {
          display: flex;
          max-width: 550px;
          margin: 0 auto;
          gap: 0;
          border: 1px solid rgba(255, 255, 255, 0.15);
          background-color: rgba(10, 10, 10, 0.5);
          transition: var(--transition-normal);
        }

        .cta-form:focus-within {
          border-color: var(--accent-color);
          box-shadow: 0 0 0 3px rgba(197, 168, 92, 0.15);
        }

        @media (max-width: 576px) {
          .cta-form {
            flex-direction: column;
            border: none;
            background-color: transparent;
            gap: 1rem;
          }
        }

        .cta-form input {
          flex-grow: 1;
          background: transparent;
          border: none;
          padding: 1.15rem 1.5rem;
          color: var(--text-white);
          font-size: 0.95rem;
          outline: none;
        }

        .cta-form input::placeholder {
          color: #55555d;
        }

        @media (max-width: 576px) {
          .cta-form input {
            border: 1px solid rgba(255, 255, 255, 0.15);
            background-color: rgba(10, 10, 10, 0.5);
          }
        }

        .cta-form button {
          border-radius: 0px;
          border: none;
        }

        /* Success State */
        .cta-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          animation: fadeIn 0.4s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .cta-success .success-icon {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background-color: rgba(197, 168, 92, 0.1);
          border: 1px solid rgba(197, 168, 92, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-color);
        }

        .cta-success p {
          color: var(--text-white);
          font-weight: 500;
          font-size: 1rem;
        }
      `}</style>
    </section>
  );
}
