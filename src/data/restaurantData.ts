import { OFFICIAL_ADDRESS } from './menuData';
import promosJson from './promos.json';

export interface MenuItem {
  id: string;
  name: string;
  category: 'cortes' | 'pizzas' | 'pastas' | 'hamburguesas' | 'desayunos';
  price: string;
  description: string;
  tag?: string;
  image: string;
}

interface RawPromoInput {
  id?: string;
  name?: string;
  title?: string;
  titulo?: string;
  price?: string | number;
  precio?: string | number;
  highlightPrice?: string;
  category?: string;
  active?: boolean;
  emoji?: string;
  badge?: string;
  tag?: string;
  badgeColor?: string;
  schedule?: string;
  description?: string;
  descripcion?: string;
  terms?: string;
  accentColor?: string;
  image?: string;
  imagen?: string;
}

function normalizePromo(raw: RawPromoInput, index: number): PromoItem {
  const title = raw.title || raw.name || raw.titulo || 'Promoción Especial';
  const rawPrice = raw.highlightPrice ?? raw.price ?? raw.precio ?? '';
  const highlightPrice = typeof rawPrice === 'number' ? `Q${rawPrice.toFixed(2)}` : String(rawPrice);
  return {
    id: raw.id || `promo-${index}`,
    name: raw.name || title,
    title,
    price: raw.price ?? highlightPrice,
    highlightPrice,
    category: raw.category || 'Promociones',
    active: raw.active !== false,
    emoji: raw.emoji || '🔥',
    badge: raw.badge || raw.tag || 'Promoción',
    badgeColor: raw.badgeColor || '#D90302',
    schedule: raw.schedule || '',
    description: raw.description || raw.descripcion || '',
    terms: raw.terms || '',
    accentColor: raw.accentColor || '#D90302',
    image: raw.image || raw.imagen || '',
  };
}

export interface PromoItem {
  id: string;
  name?: string;
  price?: string | number;
  category?: string;
  active?: boolean;
  emoji: string;
  badge: string;
  badgeColor: string;
  title: string;
  highlightPrice: string;
  schedule: string;
  description: string;
  terms: string;
  accentColor: string;
  image?: string;
}

export interface PillarItem {
  id: string;
  title: string;
  desc: string;
  iconName: string;
}

export const RESTAURANT_INFO = {
  name: "Tony's Grill",
  tagline: 'El Arte del Fuego en Chiquimula',
  headline: 'La Experiencia Definitiva de Fuego & Sabor en Chiquimula',
  subheadline:
    'Cortes de carne selectos madurados a la perfección, pizzas a la leña, pastas artesanales y recetas familiares que honran la tradición del buen comer.',
  address: OFFICIAL_ADDRESS,
  shortAddress: 'Zona 6, Col. Las Lomas, Chiquimula',
  phone: '+502 7942 4777',
  phoneRaw: '+50279424777',
  whatsapp: '+502 5218 8115',
  whatsappRaw: '50252188115',
  schedule: 'Lunes a Domingo: 7:00 AM – 9:45 PM',
  hours: '7:00 AM - 9:45 PM',
  instagram: '@tonysgrill.gt',
  instagramUrl: 'https://instagram.com/tonysgrill.gt',
  facebook: '/tonysgrillgt',
  facebookUrl: 'https://facebook.com/tonysgrillgt',
  domain: 'tonysgrillgt.com',
};

export const SITE_CONTENT = {
  hero: {
    tagline: 'Chiquimula, Guatemala',
    headlineMain: 'LOS MEJORES CORTES',
    headlineAccent: 'A LA PARRILLA',
    headlineCity: 'EN CHIQUIMULA',
    subheadline:
      'Restaurante familiar de referencia en Chiquimula, especializado en cortes de carne a la parrilla, pizzas artesanales, pastas, hamburguesas y desayunos tradicionales.',
    bgImageUrl: '/images/hero-tonys-grill.jpg',
    ctaMenuText: 'Ver Menú',
  },
  about: {
    eyebrow: 'Nuestra Casa',
    title: 'Restaurante familiar de referencia en',
    titleAccent: 'Chiquimula',
    description:
      'Especializado en cortes de carne a la parrilla, pizzas artesanales, pastas, hamburguesas y desayunos tradicionales.',
    pillars: [
      { id: '1', title: 'Cortes a la Parrilla', desc: 'Cortes selectos asados a las brasas de carbón y leña.', iconName: 'Beef' },
      { id: '2', title: 'Pizzas Artesanales', desc: 'Masa fermentada lentamente y horneada a la piedra.', iconName: 'Pizza' },
      { id: '3', title: 'Pastas Frescas', desc: 'Elaboradas en casa con recetas tradicionales.', iconName: 'UtensilsCrossed' },
      { id: '4', title: 'Hamburguesas', desc: 'Blend propio de carne selecta en pan brioche.', iconName: 'Sandwich' },
      { id: '5', title: 'Desayunos Tradicionales', desc: 'Auténtico sabor regional servido desde las 7:00 AM.', iconName: 'Coffee' },
    ] as PillarItem[],
  },
  events: {
    eyebrow: 'Banquetes & Ocasiones',
    title: 'Servicio de banquetes y eventos especiales con',
    titleAccent: 'menú personalizado',
    description:
      'Ofrecemos atención integral para sus eventos y banquetes. Diseñamos propuestas gastronómicas a la medida de su ocasión, con la calidad, el sabor y la hospitalidad que nos distingue en Chiquimula.',
    imageUrl: '/images/fajitas-mixtas.jpg',
    cardTitle: 'Menú a la Medida de su Evento',
    cardSubtitle: 'Asesoría directa y atención personalizada',
  },
  contact: {
    eyebrow: 'Ubicación',
    title: 'Visítenos en',
    titleAccent: 'Chiquimula',
    address: OFFICIAL_ADDRESS,
    phone: '+502 7942 4777',
    phoneRaw: '+50279424777',
    whatsapp: '+502 5218 8115',
    whatsappRaw: '50252188115',
    schedule: 'Lunes a Domingo: 7:00 AM – 9:45 PM',
    reference: 'Frente a Zona Vial 8, Chiquimula',
    instagramHandle: '@tonysgrill.gt',
    instagramUrl: 'https://instagram.com/tonysgrill.gt',
    facebookHandle: '/tonysgrillgt',
    facebookUrl: 'https://facebook.com/tonysgrillgt',
    domain: 'tonysgrillgt.com',
  },
  promos: (promosJson as RawPromoInput[])
    .filter((p) => p.active !== false)
    .map(normalizePromo),
};

export const FEATURED_DISHES: MenuItem[] = [
  {
    id: 'car-03',
    name: 'Puyazo Americano',
    category: 'cortes',
    price: 'Q140.00',
    description: 'Corte jugoso con marmoleo equilibrado y cobertura de grasa dorada al carbón.',
    tag: 'Asados y Carnes',
    image: '/images/puyazo-importado.jpg',
  },
  {
    id: 'car-05',
    name: 'Mar y Tierra (Combo)',
    category: 'cortes',
    price: 'Q169.00',
    description: 'Combinación especial de corte selecto a la parrilla acompañado de camarones.',
    tag: 'Asados y Carnes',
    image: '/images/mar-y-tierra.jpg',
  },
  {
    id: 'car-06',
    name: 'Churrasquito Económico',
    category: 'cortes',
    price: 'Q70.00',
    description: 'Porción personal de carne asada acompañada de arroz, frijoles y ensalada fresca.',
    tag: 'Asados y Carnes',
    image: '/images/churrasquito-res.jpg',
  },
];
