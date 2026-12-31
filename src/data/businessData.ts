export interface ProductLine {
  id: string;
  category: 'Plataformas' | 'Jaulas Vaqueras' | 'Trailas' | 'Carrocerías';
  name: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  features: string[];
  badge: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: 'Plataformas' | 'Jaulas Vaqueras' | 'Trailas' | 'Carrocerías';
  dateLabel: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: 'Wrench' | 'ShieldCheck' | 'Truck' | 'Layers' | 'Ruler' | 'Award';
}

export const BUSINESS_INFO = {
  legalName: 'Armadora Leolca S.A. de C.V.',
  brandName: 'Armadora Leolca',
  logoBrand: 'LEOLCA REMOLQUES',
  tagline: 'Empresa 100% Mexicana de Fabricación de Equipos de Remolque',
  locationShort: 'Ahuazotepec, Puebla, México',
  addressFull: 'Col. San Miguel Ayotla (San Miguel Ayutla), C.P. 73180, Ahuazotepec, Puebla, México',
  hours: 'Atención continua · Cotizaciones disponibles',
  facebookUrl: 'https://www.facebook.com/profile.php?id=100083228807512',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=San+Miguel+Ayotla+Ahuazotepec+Puebla+73180+Mexico',
  logoSrc: '/images/logo.jpg',
  heroCoverSrc: '/images/cover-plataforma-azul.png',
};

export const PRODUCT_LINES: ProductLine[] = [
  {
    id: 'plataforma-semirremolque-azul',
    category: 'Plataformas',
    name: 'Plataforma Semirremolque Doble Eje',
    subtitle: 'Carga pesada carretera · 40, 42 y 45 pies',
    description:
      'Plataforma semirremolque tándem de alta resistencia diseñada para transporte de carga general, maquinaria y flete nacional bajo normatividad vigente.',
    image: '/images/cover-plataforma-azul.png',
    imageAlt: 'Plataforma semirremolque azul marino doble eje fabricada por Armadora Leolca',
    badge: 'Línea Pesada',
    features: [
      'Suspensión tándem de doble eje para trabajo rudo',
      'Rines de aluminio pulido y llantas de carga',
      'Cinta reflejante perimetral roja y blanca tipo DOT',
      'Caja de herramientas integrada bajo chasis',
    ],
  },
  {
    id: 'plataforma-naranja-redilas',
    category: 'Plataformas',
    name: 'Plataforma con Faldón y Redilas Bajas',
    subtitle: 'Chasis reforzado · Acabado bitono',
    description:
      'Semirremolque plataforma con chasis estructural en acabado naranja seguridad y faldón blanco, equipado con loderas originales LEOLCA y señalización LED.',
    image: '/images/plataforma-naranja-2.jpg',
    imageAlt: 'Plataforma naranja con redilas blancas y loderas LEOLCA',
    badge: 'Entrega Real',
    features: [
      'Chasis reforzado con pintura automotriz industrial',
      'Faldón y redilas laterales en blanco de alta visibilidad',
      'Loderas originales LEOLCA y luces traseras empotradas',
      'Configuración tándem con rines de aluminio',
    ],
  },
  {
    id: 'plataforma-blanca-carga',
    category: 'Plataformas',
    name: 'Plataforma Blanca de Carga General',
    subtitle: 'Señalización trasera reglamentaria',
    description:
      'Plataforma semirremolque en acabado blanco limpio con defensa trasera reforzada, señalización de precaución y equipamiento completo para carretera.',
    image: '/images/plataforma-blanca-1.jpg',
    imageAlt: 'Plataforma blanca doble eje con señalización trasera y loderas LEOLCA',
    badge: 'Norma SCT',
    features: [
      'Defensa trasera estructural con cinta reflejante',
      'Rótulo reglamentario de precaución y luces traseras',
      'Doble eje con doble rodado de alta capacidad',
      'Loderas blancas personalizadas LEOLCA',
    ],
  },
  {
    id: 'jaula-vaquera-tandem',
    category: 'Jaulas Vaqueras',
    name: 'Jaula Vaquera / Remolque Ganadero',
    subtitle: 'Doble eje · Frente en lámina antiderrapante',
    description:
      'Remolque ganadero tándem fabricado con tubería y redilas reforzadas, frente aerodinámico revestido en lámina antiderrapante y arcos superiores para lona.',
    image: '/images/jaula-vaquera-2.jpg',
    imageAlt: 'Jaula vaquera azul doble eje con frente metálico fabricada por Armadora Leolca',
    badge: 'Sector Ganadero',
    features: [
      'Frente curvo con revestimiento en lámina antiderrapante',
      'Arcos superiores desmontables para instalación de lona',
      'Compuerta trasera reforzada con bisagras de uso rudo',
      'Salpicaderas metálicas y cinta reflejante reglamentaria',
    ],
  },
  {
    id: 'traila-utilitaria-naranja',
    category: 'Trailas',
    name: 'Traila Utilitaria Doble Eje',
    subtitle: 'Cotizaciones disponibles · Trabajo ligero y medio',
    description:
      'Remolque utilitario abierto con lanza en A, gato estabilizador frontal, salpicaderas reforzadas en naranja seguridad y costados metálicos acanalados blancos.',
    image: '/images/traila-naranja-blanca-2.jpg',
    imageAlt: 'Traila utilitaria doble eje naranja y blanca fabricada por Armadora Leolca',
    badge: 'Cotización Directa',
    features: [
      'Lanza estructural en A con gato nivelador frontal',
      'Chasis en naranja de alta visibilidad y redilas blancas',
      'Doble eje balanceado para traslado estable',
      'Ideal para materiales, equipo agrícola y carga local',
    ],
  },
  {
    id: 'carroceria-redilas-camion',
    category: 'Carrocerías',
    name: 'Carrocería de Redilas sobre Camión',
    subtitle: 'Fabricación y montaje en chasis cabina',
    description:
      'Diseño, fabricación y montaje de carrocería de redilas metálicas reforzadas sobre camión chasis-cabina, con defensa trasera integrada y acabado automotriz.',
    image: '/images/redilas-azul-lateral.jpg',
    imageAlt: 'Camión con carrocería de redilas azul fabricada en taller Armadora Leolca',
    badge: 'Hecho en Taller',
    features: [
      'Estructura metálica de redilas de altura completa',
      'Defensa trasera reforzada con preparación para luces',
      'Ajuste exacto al largo y capacidad del chasis cabina',
      'Acabado en pintura industrial azul de alta durabilidad',
    ],
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    src: '/images/cover-plataforma-azul.png',
    alt: 'Tractocamión con plataforma semirremolque azul marino Armadora Leolca',
    title: 'Plataforma Semirremolque Azul Marino',
    category: 'Plataformas',
    dateLabel: 'Unidad de exhibición',
  },
  {
    id: 'gal-2',
    src: '/images/redilas-azul-trasera.jpg',
    alt: 'Vista tres cuartos frontal de camión con carrocería de redilas azul en taller Armadora Leolca',
    title: 'Carrocería de Redilas — Tres Cuartos Frontal',
    category: 'Carrocerías',
    dateLabel: 'Marzo 2023',
  },
  {
    id: 'gal-3',
    src: '/images/redilas-azul-lateral.jpg',
    alt: 'Vista lateral de camión con redilas metálicas azules',
    title: 'Carrocería de Redilas — Vista Lateral',
    category: 'Carrocerías',
    dateLabel: 'Marzo 2023',
  },
  {
    id: 'gal-4',
    src: '/images/redilas-azul-frente.jpg',
    alt: 'Vista trasera de camión con carrocería de redilas azul y defensa estructural',
    title: 'Carrocería de Redilas — Vista Trasera',
    category: 'Carrocerías',
    dateLabel: 'Marzo 2023',
  },
  {
    id: 'gal-5',
    src: '/images/traila-naranja-blanca-1.jpg',
    alt: 'Traila utilitaria doble eje en naranja y blanco vista trasera lateral',
    title: 'Traila Utilitaria Doble Eje',
    category: 'Trailas',
    dateLabel: 'Marzo 2023',
  },
  {
    id: 'gal-6',
    src: '/images/traila-naranja-blanca-2.jpg',
    alt: 'Traila utilitaria vista de perfil completo con lanza y gato frontal',
    title: 'Traila LEOLCA — Perfil Completo',
    category: 'Trailas',
    dateLabel: 'Marzo 2023',
  },
  {
    id: 'gal-7',
    src: '/images/traila-naranja-blanca-3.jpg',
    alt: 'Detalle de redilas blancas y ejes de traila Armadora Leolca',
    title: 'Traila LEOLCA — Detalle de Ejes y Redilas',
    category: 'Trailas',
    dateLabel: 'Marzo 2023',
  },
  {
    id: 'gal-8',
    src: '/images/jaula-vaquera-1.jpg',
    alt: 'Jaula vaquera azul vista trasera y compuerta',
    title: 'Jaula Vaquera Azul — Compuerta Trasera',
    category: 'Jaulas Vaqueras',
    dateLabel: 'Marzo 2023',
  },
  {
    id: 'gal-9',
    src: '/images/jaula-vaquera-2.jpg',
    alt: 'Jaula vaquera azul perfil completo con arcos superiores',
    title: 'Jaula Vaquera Azul — Vista Lateral',
    category: 'Jaulas Vaqueras',
    dateLabel: 'Marzo 2023',
  },
  {
    id: 'gal-10',
    src: '/images/jaula-vaquera-3.jpg',
    alt: 'Detalle trasero lateral de jaula vaquera tándem',
    title: 'Jaula Vaquera — Eje Tándem y Salpicaderas',
    category: 'Jaulas Vaqueras',
    dateLabel: 'Marzo 2023',
  },
  {
    id: 'gal-11',
    src: '/images/jaula-vaquera-4.jpg',
    alt: 'Frente en lámina antiderrapante de jaula vaquera Armadora Leolca',
    title: 'Jaula Vaquera — Frente Antiderrapante',
    category: 'Jaulas Vaqueras',
    dateLabel: 'Marzo 2023',
  },
  {
    id: 'gal-12',
    src: '/images/plataforma-naranja-1.jpg',
    alt: 'Vista lateral de plataforma naranja con redilas blancas',
    title: 'Plataforma Naranja — Suspensión Tándem',
    category: 'Plataformas',
    dateLabel: 'Diciembre 2022',
  },
  {
    id: 'gal-13',
    src: '/images/plataforma-naranja-2.jpg',
    alt: 'Vista trasera de plataforma naranja con loderas LEOLCA',
    title: 'Plataforma Naranja — Loderas LEOLCA',
    category: 'Plataformas',
    dateLabel: 'Diciembre 2022',
  },
  {
    id: 'gal-14',
    src: '/images/plataforma-blanca-1.jpg',
    alt: 'Vista trasera de plataforma blanca con cinta reflejante y precaución',
    title: 'Plataforma Blanca — Parte Trasera',
    category: 'Plataformas',
    dateLabel: 'Diciembre 2022',
  },
  {
    id: 'gal-15',
    src: '/images/plataforma-blanca-2.jpg',
    alt: 'Vista lateral trasera de plataforma blanca con loderas LEOLCA',
    title: 'Plataforma Blanca — Detalle de Rodado',
    category: 'Plataformas',
    dateLabel: 'Diciembre 2022',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'srv-fabricacion',
    title: 'Fabricación Integral de Remolques',
    description:
      'Construcción desde chasis hasta acabados finales de plataformas, jaulas vaqueras, trailas utilitarias y equipos de arrastre.',
    iconName: 'Truck',
  },
  {
    id: 'srv-medida',
    title: 'Equipos a la Medida de su Operación',
    description:
      'Adaptamos longitudes, capacidad de ejes, alturas de redilas y refuerzos estructurales según el tipo de carga y ruta.',
    iconName: 'Ruler',
  },
  {
    id: 'srv-carrocerias',
    title: 'Montaje de Carrocerías y Redilas',
    description:
      'Diseño e instalación de cajas de redilas metálicas y estructuras de carga directamente sobre camión chasis-cabina.',
    iconName: 'Layers',
  },
  {
    id: 'srv-normas',
    title: 'Cumplimiento Normativo NOM / SCT',
    description:
      'Unidades preparadas con señalización reflejante, iluminación, defensas y especificaciones alineadas a NOM-012, NOM-035-SCT y NOM-068-SCT.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'srv-dollys',
    title: 'Dollys y Configuraciones Doble Remolque',
    description:
      'Manufactura de dollys y componentes de acoplamiento pesado para operaciones de autotransporte de alto volumen.',
    iconName: 'Wrench',
  },
  {
    id: 'srv-acabados',
    title: 'Acabados Industriales y Personalización',
    description:
      'Pintura automotriz e industrial en colores corporativos de flotilla, frente en lámina antiderrapante y loderas de marca.',
    iconName: 'Award',
  },
];
