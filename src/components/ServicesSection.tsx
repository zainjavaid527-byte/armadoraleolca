import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Layers,
  Ruler,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/businessData';
import {
  Reveal,
  StaggerCard,
  StaggerGrid,
  TextReveal,
} from './MotionPrimitives';

const ICON_MAP: Record<ServiceItem['iconName'], React.ReactNode> = {
  Truck: <Truck className="h-5 w-5" />,
  Ruler: <Ruler className="h-5 w-5" />,
  Layers: <Layers className="h-5 w-5" />,
  ShieldCheck: <ShieldCheck className="h-5 w-5" />,
  Wrench: <Wrench className="h-5 w-5" />,
  Award: <Award className="h-5 w-5" />,
};

const NORMS = [
  {
    code: 'NOM-012-SCT',
    detail: 'Pesos y dimensiones máximas autorizadas en caminos y puentes federales.',
  },
  {
    code: 'NOM-035-SCT',
    detail: 'Especificaciones técnicas de seguridad y fabricación para remolques y semirremolques.',
  },
  {
    code: 'NOM-068-SCT',
    detail: 'Condiciones físico-mecánicas de iluminación, reflejantes y frenado para autotransporte.',
  },
];

export const ServicesSection: React.FC = () => {
  const [selectedNorm, setSelectedNorm] = useState(0);

  return (
    <section
      id="servicios"
      className="relative overflow-hidden border-y border-slate-200 bg-slate-50 py-20 sm:py-28"
    >
      {/* Subtle architectural blueprint lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3.5 py-1 text-xs font-bold tracking-wide text-blue-900 uppercase shadow-2xs">
              Capacidades Industriales
            </span>
          </Reveal>
          <TextReveal className="mt-3" delay={0.06}>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Servicios de Armado, Ingeniería y Acabado
            </h2>
          </TextReveal>
          <Reveal delay={0.12}>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Soluciones integrales para transportistas, ganaderos y empresas
              que requieren equipos confiables en operación continua.
            </p>
          </Reveal>
        </div>

        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <StaggerCard key={service.id}>
              <motion.div
                whileHover={{ y: -4 }}
                className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-300 hover:border-blue-200 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${
                      idx % 2 === 0
                        ? 'bg-blue-50 text-blue-800'
                        : 'bg-orange-50 text-orange-600'
                    }`}
                  >
                    {ICON_MAP[service.iconName]}
                  </div>
                  <span className="font-display text-xs font-extrabold tracking-wider text-slate-300 transition-colors group-hover:text-blue-200">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-lg font-bold text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </motion.div>
            </StaggerCard>
          ))}
        </StaggerGrid>

        <Reveal delay={0.15}>
          <div className="mt-12 rounded-3xl border border-blue-200 bg-gradient-to-r from-blue-50/90 via-white to-orange-50/80 p-6 shadow-sm sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-wide text-blue-900 uppercase">
                  Normatividad Mexicana de Autotransporte
                </p>
                <h3 className="font-display mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
                  Equipos alineados a NOM-012, NOM-035-SCT y NOM-068-SCT
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {NORMS.map((norm, i) => (
                    <button
                      key={norm.code}
                      type="button"
                      onClick={() => setSelectedNorm(i)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition-all ${
                        selectedNorm === i
                          ? 'bg-blue-900 text-white shadow-xs'
                          : 'border border-blue-200 bg-white text-blue-900 hover:bg-blue-50'
                      }`}
                    >
                      {norm.code}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-sm text-slate-700">
                  {NORMS[selectedNorm].detail}
                </p>
              </div>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#contacto"
                className="inline-flex shrink-0 items-center justify-center rounded-xl bg-blue-900 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-blue-800"
              >
                Consultar Especificaciones
              </motion.a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
