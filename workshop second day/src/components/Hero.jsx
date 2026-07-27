import React from 'react';
import { ArrowRight, Compass, Eye, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="glow-effect" style={{ top: '5%', left: '10%' }}></div>
      <div className="glow-effect" style={{ bottom: '10%', right: '10%', background: 'radial-gradient(circle, rgba(197, 168, 92, 0.05) 0%, rgba(197, 168, 92, 0) 70%)' }}></div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <div className="badge">
            <span className="badge-dot"></span>
            HIKMA HUB • EDUCATIONAL STUDIO PROJECT
          </div>
          <h1 className="hero-title">
            Scaling Impact, <br/>
            Not Just <span className="text-gradient">Size.</span>
          </h1>
          <p className="hero-subtitle">
            Hikma Hub is building a self-sustaining Islamic education ecosystem combining academics, administration, digital media, and technology. Support our ₹20 Lakhs studio project to empower thousands of students worldwide.
          </p>
          <div className="hero-actions">
            <a href="#presentation" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('open-presentation')); }} className="btn btn-primary">
              View Presentation Deck <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Support Project
            </a>
          </div>
        </div>

        {/* Studio Architectural Frame */}
        <div className="hero-frame-container">
          <div className="art-frame">
            <img src="/images/recording_studio.jpg" alt="Hikma Hub Recording Studio" className="art-frame-image" />
            <div className="art-frame-label glass">
              <div className="label-header">
                <h4>Main Recording Studio</h4>
                <span className="medium-badge">450 SQ.FT.</span>
              </div>
              <p className="artist-label">Hikma Hub Studio Facility, 2026</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          padding-top: 13rem;
          padding-bottom: 9rem;
          position: relative;
          background-color: var(--bg-main);
          overflow: hidden;
        }

        @media (max-width: 768px) {
          .hero-section {
            padding-top: 9rem;
            padding-bottom: 6rem;
          }
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 5rem;
          align-items: center;
        }

        @media (max-width: 1024px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: 4.5rem;
            text-align: center;
          }
        }

        .hero-content {
          max-width: 650px;
          z-index: 2;
        }

        @media (max-width: 1024px) {
          .hero-content {
            margin: 0 auto;
          }
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          background-color: var(--accent-light);
          border: 1px solid rgba(197, 168, 92, 0.15);
          color: var(--accent-color);
          font-family: var(--font-sans);
          font-weight: 600;
          font-size: 0.78rem;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          padding: 0.5rem 1.35rem;
          border-radius: 0px;
          margin-bottom: 2rem;
        }

        .badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: var(--accent-color);
          display: inline-block;
          animation: pulse 2.5s infinite;
        }

        @keyframes pulse {
          0% {
            transform: scale(0.9);
            box-shadow: 0 0 0 0 rgba(197, 168, 92, 0.6);
          }
          70% {
            transform: scale(1);
            box-shadow: 0 0 0 6px rgba(197, 168, 92, 0);
          }
          100% {
            transform: scale(0.9);
            box-shadow: 0 0 0 0 rgba(197, 168, 92, 0);
          }
        }

        .hero-title {
          font-size: 4.25rem;
          line-height: 1.15;
          letter-spacing: -0.03em;
          margin-bottom: 1.75rem;
          font-weight: 400;
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 3rem;
          }
        }

        .text-gradient {
          font-style: italic;
          color: var(--accent-color);
          font-family: var(--font-display);
        }

        .hero-subtitle {
          font-size: 1.15rem;
          color: var(--text-muted);
          margin-bottom: 3rem;
          line-height: 1.8;
          font-weight: 300;
        }

        .hero-actions {
          display: flex;
          gap: 1.25rem;
        }

        @media (max-width: 1024px) {
          .hero-actions {
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .hero-actions {
            flex-direction: column;
            align-items: stretch;
            padding: 0 1rem;
          }
        }

        /* Hero Art Frame Right Side */
        .hero-frame-container {
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 2;
        }

        .art-frame {
          position: relative;
          background: #ffffff;
          padding: 1.5rem;
          border: 1px solid #eae7e1;
          box-shadow: var(--shadow-premium);
          width: 100%;
          max-width: 380px;
          transition: var(--transition-slow);
        }

        .art-frame:hover {
          transform: rotate(1deg) translateY(-5px);
          box-shadow: 0 45px 90px -25px rgba(0, 0, 0, 0.1);
        }

        .art-frame-image {
          width: 100%;
          height: auto;
          aspect-ratio: 3/4;
          object-fit: cover;
          display: block;
        }

        .art-frame-label {
          margin-top: 1.25rem;
          padding: 1rem 1.25rem;
          border: 1px solid rgba(28, 29, 33, 0.05);
          text-align: left;
        }

        .label-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.25rem;
        }

        .label-header h4 {
          font-family: var(--font-display);
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--primary-color);
        }

        .medium-badge {
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-light);
          font-weight: 600;
        }

        .artist-label {
          font-size: 0.8rem;
          color: var(--text-light);
          font-weight: 500;
        }
      `}</style>
    </section>
  );
}
