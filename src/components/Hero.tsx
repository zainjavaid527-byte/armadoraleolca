import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import { AnimatedCounter, EASE_PREMIUM } from './MotionPrimitives';

interface HeroProps {
  onQuoteClick: () => void;
}

const HERO_SHOWCASE_ITEMS = [
  {
    id: 'plataforma-azul',
    label: 'Plataforma Azul',
    title: 'Plataforma Semirremolque Doble Eje',
    spec: '40, 42 y 45 pies · Rines de aluminio',
    src: '/images/cover-plataforma-azul.png',
    alt: 'Plataforma semirremolque azul marino fabricada por Armadora Leolca acoplada a tractocamión',
  },
  {
    id: 'jaula-vaquera',
    label: 'Jaula Vaquera',
    title: 'Jaula Vaquera Ganadera Tándem',
    spec: 'Frente en lámina antiderrapante · Arcos para lona',
    src: '/images/jaula-vaquera-2.jpg',
    alt: 'Jaula vaquera azul doble eje fabricada por Armadora Leolca',
  },
  {
    id: 'plataforma-naranja',
    label: 'Plataforma Bitono',
    title: 'Plataforma con Faldón y Redilas',
    spec: 'Chasis naranja seguridad · Loderas LEOLCA',
    src: '/images/plataforma-naranja-2.jpg',
    alt: 'Plataforma naranja con redilas blancas y loderas LEOLCA',
  },
  {
    id: 'carroceria-redilas',
    label: 'Redilas Camión',
    title: 'Carrocería de Redilas sobre Chasis',
    spec: 'Estructura reforzada · Defensa trasera integrada',
    src: '/images/redilas-azul-lateral.jpg',
    alt: 'Camión con carrocería de redilas azul fabricada en taller Armadora Leolca',
  },
];

export const Hero: React.FC<HeroProps> = ({ onQuoteClick }) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  const activeSlide = HERO_SHOWCASE_ITEMS[activeSlideIndex];

  return (
    <section
      ref={heroRef}
      id="inicio"
      className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-50 via-white to-white pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16"
    >
      {/* Subtle architectural dot pattern & soft light ambient accents */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute top-20 -right-24 h-72 w-72 rounded-full bg-orange-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_PREMIUM }}
              className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-blue-900 shadow-2xs backdrop-blur-xs"
            >
              <MapPin className="h-3.5 w-3.5 text-orange-600" />
              <span>Fabricación directa en Ahuazotepec, Puebla</span>
            </motion.div>

            <div className="mt-5 overflow-hidden">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.08, ease: EASE_PREMIUM }}
                className="font-display text-3xl leading-[1.1] font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[3.25rem]"
              >
                Fabricación de{' '}
                <span className="bg-gradient-to-r from-blue-900 via-blue-700 to-blue-900 bg-clip-text text-transparent">
                  Equipos de Remolque
                </span>{' '}
                para Carga Pesada
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: EASE_PREMIUM }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              <strong className="font-semibold text-slate-900">
                {BUSINESS_INFO.legalName}
              </strong>{' '}
              es una empresa 100% mexicana dedicada al diseño y fabricación de{' '}
              <span className="font-medium text-slate-800">
                plataformas semirremolque, jaulas vaqueras, trailas utilitarias y
                carrocerías de redilas
              </span>{' '}
              construidas para resistir las rutas de México.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26, ease: EASE_PREMIUM }}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onQuoteClick}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-orange-600/20 transition-colors hover:bg-orange-700"
              >
                Cotizar Unidad a la Medida
                <ArrowRight className="h-4 w-4" />
              </motion.button>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#unidades"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 shadow-xs transition-colors hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-900"
              >
                Ver Unidades Fabricadas
              </motion.a>
            </motion.div>

            {/* Verified factual highlights + animated counters */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: EASE_PREMIUM }}
              className="mt-9 grid grid-cols-3 gap-3 border-t border-slate-200 pt-6"
            >
              <div className="rounded-xl border border-slate-100 bg-white/80 p-3 shadow-2xs">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-700" />
                  <span className="font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                    <AnimatedCounter target={100} suffix="%" />
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-slate-600">
                  Empresa Mexicana
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-white/80 p-3 shadow-2xs">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-orange-600" />
                  <span className="font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                    <AnimatedCounter target={3} /> NOM
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-slate-600">
                  Normas SCT vigentes
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-white/80 p-3 shadow-2xs">
                <div className="flex items-center gap-1.5">
                  <Truck className="h-4 w-4 shrink-0 text-blue-700" />
                  <span className="font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                    <AnimatedCounter target={4} /> Líneas
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-slate-600">
                  Fabricación a medida
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: EASE_PREMIUM }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-200/80">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-100">
                <motion.div style={{ y: imageY }} className="h-full w-full">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeSlide.id}
                      src={activeSlide.src}
                      alt={activeSlide.alt}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE_PREMIUM }}
                      className="h-full w-full object-cover object-center"
                    />
                  </AnimatePresence>
                </motion.div>

                {/* Light frosted info badge */}
                <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/80 bg-white/92 px-3.5 py-2.5 shadow-sm backdrop-blur-md">
                  <div>
                    <p className="font-display text-xs font-bold text-slate-900 sm:text-sm">
                      {activeSlide.title}
                    </p>
                    <p className="text-[11px] font-medium text-slate-600">
                      {activeSlide.spec}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-900">
                    <Sparkles className="h-3 w-3 text-orange-600" />
                    Trabajo Real
                  </span>
                </div>
              </div>

              {/* Interactive unit preview switcher */}
              <div
                className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4"
                role="tablist"
                aria-label="Vista previa de unidades fabricadas"
              >
                {HERO_SHOWCASE_ITEMS.map((item, idx) => {
                  const isSelected = idx === activeSlideIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveSlideIndex(idx)}
                      className={`relative cursor-pointer rounded-xl border px-2.5 py-2 text-left transition-all ${
                        isSelected
                          ? 'border-blue-300 bg-blue-50/80 shadow-2xs'
                          : 'border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-white'
                      }`}
                    >
                      <span
                        className={`block truncate text-xs font-bold ${
                          isSelected ? 'text-blue-950' : 'text-slate-700'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-[10px] font-medium text-slate-500">
                        Ver fotografía
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
