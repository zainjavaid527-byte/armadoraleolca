import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { PRODUCT_LINES, ProductLine } from '../data/businessData';
import { EASE_PREMIUM, Reveal, TextReveal } from './MotionPrimitives';

interface ProductsSectionProps {
  onSelectProduct: (productName: string) => void;
}

const CATEGORIES = [
  'Todas',
  'Plataformas',
  'Jaulas Vaqueras',
  'Trailas',
  'Carrocerías',
] as const;

type FilterCategory = (typeof CATEGORIES)[number];

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  onSelectProduct,
}) => {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('Todas');

  const filteredProducts: ProductLine[] =
    activeCategory === 'Todas'
      ? PRODUCT_LINES
      : PRODUCT_LINES.filter((p) => p.category === activeCategory);

  return (
    <section id="unidades" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-bold tracking-wide text-orange-700 uppercase">
                <Layers className="h-3.5 w-3.5" />
                Catálogo de Unidades
              </span>
            </Reveal>
            <TextReveal className="mt-3" delay={0.06}>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Equipos fabricados por Armadora Leolca
              </h2>
            </TextReveal>
            <Reveal delay={0.12}>
              <p className="mt-3 text-base text-slate-600 sm:text-lg">
                Fotografías reales de nuestras líneas de producción: plataformas
                semirremolque, jaulas vaqueras, trailas de trabajo y carrocerías
                sobre chasis.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="shrink-0">
            <div
              className="inline-flex flex-wrap gap-1 rounded-2xl border border-slate-200 bg-slate-50 p-1.5 lg:flex-nowrap"
              role="tablist"
              aria-label="Filtrar unidades por categoría"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative cursor-pointer rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-colors sm:text-[13px] ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-700 hover:text-blue-900'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="products-filter-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-xl bg-blue-900 shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <motion.div
          layout
          className="mt-11 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <motion.article
                layout
                key={product.id}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.42,
                  delay: index * 0.05,
                  ease: EASE_PREMIUM,
                }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/70"
              >
                {/* Top accent bar visible on hover */}
                <div className="h-1 w-full bg-gradient-to-r from-blue-900 via-blue-700 to-orange-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="rounded-full border border-slate-200/90 bg-white/95 px-3 py-1 text-xs font-bold text-slate-900 shadow-xs backdrop-blur-xs">
                      {product.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="rounded-full bg-orange-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-xs">
                      {product.badge}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold tracking-wide text-blue-800 uppercase">
                    {product.subtitle}
                  </p>
                  <h3 className="font-display mt-1.5 text-xl font-bold text-slate-900 transition-colors group-hover:text-blue-950">
                    {product.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {product.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {product.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-700" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-2">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onSelectProduct(product.name)}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-2.5 text-sm font-bold text-blue-900 transition-all hover:border-blue-900 hover:bg-blue-900 hover:text-white"
                    >
                      Solicitar Cotización
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
