import React from 'react';
import { Shield, Eye, Award, Check } from 'lucide-react';

export default function About() {
  const points = [
    "Original curation of contemporary and experimental paintings.",
    "Exquisite handcrafted ceramic sculptures and installations.",
    "Bespoke private art commissions for residences and businesses.",
    "Hands-on masterclasses in oil, clay modelling, and sketching.",
    "Open exhibitions fostering collaborative local art communities."
  ];

  return (
    <section id="about" className="about-section section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-tag">The Curator & Studio</span>
          <h2 className="section-title">Behind the Canvas</h2>
          <p className="section-subtitle">
            ARTIDIO is a private contemporary fine art gallery and workshop hub founded and curated by visual artist Minha Maryam.
          </p>
        </div>

        <div className="grid-2 about-grid">
          <div className="about-content">
            <h3 className="about-subtitle">Tactile Aesthetics & Modern Visions</h3>
            <p className="about-desc">
              At ARTIDIO, we believe that art is a visceral language. Directed by Minha Maryam, our studio acts as both a showcase for original, textured canvases and a workshop space dedicated to teaching physical techniques.
            </p>
            <p className="about-desc">
              We specialize in oil paintings that explore raw natural ochre tones, minimalist ceramic sculptures that utilize negative space, and evocative charcoal figure drawings. Our goal is to bridge traditional textures with modern visual concepts.
            </p>

            <ul className="points-list">
              {points.map((point, index) => (
                <li key={index} className="point-item">
                  <Check size={16} className="point-icon" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="about-cards">
            <div className="about-card">
              <div className="about-card-icon gold-bg">
                <Award size={20} />
              </div>
              <div className="about-card-text">
                <h4>Minha Maryam's Vision</h4>
                <p>To establish a sensory-rich environment where artists and collectors explore texture, form, and light in their purest state.</p>
              </div>
            </div>

            <div className="about-card">
              <div className="about-card-icon dark-bg">
                <Eye size={20} />
              </div>
              <div className="about-card-text">
                <h4>Tactile Honesty</h4>
                <p>Every piece curated within our studio prioritizes physical texture—using heavy impasto palette knives, natural raw clay, and fine grain charcoal.</p>
              </div>
            </div>

            <div className="about-card">
              <div className="about-card-icon gold-bg">
                <Shield size={20} />
              </div>
              <div className="about-card-text">
                <h4>Creative Sanctuary</h4>
                <p>Through our elite masterclasses and seasonal gallery openings, we provide a quiet space for creative minds to refine their techniques.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-section {
          background-color: #faf8f5;
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
        }

        .about-grid {
          align-items: center;
          gap: 5rem;
        }

        .about-subtitle {
          font-size: 2rem;
          margin-bottom: 1.5rem;
          line-height: 1.3;
          font-weight: 500;
          color: var(--primary-color);
        }

        .about-desc {
          color: var(--text-muted);
          margin-bottom: 1.5rem;
          font-size: 1.05rem;
          font-weight: 300;
          line-height: 1.7;
        }

        .points-list {
          margin-top: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .point-item {
          display: flex;
          align-items: flex-start;
          gap: 0.85rem;
          font-weight: 500;
          color: var(--primary-color);
          font-size: 0.95rem;
        }

        .point-icon {
          color: var(--accent-color);
          flex-shrink: 0;
          margin-top: 4px;
        }

        /* Right Side Cards */
        .about-cards {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }

        .about-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 0px; /* Sharp architectural aesthetic */
          padding: 2rem;
          display: flex;
          gap: 1.5rem;
          box-shadow: var(--shadow-sm);
          transition: var(--transition-normal);
        }

        .about-card:hover {
          transform: translateX(5px);
          box-shadow: var(--shadow-md);
          border-color: var(--accent-color);
        }

        .about-card-icon {
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: var(--text-white);
        }

        .gold-bg {
          background-color: var(--accent-color);
        }

        .dark-bg {
          background-color: var(--primary-color);
        }

        .about-card-text h4 {
          font-size: 1.15rem;
          margin-bottom: 0.45rem;
          font-weight: 600;
        }

        .about-card-text p {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.6;
          font-weight: 300;
        }
      `}</style>
    </section>
  );
}
