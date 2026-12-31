import React from 'react';
import { motion } from 'motion/react';
import { Factory, BadgeCheck, Shield, Sparkles } from 'lucide-react';
import {
  Reveal,
  StaggerCard,
  StaggerGrid,
  TextReveal,
} from './MotionPrimitives';

const PILLARS = [
  {
    icon: Factory,
    title: 'Trato Directo con Armadora',
    description:
      'Sin intermediarios. Cotizas y defines las características de tu remolque directamente con quienes lo fabrican en Puebla.',
    accent: 'text-blue-800 bg-blue-50 border-blue-100',
  },
  {
    icon: Shield,
    title: 'Estructuras para Trabajo Rudo',
    description:
      'Chasis reforzados, ejes tándem de alta capacidad, rines de aluminio o acero y compuertas diseñadas para carga exigente.',
    accent: 'text-orange-600 bg-orange-50 border-orange-100',
  },
  {
    icon: BadgeCheck,
    title: 'Trabajos Reales Verificables',
    description:
      'Cada unidad exhibida en este sitio corresponde a entregas y construcciones reales documentadas por Armadora Leolca.',
    accent: 'text-blue-800 bg-blue-50 border-blue-100',
  },
  {
    icon: Sparkles,
    title: 'Personalización de Flotilla',
    description:
      'Colores corporativos (azul rey, azul marino, naranja seguridad, blanco), rotulación reglamentaria y loderas LEOLCA.',
    accent: 'text-orange-600 bg-orange-50 border-orange-100',
  },
];

export const WhyUsSection: React.FC = () => {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <Reveal>
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-bold tracking-wide text-slate-700 uppercase">
                ¿Por qué elegirnos?
              </span>
            </Reveal>
            <TextReveal className="mt-3" delay={0.06}>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Respaldo sólido en cada kilómetro
              </h2>
            </TextReveal>
            <Reveal delay={0.12}>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Un remolque bien armado protege tu carga, reduce paros por
                mantenimiento y mantiene tu operación productiva.
              </p>
              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
                <p className="text-xs font-bold tracking-wide text-blue-900 uppercase">
                  Compromiso de Armadora
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Asesoría directa según tu tipo de carga, capacidad requerida y
                  rutas de trabajo en todo el país.
                </p>
              </div>
            </Reveal>
          </div>

          <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerCard key={item.title}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-md"
                  >
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display mt-4 text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </motion.div>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
};
