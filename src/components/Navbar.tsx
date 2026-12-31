import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X, ArrowUpRight, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import { EASE_PREMIUM } from './MotionPrimitives';

interface NavbarProps {
  onQuoteClick: () => void;
}

const NAV_LINKS = [
  { id: 'inicio', label: 'Inicio', href: '#inicio' },
  { id: 'nosotros', label: 'Nosotros', href: '#nosotros' },
  { id: 'unidades', label: 'Unidades', href: '#unidades' },
  { id: 'servicios', label: 'Servicios', href: '#servicios' },
  { id: 'galeria', label: 'Galería', href: '#galeria' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
];

export const Navbar: React.FC<NavbarProps> = ({ onQuoteClick }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? 'border-slate-200 bg-white/95 shadow-md shadow-slate-200/50 backdrop-blur-md'
          : 'border-slate-200/80 bg-white/90 backdrop-blur-md'
      }`}
    >
      {/* Top scroll progress indicator */}
      <motion.div
        className="pointer-events-none absolute top-0 right-0 left-0 h-[3px] origin-left bg-gradient-to-r from-blue-900 via-blue-600 to-orange-500"
        style={{ scaleX }}
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          onClick={() => handleLinkClick('inicio')}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Armadora Leolca Inicio"
        >
          <div className="flex h-11 w-14 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white p-0.5 shadow-xs transition-transform duration-300 group-hover:scale-105">
            <img
              src={BUSINESS_INFO.logoSrc}
              alt="Logo LEOLCA Remolques"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-base font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-blue-900 sm:text-lg">
              {BUSINESS_INFO.brandName}
            </span>
            <span className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Ahuazotepec, Puebla
            </span>
          </div>
        </a>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Navegación principal"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleLinkClick(item.id)}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-blue-900'
                    : 'text-slate-600 hover:text-blue-900'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-blue-100 bg-blue-50/90"
                  />
                )}
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            href={BUSINESS_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-2xs transition-colors hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-900"
          >
            <MessageSquare className="h-4 w-4 text-blue-700" />
            Facebook
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
          </motion.a>
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={onQuoteClick}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-orange-600 px-4.5 py-2 text-sm font-bold text-white shadow-sm shadow-orange-600/20 transition-colors hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
          >
            Cotizar Unidad
          </motion.button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 lg:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EASE_PREMIUM }}
            className="overflow-hidden border-t border-slate-200 bg-white shadow-lg lg:hidden"
          >
            <div className="px-4 py-4">
              <nav className="flex flex-col gap-1" aria-label="Menú móvil">
                {NAV_LINKS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => handleLinkClick(item.id)}
                      className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-blue-50 text-blue-900'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-blue-900'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>
              <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100"
                >
                  <MessageSquare className="h-4 w-4 text-blue-700" />
                  Perfil Oficial en Facebook
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onQuoteClick();
                  }}
                  className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-700"
                >
                  Solicitar Cotización
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
