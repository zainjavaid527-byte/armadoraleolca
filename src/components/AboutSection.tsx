import React from 'react';
import { motion } from 'motion/react';
import { Building2, Check, Compass, Hammer } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import {
  AnimatedCounter,
  EASE_PREMIUM,
  Reveal,
  TextReveal,
} from './MotionPrimitives';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="nosotros"
      className="relative overflow-hidden bg-slate-50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5" delay={0.05}>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-200/60 sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <img
                  src={BUSINESS_INFO.logoSrc}
                  alt="Logo oficial Armadora Leolca"
                  className="h-16 w-auto object-contain"
                />
                <span className="rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-bold text-orange-700">
                  Hecho en Puebla
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                  <img
                    src="/images/redilas-azul-frente.jpg"
                    alt="Camión con carrocería de redilas azul dentro del taller de Armadora Leolca"
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                  <img
                    src="/images/plataforma-naranja-2.jpg"
                    alt="Plataforma con loderas originales LEOLCA"
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">
                <div className="rounded-xl bg-slate-50 px-3.5 py-3">
                  <p className="font-display text-xl font-extrabold text-blue-950">
                    <AnimatedCounter target={15} />
                  </p>
                  <p className="text-xs font-medium text-slate-600">
                    Fotografías de entregas reales
                  </p>
                </div>
                <div className="rounded-xl bg-blue-50/70 px-3.5 py-3">
                  <p className="font-display text-xl font-extrabold text-blue-950">
                    C.P. 73180
                  </p>
                  <p className="text-xs font-medium text-slate-600">
                    San Miguel Ayotla, Puebla
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/50 p-4">
                <p className="text-xs font-bold tracking-wide text-blue-900 uppercase">
                  Identidad en cada unidad
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  Cada remolque y plataforma sale de planta identificado con
                  loderas oficiales <strong className="font-semibold">LEOLCA</strong>{' '}
                  y señalización reglamentaria lista para carretera.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3.5 py-1 text-xs font-bold tracking-wide text-blue-900 uppercase shadow-2xs">
                <Building2 className="h-3.5 w-3.5 text-orange-600" />
                Sobre Nosotros
              </span>
            </Reveal>

            <TextReveal className="mt-4" delay={0.08}>
              <h2 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Ingeniería y manufactura de remolques desde Ahuazotepec para
                todo México
              </h2>
            </TextReveal>

            <Reveal delay={0.14}>
              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                <strong className="font-semibold text-slate-900">
                  {BUSINESS_INFO.legalName}
                </strong>{' '}
                es una armadora mexicana enfocada en la fabricación de equipos
                de remolque y carga pesada. Desde nuestra planta en{' '}
                <strong className="font-semibold text-slate-800">
                  San Miguel Ayotla, Ahuazotepec, Puebla
                </strong>
                , atendemos a transportistas, flotillas de carga, productores
                ganaderos y empresas de logística que exigen unidades sólidas y
                durables.
              </p>

              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Cada proyecto se construye cuidando la geometría estructural del
                chasis, la resistencia de ejes y suspensiones, y acabados
                automotrices de alto desempeño. Ya sea una plataforma
                semirremolque para carretera, una jaula vaquera tándem o una
                carrocería de redilas sobre chasis, entregamos trabajo real
                comprobable.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: 0.08, ease: EASE_PREMIUM }}
                whileHover={{ y: -3 }}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-shadow hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                  <Hammer className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-3.5 text-base font-bold text-slate-900">
                  Fabricación en Planta Propia
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Corte, armado, soldadura estructural y pintura realizados
                  directamente en nuestras instalaciones en Puebla.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: 0.14, ease: EASE_PREMIUM }}
                whileHover={{ y: -3 }}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-shadow hover:border-orange-200 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-3.5 text-base font-bold text-slate-900">
                  Enfoque en Carga Real
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Unidades diseñadas para responder en rutas federales, caminos
                  rurales y maniobras exigentes de carga y descarga.
                </p>
              </motion.div>
            </div>

            <Reveal delay={0.28}>
              <ul className="mt-7 grid grid-cols-1 gap-3 border-t border-slate-200 pt-6 text-sm font-medium text-slate-700 sm:grid-cols-2">
                {[
                  'Plataformas semirremolque de 40, 42 y 45 pies',
                  'Jaulas vaqueras con frente antiderrapante',
                  'Trailas utilitarias reforzadas doble eje',
                  'Carrocerías metálicas de redilas sobre camión',
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-800">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
