export interface ArtworkItem {
  id: string;
  title: string;
  client: string;
  description: string;
  image: string;
  alt: string;
}

export interface ServiceSlide {
  id: string;
  title: string;
  subtitle: string;
  layout: 'single-tall' | 'two-stack' | 'wide-center' | 'collage-three';
  artworks: ArtworkItem[];
}

export interface StoreProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
}

export const CAT_LOGO_SRC = '/assets/aistudio/Dise_o_sin_t_tulo_aa9639f3.png';
export const AURA_WORDMARK_SRC = '/assets/aistudio/wrf_2ffca0be.png';
export const TIENDA_WORDMARK_SRC = '/assets/aistudio/l_01b2fbba.png';
export const TIENDA_BG_SRC = '/assets/portfolio/tienda-bg.png';

export const SERVICE_SLIDES: ServiceSlide[] = [
  {
    id: 'branding',
    title: 'BRANDING',
    subtitle: 'Identidad visual completa, sistemas de marca y manual de aplicaciones',
    layout: 'single-tall',
    artworks: [
      {
        id: 'morbida-identity',
        title: 'Morbida — Identidad de Marca',
        client: 'Morbida',
        description:
          'Sistema completo de identidad visual para marca de estética alternativa: logotipo principal y secundario, variantes cromáticas, positivos/negativos y escala de grises.',
        image: '/assets/portfolio/branding-morbida.png',
        alt: 'Manual visual de marca Morbida con logotipo principal, secundario y variantes cromáticas',
      },
    ],
  },
  {
    id: 'rebranding',
    title: 'REBRANDING',
    subtitle: 'Renovación visual, ilustración de personaje y menús editoriales',
    layout: 'two-stack',
    artworks: [
      {
        id: 'antojo-cafetero',
        title: 'Antojo Cafetero — Identidad y Empaque',
        client: 'Antojo Cafetero',
        description:
          'Rediseño de marca gastronómica colombiana con mascota ilustrada, tipografía orgánica y patrón envolvente para bolsas y material de punto de venta.',
        image: '/assets/portfolio/rebranding-antojo.png',
        alt: 'Diseño de marca Antojo Cafetero con ilustración de empanada y patrón cafetero',
      },
      {
        id: 'la-casuela-colombiana',
        title: 'La Casuela Colombiana — Menú Ilustrado',
        client: 'La Casuela Colombiana',
        description:
          'Renovación de carta gastronómica con jerarquía clara de entradas y postres, fotografía circular enmarcada y detalles botánicos tradicionales.',
        image: '/assets/portfolio/rebranding-casuela.png',
        alt: 'Menú ilustrado para La Casuela Colombiana con entradas y postres típicos',
      },
    ],
  },
  {
    id: 'empaque',
    title: 'DISEÑO DE EMPAQUE',
    subtitle: 'Troqueles estructurales, narrativa gráfica y arte final para impresión',
    layout: 'wide-center',
    artworks: [
      {
        id: 'cereal-killer',
        title: 'Cereal Killer — Caja Edición Campo Embrujado',
        client: 'Campo Dorado',
        description:
          'Diseño integral de troquel para caja de cereal de 350g: ilustración de mascota murciélago, composición frontal con producto real, tabla nutricional, sellos octagonales, código de barras y QR.',
        image: '/assets/portfolio/empaque-cereal-murci.png',
        alt: 'Troquel completo del empaque Cereal Killer de Campo Dorado',
      },
    ],
  },
  {
    id: 'publicitario',
    title: 'DISEÑO PUBLICITARIO',
    subtitle: 'Afiches institucionales, ilustración editorial y papelería comercial',
    layout: 'collage-three',
    artworks: [
      {
        id: 'jornada-cultural',
        title: 'Jornada Cultural 2025B — Afiche Oficial',
        client: 'Politécnico Superior',
        description:
          'Pieza publicitaria para evento cultural institucional con ilustración festiva, jerarquía tipográfica de fecha y llamada a la comunidad estudiantil.',
        image: '/assets/portfolio/publicitario-jornada.png',
        alt: 'Afiche publicitario Jornada Cultural 2025B del Politécnico Superior',
      },
      {
        id: 'tarot-la-fuerza',
        title: 'XI La Fuerza — Ilustración Editorial Tarot',
        client: 'Serie Arcanos Ilustrados',
        description:
          'Lámina ilustrada en línea fina rosa y dorado sobre fondo negro, inspirada en el arcano XI del tarot con composición ornamental y estandarte tipográfico.',
        image: '/assets/portfolio/publicitario-tarot.png',
        alt: 'Ilustración estilo carta de tarot XI La Fuerza en negro, crema y rosa',
      },
      {
        id: 'levelup-games',
        title: 'LevelUp Games — Tarjeta Comercial',
        client: 'LevelUp Games',
        description:
          'Diseño de tarjeta corporativa para tienda de videojuegos con mascota alienígena personalizada, retícula de iconos y datos de contacto multipunto.',
        image: '/assets/portfolio/publicitario-levelup.png',
        alt: 'Tarjeta comercial para LevelUp Games con mascota alienígena verde',
      },
    ],
  },
];

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: 'camiseta-aura',
    name: 'Camiseta Aura Edición Gato',
    category: 'Indumentaria',
    price: 78000,
    description: 'Algodón peinado negro con estampado frontal AURA Diseñadora Visual en blanco.',
    image: TIENDA_BG_SRC,
  },
  {
    id: 'llavero-metal-gato',
    name: 'Llavero Metálico Ojo Místico',
    category: 'Objetos Ilustrados',
    price: 34000,
    description: 'Esmaltado en negro brillante con tercer ojo rosa metálico y argolla reforzada.',
    image: CAT_LOGO_SRC,
  },
  {
    id: 'llavero-acrilico-aura',
    name: 'Llavero Acrílico Aura Rosa',
    category: 'Objetos Ilustrados',
    price: 26000,
    description: 'Acrílico transparente troquelado con el logotipo AURA sobre base rosa pastel.',
    image: AURA_WORDMARK_SRC,
  },
  {
    id: 'print-la-fuerza',
    name: 'Print Editorial XI La Fuerza',
    category: 'Prints Artísticos',
    price: 42000,
    description: 'Impresión fine art en papel texturizado de 300g, formato A4 firmado.',
    image: '/assets/portfolio/publicitario-tarot.png',
  },
];

export interface SocialChannel {
  id: 'tiktok' | 'facebook' | 'instagram';
  label: string;
  handle: string;
  url: string;
}

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@AURA.STUDIO',
    url: 'https://www.tiktok.com/@aura.studio',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: '@AURAVISUAL',
    url: 'https://www.facebook.com/auravisual',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@AURAVISUAL',
    url: 'https://www.instagram.com/auravisual',
  },
];
