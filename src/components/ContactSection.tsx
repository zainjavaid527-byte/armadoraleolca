import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Info,
  MapPin,
  MessageSquare,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import { EASE_PREMIUM, Reveal, TextReveal } from './MotionPrimitives';

interface ContactSectionProps {
  selectedProduct: string;
}

const UNIT_OPTIONS = [
  'Plataforma Semirremolque Doble Eje (40, 42 o 45 pies)',
  'Plataforma con Faldón y Redilas Bajas',
  'Plataforma Blanca de Carga General',
  'Jaula Vaquera / Remolque Ganadero',
  'Traila Utilitaria Doble Eje',
  'Carrocería de Redilas sobre Camión',
  'Dolly o Configuración Especial',
];

const QUICK_UNIT_CHIPS = [
  { label: 'Plataforma 40–45 pies', value: UNIT_OPTIONS[0] },
  { label: 'Jaula Vaquera', value: UNIT_OPTIONS[3] },
  { label: 'Traila Doble Eje', value: UNIT_OPTIONS[4] },
  { label: 'Redilas Camión', value: UNIT_OPTIONS[5] },
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedProduct,
}) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [contactPhoneOrEmail, setContactPhoneOrEmail] = useState('');
  const [unitType, setUnitType] = useState(UNIT_OPTIONS[0]);
  const [specs, setSpecs] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedProduct) {
      const matched =
        UNIT_OPTIONS.find((opt) =>
          opt.toLowerCase().includes(selectedProduct.toLowerCase())
        ) ?? selectedProduct;
      setUnitType(matched);
      setSubmitted(false);
    }
  }, [selectedProduct]);

  const buildSummaryText = () =>
    [
      `Solicitud de Cotización — ${BUSINESS_INFO.brandName}`,
      `Nombre: ${name}`,
      company ? `Empresa / Rancho: ${company}` : null,
      `Contacto del solicitante: ${contactPhoneOrEmail}`,
      `Unidad de interés: ${unitType}`,
      specs ? `Especificaciones / Largo / Ejes: ${specs}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contactPhoneOrEmail.trim()) return;
    setSubmitted(true);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contacto" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-bold tracking-wide text-orange-700 uppercase">
              Cotizaciones y Atención Directa
            </span>
          </Reveal>
          <TextReveal className="mt-3" delay={0.06}>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Solicita tu Cotización Directa de Fábrica
            </h2>
          </TextReveal>
          <Reveal delay={0.12}>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Indícanos el tipo de remolque, plataforma o carrocería que
              necesitas o comunícate directamente mediante nuestro canal oficial
              en Facebook.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Information Column */}
          <Reveal className="space-y-5 lg:col-span-5" delay={0.04}>
            <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 shadow-xs sm:p-7">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Información Verificada
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-600">
                {BUSINESS_INFO.legalName}
              </p>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-blue-800 shadow-2xs">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                      Ubicación de Planta
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900">
                      {BUSINESS_INFO.addressFull}
                    </p>
                    <a
                      href={BUSINESS_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-blue-800 transition-colors hover:text-blue-950 hover:underline"
                    >
                      Ver ubicación en Google Maps
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-100 bg-white text-orange-600 shadow-2xs">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                      Disponibilidad
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900">
                      {BUSINESS_INFO.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-blue-800 shadow-2xs">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                      Canal Oficial en Línea
                    </p>
                    <p className="mt-0.5 text-sm text-slate-700">
                      Atención y envío de mensajes directos a través de la
                      página oficial de Facebook de Armadora Leolca.
                    </p>
                    <motion.a
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      href={BUSINESS_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 rounded-xl bg-blue-900 px-4.5 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-blue-800"
                    >
                      <MessageSquare className="h-4 w-4" />
                      Enviar Mensaje en Facebook
                      <ExternalLink className="h-3.5 w-3.5" />
                    </motion.a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-800" />
                <div className="text-xs leading-relaxed text-slate-700">
                  <p className="font-bold text-blue-950">
                    Nota sobre contacto telefónico y WhatsApp
                  </p>
                  <p className="mt-1">
                    El perfil público oficial de Armadora Leolca en Facebook no
                    muestra un número telefónico ni enlace directo de WhatsApp.
                    Para evitar datos incorrectos, utiliza el formulario de
                    cotización o escribe directamente a su página oficial en
                    Facebook para solicitar su línea de atención vigente.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Quote Request Form Column */}
          <Reveal className="lg:col-span-7" delay={0.06}>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-200/60 sm:p-8">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="quote-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        Prepara tu solicitud de cotización
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        Selecciona rápidamente una línea o personaliza los datos
                        técnicos de tu proyecto.
                      </p>
                    </div>

                    {/* Quick select unit chips */}
                    <div className="flex flex-wrap gap-2">
                      {QUICK_UNIT_CHIPS.map((chip) => {
                        const isSelected = unitType === chip.value;
                        return (
                          <button
                            key={chip.label}
                            type="button"
                            onClick={() => setUnitType(chip.value)}
                            className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold transition-all ${
                              isSelected
                                ? 'bg-blue-900 text-white shadow-2xs'
                                : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-blue-50/50'
                            }`}
                          >
                            {chip.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="quote-name"
                          className="block text-xs font-bold text-slate-700 uppercase"
                        >
                          Nombre completo *
                        </label>
                        <input
                          id="quote-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Ej. Carlos Hernández"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-blue-700 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="quote-company"
                          className="block text-xs font-bold text-slate-700 uppercase"
                        >
                          Empresa / Rancho (opcional)
                        </label>
                        <input
                          id="quote-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Ej. Transportes del Valle"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-blue-700 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="quote-contact"
                          className="block text-xs font-bold text-slate-700 uppercase"
                        >
                          Tu teléfono o correo *
                        </label>
                        <input
                          id="quote-contact"
                          type="text"
                          required
                          value={contactPhoneOrEmail}
                          onChange={(e) =>
                            setContactPhoneOrEmail(e.target.value)
                          }
                          placeholder="Ej. 222 000 0000 o correo@empresa.mx"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-blue-700 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="quote-unit"
                          className="block text-xs font-bold text-slate-700 uppercase"
                        >
                          Tipo de unidad *
                        </label>
                        <select
                          id="quote-unit"
                          value={unitType}
                          onChange={(e) => setUnitType(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-blue-700 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                        >
                          {!UNIT_OPTIONS.includes(unitType) && (
                            <option value={unitType}>{unitType}</option>
                          )}
                          {UNIT_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-specs"
                        className="block text-xs font-bold text-slate-700 uppercase"
                      >
                        Especificaciones deseadas (largo, ejes, color, entrega)
                      </label>
                      <textarea
                        id="quote-specs"
                        rows={4}
                        value={specs}
                        onChange={(e) => setSpecs(e.target.value)}
                        placeholder="Indícanos largo en pies, capacidad de carga, tipo de suspensión, color de pintura o dudas técnicas..."
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-blue-700 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                      />
                    </div>

                    <motion.button
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-orange-600/20 transition-colors hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                    >
                      <Send className="h-4 w-4" />
                      Generar Solicitud de Cotización
                    </motion.button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="quote-summary"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                    className="space-y-5"
                  >
                    <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                      <div>
                        <h3 className="font-display text-base font-bold text-emerald-950">
                          Resumen de cotización listo para enviar
                        </h3>
                        <p className="mt-1 text-sm text-emerald-800">
                          Copia el resumen de abajo y pégalo directamente en un
                          mensaje en el Facebook oficial de Armadora Leolca
                          para recibir atención inmediata.
                        </p>
                      </div>
                    </div>

                    <pre className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50 p-4 font-sans text-sm whitespace-pre-wrap text-slate-800">
                      {buildSummaryText()}
                    </pre>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <motion.button
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-800 transition-colors hover:bg-slate-50"
                      >
                        <Copy className="h-4 w-4 text-blue-800" />
                        {copied ? '¡Resumen Copiado!' : 'Copiar Resumen'}
                      </motion.button>
                      <motion.a
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        href={BUSINESS_INFO.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-900 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-800"
                      >
                        <MessageSquare className="h-4 w-4" />
                        Abrir Facebook Oficial
                        <ExternalLink className="h-3.5 w-3.5" />
                      </motion.a>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="cursor-pointer text-xs font-semibold text-slate-500 underline hover:text-slate-800"
                    >
                      Editar datos de la solicitud
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
