import React from 'react';
import { Utensils, Phone } from 'lucide-react';
import { SITE_CONTENT } from '../data/restaurantData';
import { useCallModal } from '../context/CallModalContext';

export const Hero: React.FC = () => {
  const { openCallModal } = useCallModal();
  const hero = SITE_CONTENT.hero;

  return (
    <section 
      id="inicio"
      className="relative min-h-[65vh] sm:min-h-screen flex items-center justify-center overflow-hidden bg-[#080808] px-4 sm:px-6 lg:px-8 pt-24 pb-10 sm:py-20"
    >
      {/* Background Image with Subtle Bottom Transition Gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src={hero.bgImageUrl}
          alt="Fachada Tony's Grill Chiquimula"
          className="w-full h-full object-cover object-center brightness-110 contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/35 to-black/20" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        
        {/* Main Headline */}
        <div>
          <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-zinc-200 mb-4 block [text-shadow:0_2px_16px_rgba(0,0,0,0.95),0_4px_32px_rgba(0,0,0,0.85)]">
            {hero.tagline}
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[1.05] [text-shadow:0_2px_16px_rgba(0,0,0,0.95),0_4px_32px_rgba(0,0,0,0.85)]">
            {hero.headlineMain} <br />
            <span className="text-[#D90302]">{hero.headlineAccent}</span> <br />
            <span className="font-serif italic font-light text-3xl sm:text-5xl md:text-6xl text-zinc-100">
              {hero.headlineCity}
            </span>
          </h1>
        </div>

        {/* Grounded & Elegant Subheadline */}
        <p className="mt-6 sm:mt-8 text-sm sm:text-lg text-zinc-100 max-w-2xl font-light leading-relaxed text-balance [text-shadow:0_2px_16px_rgba(0,0,0,0.95),0_4px_32px_rgba(0,0,0,0.85)]">
          {hero.subheadline}
        </p>

        {/* Primary CTAs: Phone Call Conversion First */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => openCallModal()}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#D90302] hover:bg-[#b00201] text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2.5 shadow-lg shadow-[#D90302]/30 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
          >
            <Phone className="w-4 h-4 text-[#EBFA00]" />
            <span>Llamar para Ordenar</span>
          </button>

          <a
            href="/menu"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-xs sm:text-sm uppercase tracking-wider border border-white/20 hover:border-white/40 transition-all flex items-center justify-center gap-2.5 backdrop-blur-sm"
          >
            <Utensils className="w-4 h-4 text-[#EBFA00]" />
            <span>{hero.ctaMenuText || 'Ver Menú'}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
