import React from 'react';
import { ArrowUp, ExternalLink, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-700">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-16 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-2xs">
                <img
                  src={BUSINESS_INFO.logoSrc}
                  alt="Logo LEOLCA Remolques"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-base font-extrabold text-slate-900">
                  {BUSINESS_INFO.legalName}
                </p>
                <p className="text-xs font-semibold text-slate-500">
                  {BUSINESS_INFO.logoBrand}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600">
              {BUSINESS_INFO.tagline}. Fabricación de plataformas semirremolque,
              jaulas vaqueras, trailas utilitarias y carrocerías de redilas en
              Puebla.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
              Navegación
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                { label: 'Inicio', href: '#inicio' },
                { label: 'Nosotros', href: '#nosotros' },
                { label: 'Unidades', href: '#unidades' },
                { label: 'Servicios', href: '#servicios' },
                { label: 'Galería', href: '#galeria' },
                { label: 'Contacto', href: '#contacto' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-600 transition-colors hover:text-blue-900"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
              Planta y Contacto Oficial
            </h3>
            <div className="mt-3 space-y-3 text-sm text-slate-600">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
                <span>{BUSINESS_INFO.addressFull}</span>
              </p>
              <p>
                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-blue-800 hover:text-blue-950 hover:underline"
                >
                  Facebook Oficial: Armadora Leolca
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </p>
              <div>
                <a
                  href="#inicio"
                  className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-2xs transition-colors hover:border-blue-300 hover:text-blue-900"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                  Volver arriba
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.legalName}. Todos los
            derechos reservados.
          </p>
          <p>Ahuazotepec, Puebla, México · C.P. 73180</p>
        </div>
      </div>
    </footer>
  );
};
