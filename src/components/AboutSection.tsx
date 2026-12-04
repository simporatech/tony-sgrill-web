import React from 'react';
import { Link } from 'react-router-dom';
import { Beef, Pizza, Sandwich, Coffee, UtensilsCrossed, ArrowRight, Phone, MapPin } from 'lucide-react';
import { SITE_CONTENT } from '../data/restaurantData';
import { useCallModal } from '../context/CallModalContext';

const QUICK_CATEGORY_LINKS = [
  { label: 'Cortes a la Parrilla', to: '/menu?categoria=asados-y-carnes', icon: Beef },
  { label: 'Pizzas & Pastas', to: '/menu?categoria=pizzas-y-lasanas', icon: Pizza },
  { label: 'Burgers & Antojitos', to: '/menu?categoria=antojitos-y-cenas', icon: Sandwich },
  { label: 'Desayunos (7–11 AM)', to: '/menu?categoria=desayunos', icon: Coffee },
  { label: 'Mariscos & Sopas', to: '/menu?categoria=mariscos-y-sopas', icon: UtensilsCrossed },
];

export const AboutSection: React.FC = () => {
  const about = SITE_CONTENT.about;
  const { openCallModal } = useCallModal();

  return (
    <section
      id="nosotros"
      className="relative bg-[#0a0a0a] text-white px-4 sm:px-6 lg:px-8 py-8 sm:py-12 border-t border-white/[0.05]"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Architectural Facade Showcase Card */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-2xl border border-white/15 bg-[#121212] shadow-xl overflow-hidden group">
              <img
                src="/images/fachada-tonys-grill.jpg"
                alt="Fachada de Tony's Grill en Zona 6, Colonia Las Lomas, Chiquimula"
                loading="lazy"
                className="w-full h-52 sm:h-64 lg:h-[420px] object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#080808]/85 backdrop-blur-md border border-[#EBFA00]/40 text-[11px] sm:text-xs font-semibold text-white shadow-lg">
                  <MapPin className="w-3.5 h-3.5 text-[#D90302] shrink-0" />
                  <span>Zona 6, Colonia Las Lomas, Chiquimula</span>
                </span>
              </div>
            </div>
          </div>

          {/* Story, Category Pills & Direct CTAs */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            {/* Concise Brand Story */}
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-zinc-500 font-medium block mb-2.5">
                {about.eyebrow}
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
                {about.title} <span className="text-[#D90302]">{about.titleAccent}</span>
              </h2>
              <p className="mt-3.5 text-base sm:text-lg text-zinc-400 font-light leading-relaxed">
                {about.description}
              </p>
            </div>

            {/* Functional Category Jump Pills */}
            <div className="flex flex-wrap gap-2.5">
              {QUICK_CATEGORY_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#121212] hover:bg-[#1a1a1f] border border-white/15 hover:border-[#D90302]/70 text-xs sm:text-sm font-semibold text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Icon className="w-4 h-4 text-[#D90302]" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Direct CTA Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/[0.06]">
              <Link
                to="/menu"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D90302] hover:bg-[#b00201] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#D90302]/25"
              >
                <span>Explorar Menú Completo</span>
                <ArrowRight className="w-4 h-4 text-[#EBFA00]" />
              </Link>

              <button
                type="button"
                onClick={() => openCallModal()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#141416] hover:bg-[#1d1d22] text-white text-xs sm:text-sm font-bold uppercase tracking-wider border border-white/20 hover:border-[#EBFA00]/60 transition-all cursor-pointer"
              >
                <Phone className="w-4 h-4 text-[#EBFA00]" />
                <span>Llamar para Ordenar</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
