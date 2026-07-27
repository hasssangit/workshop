import React from 'react';
import { Calendar, Palette, Layers, Compass } from 'lucide-react';

export default function Services() {
  const servicesData = [
    {
      icon: <Calendar size={28} />,
      title: "Curated Exhibitions",
      tagline: "Seasonal Public Showcases",
      description: "We host seasonal curated exhibitions featuring both domestic and international contemporary visual artists, opening our doors for community reflection, discussion, and sensory exploration.",
      color: "gold"
    },
    {
      icon: <Palette size={28} />,
      title: "Art Masterclasses",
      tagline: "Private & Group Instruction",
      description: "Directed personally by Minha Maryam, our studio runs hands-on masterclasses. Learn charcoal anatomy, oil texture rendering, clay handbuilding, and abstract color balancing in intimate groups.",
      color: "dark"
    },
    {
      icon: <Layers size={28} />,
      title: "Bespoke Commissions",
      tagline: "Tailored Custom Canvas",
      description: "Commission original works custom-scaled to your space. Minha Maryam designs tailored paintings, drawings, and ceramic installations to match your interior design's light and materials.",
      color: "gold"
    },
    {
      icon: <Compass size={28} />,
      title: "Art Advisory & Curation",
      tagline: "Private Collection Sourcing",
      description: "Consultation services to help new and established collectors source, authenticate, frame, and light contemporary art, creating cohesive collections of lasting value.",
      color: "dark"
    }
  ];

  return (
    <section id="services" className="services-section section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-tag">Studio Services</span>
          <h2 className="section-title">What We Offer</h2>
          <p className="section-subtitle">
            ARTIDIO provides specialized artistic services designed to cultivate visual mastery and build personal collections of fine art.
          </p>
        </div>

        <div className="services-grid">
          {servicesData.map((service, idx) => (
            <div key={idx} className="service-card">
              <div className={`service-card-icon-container ${service.color === 'gold' ? 'gold-theme' : 'dark-theme'}`}>
                {service.icon}
              </div>
              <span className="service-tagline">{service.tagline}</span>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .services-section {
          background-color: #faf9f6;
          border-bottom: 1px solid var(--border-color);
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 3rem;
        }

        @media (max-width: 768px) {
          .services-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        .service-card {
          background: #ffffff;
          border: 1px solid var(--border-color);
          border-radius: 0px; /* Sharp architectural aesthetic */
          padding: 3rem 2.5rem;
          box-shadow: var(--shadow-sm);
          transition: var(--transition-normal);
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-premium);
          border-color: var(--accent-color);
        }

        .service-card-icon-container {
          width: 58px;
          height: 58px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.75rem;
          color: var(--text-white);
        }

        .service-card-icon-container.gold-theme {
          background: var(--accent-color);
          box-shadow: 0 8px 20px -6px rgba(197, 168, 92, 0.3);
        }

        .service-card-icon-container.dark-theme {
          background: var(--primary-color);
          box-shadow: 0 8px 20px -6px rgba(10, 10, 10, 0.2);
        }

        .service-tagline {
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          color: var(--text-light);
          letter-spacing: 0.1em;
          margin-bottom: 0.5rem;
          font-family: var(--font-sans);
        }

        .service-title {
          font-size: 1.65rem;
          margin-bottom: 1.15rem;
          font-weight: 500;
          letter-spacing: -0.01em;
        }

        .service-desc {
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.7;
          font-weight: 300;
        }
      `}</style>
    </section>
  );
}
