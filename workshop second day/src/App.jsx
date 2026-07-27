import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Services from './components/Services';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Presentation from './components/Presentation';
import { Presentation as PresentationIcon, Download, Sparkles } from 'lucide-react';

function App() {
  const [showPresentation, setShowPresentation] = useState(true);

  React.useEffect(() => {
    const handleOpen = () => setShowPresentation(true);
    window.addEventListener('open-presentation', handleOpen);
    return () => window.removeEventListener('open-presentation', handleOpen);
  }, []);

  return (
    <>
      {/* Top Banner to launch Presentation */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 text-white py-2.5 px-4 text-center border-b border-emerald-500/30 fixed top-0 left-0 right-0 z-[1001] flex items-center justify-between text-xs md:text-sm">
        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </span>
          <span className="font-semibold text-amber-400">Hikma Hub Studio Project:</span>
          <span className="hidden md:inline text-slate-200">Architectural Concept, Mood Board & Donation Pitch Deck</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowPresentation(true)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-md"
          >
            <PresentationIcon className="w-3.5 h-3.5" /> Launch Presentation Deck
          </button>
          <a
            href="/hikma_hub_studio_pitch.pptx"
            download
            className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs transition-all"
          >
            <Download className="w-3.5 h-3.5" /> Download .pptx
          </a>
        </div>
      </div>

      <div className="pt-10">
        <Header />
        <main>
          <Hero />
          <About />
          <Gallery />
          <Services />
          <CTA />
          <Contact />
        </main>
        <Footer />
      </div>

      {showPresentation && (
        <Presentation onClose={() => setShowPresentation(false)} />
      )}
    </>
  );
}

export default App;

