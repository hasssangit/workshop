import React, { useState } from 'react';
import { X, Search, Info } from 'lucide-react';

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [activeArtwork, setActiveArtwork] = useState(null);

  const artworks = [
    {
      id: 1,
      title: "Whispers of Ochre",
      category: "paintings",
      medium: "Oil and Gold Leaf on Belgian Canvas",
      dimensions: "90 x 120 cm",
      year: "2026",
      price: "$3,200",
      image: "/abstract_oil.jpg",
      description: "A profound study of material texture and layered color fields. Thick impasto paint layers of slate grey are split by shimmering fissures of high-purity gold leaf and deep royal blue, invoking feelings of geologic time and spiritual discovery."
    },
    {
      id: 2,
      title: "Melted Monolith",
      category: "sculptures",
      medium: "Coarse Grogged Terracotta and Matte Clay Glaze",
      dimensions: "45 x 30 cm",
      year: "2026",
      price: "$1,850",
      image: "/ceramic_sculpture.jpg",
      description: "An organic contemporary ceramic work that explores empty space and gravity. Its flowing, undulating curves reflect natural geological erosion, utilizing a rough matte clay finish that reacts dynamically to changing gallery light."
    },
    {
      id: 3,
      title: "Orbiting Dreams",
      category: "digital",
      medium: "Archival Pigment Print on Cotton Rag Paper",
      dimensions: "60 x 80 cm",
      year: "2026",
      price: "$950 (Edition of 10)",
      image: "/surreal_digital.jpg",
      description: "A surreal digital collage that plays with cosmic geometry. A floating, glowing pearl sits suspended above an absolutely still mirrored body of water under a violet-tinged, mist-shrouded horizon, suggesting an quiet, infinite inner landscape."
    },
    {
      id: 4,
      title: "Shadows of Thought",
      category: "charcoal",
      medium: "Vine Charcoal and Carbon Pencil on Heavyweight Fabriano Paper",
      dimensions: "50 x 70 cm",
      year: "2026",
      price: "$1,400",
      image: "/charcoal_sketch.jpg",
      description: "An intensely expressive charcoal portrait capturing a moment of profound introspection. The harsh chiaroscuro shadows emphasize the skeletal contours of the face, leaving room for raw textures and dramatic smudges to guide the emotional response."
    }
  ];

  const filteredArtworks = filter === 'all'
    ? artworks
    : artworks.filter(art => {
        if (filter === 'paintings') return art.category === 'paintings';
        if (filter === 'sculptures') return art.category === 'sculptures';
        if (filter === 'other') return art.category === 'digital' || art.category === 'charcoal';
        return true;
      });

  return (
    <section id="gallery" className="gallery-section section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-tag">Exhibition Space</span>
          <h2 className="section-title">The Studio Gallery</h2>
          <p className="section-subtitle">
            An exclusive selection of original artworks currently on display at the studio, ranging from physical textures to digital surrealism.
          </p>
        </div>

        {/* Gallery Filters */}
        <div className="gallery-filters">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Works
          </button>
          <button 
            className={`filter-btn ${filter === 'paintings' ? 'active' : ''}`}
            onClick={() => setFilter('paintings')}
          >
            Paintings
          </button>
          <button 
            className={`filter-btn ${filter === 'sculptures' ? 'active' : ''}`}
            onClick={() => setFilter('sculptures')}
          >
            Sculptures
          </button>
          <button 
            className={`filter-btn ${filter === 'other' ? 'active' : ''}`}
            onClick={() => setFilter('other')}
          >
            Digital & Charcoal
          </button>
        </div>

        {/* Art Grid */}
        <div className="gallery-grid">
          {filteredArtworks.map((art) => (
            <div 
              key={art.id} 
              className="gallery-item-card"
              onClick={() => setActiveArtwork(art)}
            >
              <div className="gallery-img-container">
                <img src={art.image} alt={art.title} className="gallery-img" />
                <div className="gallery-hover-overlay">
                  <div className="overlay-info">
                    <Search size={20} className="overlay-icon" />
                    <span>View Details</span>
                  </div>
                </div>
              </div>
              <div className="gallery-info">
                <h3>{art.title}</h3>
                <div className="info-meta">
                  <span className="meta-medium">{art.medium}</span>
                  <span className="meta-year">{art.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeArtwork && (
        <div className="lightbox-backdrop" onClick={() => setActiveArtwork(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setActiveArtwork(null)} aria-label="Close details">
              <X size={24} />
            </button>
            
            <div className="lightbox-grid">
              <div className="lightbox-image-panel">
                <img src={activeArtwork.image} alt={activeArtwork.title} className="lightbox-image" />
              </div>
              
              <div className="lightbox-details-panel">
                <div className="details-header">
                  <span className="details-tag">{activeArtwork.category}</span>
                  <h2>{activeArtwork.title}</h2>
                  <p className="details-artist">By Minha Maryam • {activeArtwork.year}</p>
                </div>
                
                <div className="details-specs">
                  <div className="spec-item">
                    <strong>Medium</strong>
                    <span>{activeArtwork.medium}</span>
                  </div>
                  <div className="spec-item">
                    <strong>Dimensions</strong>
                    <span>{activeArtwork.dimensions}</span>
                  </div>
                  <div className="spec-item">
                    <strong>Price / Availability</strong>
                    <span className="spec-price">{activeArtwork.price}</span>
                  </div>
                </div>
                
                <div className="details-desc">
                  <h3>Curator's Note</h3>
                  <p>{activeArtwork.description}</p>
                </div>
                
                <a href={`#contact?subject=Inquiry: ${activeArtwork.title}`} className="btn btn-primary details-btn" onClick={() => setActiveArtwork(null)}>
                  Inquire About This Work
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .gallery-section {
          background-color: var(--bg-main);
          border-bottom: 1px solid var(--border-color);
        }

        .gallery-filters {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          margin-bottom: 4.5rem;
          flex-wrap: wrap;
        }

        .filter-btn {
          font-family: var(--font-sans);
          font-weight: 500;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          padding: 0.65rem 1.75rem;
          border-radius: 0px;
          border: 1px solid var(--border-color);
          background-color: transparent;
          color: var(--text-muted);
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .filter-btn:hover {
          color: var(--primary-color);
          border-color: var(--primary-color);
        }

        .filter-btn.active {
          background-color: var(--primary-color);
          color: var(--text-white);
          border-color: var(--primary-color);
        }

        /* Gallery Grid */
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 3.5rem;
        }

        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }

        .gallery-item-card {
          cursor: pointer;
          background-color: #ffffff;
          padding: 1.25rem;
          border: 1px solid var(--border-color);
          transition: var(--transition-normal);
        }

        .gallery-item-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
          border-color: var(--accent-color);
        }

        .gallery-img-container {
          position: relative;
          width: 100%;
          overflow: hidden;
          background-color: #f7f6f2;
          aspect-ratio: 3/4;
        }

        .gallery-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: var(--transition-slow);
        }

        .gallery-item-card:hover .gallery-img {
          transform: scale(1.03);
        }

        .gallery-hover-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(10, 10, 10, 0.4);
          opacity: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-normal);
        }

        .gallery-item-card:hover .gallery-hover-overlay {
          opacity: 1;
        }

        .overlay-info {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-white);
          font-family: var(--font-sans);
          font-weight: 500;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          transform: translateY(10px);
          transition: var(--transition-normal);
        }

        .gallery-item-card:hover .overlay-info {
          transform: translateY(0);
        }

        .overlay-icon {
          stroke-width: 1.5;
        }

        .gallery-info {
          padding-top: 1.25rem;
          text-align: left;
        }

        .gallery-info h3 {
          font-size: 1.35rem;
          font-weight: 500;
          color: var(--primary-color);
          margin-bottom: 0.3rem;
        }

        .info-meta {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 300;
        }

        .meta-medium {
          font-style: italic;
        }

        .meta-year {
          font-family: var(--font-display);
        }

        /* Lightbox Modal */
        .lightbox-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(10, 10, 10, 0.9);
          backdrop-filter: blur(8px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2.5rem;
        }

        @media (max-width: 768px) {
          .lightbox-backdrop {
            padding: 1rem;
          }
        }

        .lightbox-content {
          position: relative;
          background-color: #faf9f6;
          width: 100%;
          max-width: 1000px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 50px 100px rgba(0, 0, 0, 0.5);
          animation: modalFadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes modalFadeIn {
          0% { transform: scale(0.96); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }

        .lightbox-close {
          position: absolute;
          top: 1.25rem;
          right: 1.25rem;
          background: #ffffff;
          border: 1px solid var(--border-color);
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--primary-color);
          z-index: 10;
          transition: var(--transition-fast);
        }

        .lightbox-close:hover {
          background-color: var(--primary-color);
          color: var(--text-white);
        }

        .lightbox-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          min-height: 70vh;
        }

        @media (max-width: 900px) {
          .lightbox-grid {
            grid-template-columns: 1fr;
          }
        }

        .lightbox-image-panel {
          background-color: #f0ede5;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2.5rem;
        }

        @media (max-width: 768px) {
          .lightbox-image-panel {
            padding: 1.5rem;
          }
        }

        .lightbox-image {
          max-width: 100%;
          max-height: 70vh;
          object-fit: contain;
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }

        .lightbox-details-panel {
          padding: 3.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          border-left: 1px solid var(--border-color);
        }

        @media (max-width: 900px) {
          .lightbox-details-panel {
            border-left: none;
            border-top: 1px solid var(--border-color);
            padding: 2.5rem;
          }
        }

        .details-header {
          margin-bottom: 2rem;
        }

        .details-tag {
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          color: var(--accent-color);
          letter-spacing: 0.15em;
          display: inline-block;
          margin-bottom: 0.5rem;
        }

        .details-header h2 {
          font-size: 2.5rem;
          font-weight: 500;
          line-height: 1.15;
          margin-bottom: 0.35rem;
        }

        .details-artist {
          font-size: 0.9rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .details-specs {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          padding: 1.5rem 0;
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
          margin-bottom: 2rem;
        }

        .spec-item {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
        }

        .spec-item strong {
          color: var(--text-muted);
          font-weight: 500;
        }

        .spec-item span {
          color: var(--primary-color);
          font-weight: 400;
        }

        .spec-item .spec-price {
          color: var(--accent-color);
          font-weight: 600;
          font-family: var(--font-display);
          font-size: 1.05rem;
        }

        .details-desc {
          margin-bottom: 2.5rem;
        }

        .details-desc h3 {
          font-size: 0.95rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--primary-color);
          margin-bottom: 0.75rem;
          font-weight: 600;
        }

        .details-desc p {
          color: var(--text-muted);
          font-size: 0.92rem;
          line-height: 1.6;
          font-weight: 300;
        }

        .details-btn {
          width: 100%;
        }
      `}</style>
    </section>
  );
}
