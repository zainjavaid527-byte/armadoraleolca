import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/businessData';
import { EASE_PREMIUM, Reveal, TextReveal } from './MotionPrimitives';

const GALLERY_FILTERS = [
  'Todas',
  'Plataformas',
  'Jaulas Vaqueras',
  'Trailas',
  'Carrocerías',
] as const;

type GalleryFilter = (typeof GALLERY_FILTERS)[number];

const FEATURED_BENTO_IDS = new Set(['gal-1', 'gal-6', 'gal-12']);

export const GallerySection: React.FC = () => {
  const [filter, setFilter] = useState<GalleryFilter>('Todas');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visiblePhotos: GalleryPhoto[] =
    filter === 'Todas'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === filter);

  const activePhoto =
    selectedIndex !== null ? visiblePhotos[selectedIndex] ?? null : null;

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex(
      (selectedIndex - 1 + visiblePhotos.length) % visiblePhotos.length
    );
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % visiblePhotos.length);
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex(
          (prev) =>
            prev !== null
              ? (prev - 1 + visiblePhotos.length) % visiblePhotos.length
              : null
        );
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev !== null ? (prev + 1) % visiblePhotos.length : null
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, visiblePhotos.length]);

  return (
    <section
      id="galeria"
      className="border-t border-slate-200 bg-slate-50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3.5 py-1 text-xs font-bold tracking-wide text-blue-900 uppercase shadow-2xs">
                <Camera className="h-3.5 w-3.5 text-orange-600" />
                Nuestros Trabajos Reales
              </span>
            </Reveal>
            <TextReveal className="mt-3" delay={0.06}>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Galería de Entregas y Taller
              </h2>
            </TextReveal>
            <Reveal delay={0.12}>
              <p className="mt-3 text-base text-slate-600 sm:text-lg">
                Explora las fotografías reales de plataformas, jaulas vaqueras,
                trailas y carrocerías fabricadas por Armadora Leolca. Haz clic
                en cualquier imagen para abrir el visor completo.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="shrink-0">
            <div className="inline-flex flex-wrap gap-1 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xs lg:flex-nowrap">
              {GALLERY_FILTERS.map((item) => {
                const isSelected = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setFilter(item);
                      setSelectedIndex(null);
                    }}
                    className={`relative cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-colors sm:text-[13px] ${
                      isSelected
                        ? 'text-white'
                        : 'text-slate-700 hover:text-orange-700'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="gallery-filter-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-xl bg-orange-600 shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{item}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visiblePhotos.map((photo, index) => {
              const isWideBento =
                filter === 'Todas' && FEATURED_BENTO_IDS.has(photo.id);
              return (
                <motion.button
                  layout
                  key={photo.id}
                  type="button"
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.42,
                    delay: Math.min(index * 0.03, 0.25),
                    ease: EASE_PREMIUM,
                  }}
                  whileHover={{ y: -4 }}
                  onClick={() => setSelectedIndex(index)}
                  className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xs transition-shadow duration-300 hover:border-blue-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-blue-700 ${
                    isWideBento ? 'sm:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div className="relative h-64 w-full overflow-hidden bg-slate-100 sm:h-72">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                      loading="lazy"
                    />

                    <div className="absolute top-3 left-3">
                      <span className="rounded-full border border-white/80 bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-800 shadow-xs backdrop-blur-xs">
                        {photo.category}
                      </span>
                    </div>

                    <div className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-900">
                      <Maximize2 className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-4 py-3.5">
                    <div>
                      <p className="font-display text-sm font-bold text-slate-900 transition-colors group-hover:text-blue-900">
                        {photo.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {photo.category} · {photo.dateLabel}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-blue-800 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      Ampliar →
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {activePhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-3 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: EASE_PREMIUM }}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3.5">
                <div>
                  <p className="font-display text-base font-bold text-slate-900">
                    {activePhoto.title}
                  </p>
                  <p className="text-xs text-slate-500">
                    {activePhoto.category} · {activePhoto.dateLabel} (
                    {selectedIndex + 1} de {visiblePhotos.length})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 transition-colors hover:bg-slate-100"
                  aria-label="Cerrar imagen"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative flex min-h-0 flex-1 items-center justify-center bg-slate-100 p-3 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                    className="max-h-[58vh] w-auto rounded-xl object-contain shadow-md"
                  />
                </AnimatePresence>

                {visiblePhotos.length > 1 && (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.94 }}
                      type="button"
                      onClick={handlePrev}
                      className="absolute left-3 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-lg transition-colors hover:bg-white sm:left-5"
                      aria-label="Imagen anterior"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.94 }}
                      type="button"
                      onClick={handleNext}
                      className="absolute right-3 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-lg transition-colors hover:bg-white sm:right-5"
                      aria-label="Siguiente imagen"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </motion.button>
                  </>
                )}
              </div>

              {/* Light thumbnail navigation strip */}
              {visiblePhotos.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto border-t border-slate-200 bg-white px-4 py-3">
                  {visiblePhotos.map((thumb, idx) => (
                    <button
                      key={thumb.id}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={`Ver ${thumb.title}`}
                      className={`h-12 w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all ${
                        idx === selectedIndex
                          ? 'border-orange-600 shadow-xs'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={thumb.src}
                        alt={thumb.title}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
