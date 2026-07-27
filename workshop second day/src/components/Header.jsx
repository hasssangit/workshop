import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`header-container ${isScrolled ? 'scrolled glass' : ''}`}>
      <div className="header-content container">
        <a href="#home" className="logo-link">
          <span className="logo-text">HIKMA HUB</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="nav-link">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="cta-wrapper">
          <a href="#contact" className="btn btn-primary btn-sm btn-header">
            Book Viewing
          </a>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-toggle" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${isOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-list">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                className="mobile-nav-link" 
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <a 
              href="#contact" 
              className="btn btn-primary mobile-cta" 
              onClick={() => setIsOpen(false)}
            >
              Book Viewing
            </a>
          </li>
        </ul>
      </div>

      <style>{`
        .header-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          transition: var(--transition-normal);
          background-color: transparent;
          border-bottom: 1px solid transparent;
          padding: 1.75rem 0;
        }

        .header-container.scrolled {
          padding: 1.15rem 0;
          border-bottom: 1px solid var(--border-color);
          background-color: rgba(250, 249, 246, 0.85);
          box-shadow: var(--shadow-sm);
        }

        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo-text {
          font-family: var(--font-display);
          font-size: 1.65rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: var(--primary-color);
          text-transform: uppercase;
        }

        .desktop-nav {
          display: block;
        }

        .nav-list {
          display: flex;
          align-items: center;
          gap: 2.5rem;
        }

        .nav-link {
          font-family: var(--font-sans);
          font-weight: 500;
          font-size: 0.88rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          position: relative;
          padding: 0.4rem 0;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background-color: var(--accent-color);
          transition: var(--transition-normal);
        }

        .nav-link:hover {
          color: var(--primary-color);
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .cta-wrapper {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--primary-color);
          cursor: pointer;
          padding: 0.25rem;
        }

        /* Mobile Drawer */
        .mobile-drawer {
          position: fixed;
          top: 80px;
          left: 0;
          width: 100%;
          height: calc(100vh - 80px);
          background-color: #faf9f6;
          z-index: 999;
          transform: translateY(-100%);
          opacity: 0;
          visibility: hidden;
          transition: var(--transition-normal);
          padding: 3rem 2rem;
          border-top: 1px solid var(--border-color);
        }

        .mobile-drawer.open {
          transform: translateY(0);
          opacity: 1;
          visibility: visible;
        }

        .mobile-nav-list {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2.25rem;
        }

        .mobile-nav-link {
          font-family: var(--font-display);
          font-weight: 500;
          font-size: 1.5rem;
          color: var(--primary-color);
          letter-spacing: 0.05em;
        }

        .mobile-nav-link:hover {
          color: var(--accent-color);
        }

        .mobile-cta {
          margin-top: 1.5rem;
          width: 220px;
        }

        @media (max-width: 992px) {
          .desktop-nav {
            display: none;
          }
          
          .btn-header {
            display: none;
          }
          
          .mobile-toggle {
            display: block;
          }
        }
      `}</style>
    </header>
  );
}
