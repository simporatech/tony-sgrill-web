import menuItemsJson from './menuItems.json';

export interface MenuDataItem {
  id: string;
  name?: string;
  price?: number;
  category?: string;
  description?: string;
  image?: string;
  active?: boolean;
  categoria: string;
  slugCategoria: string;
  nombre: string;
  descripcion: string;
  precioQ: number;
  precioLabel?: string;
  imagen: string;
  destacado: boolean;
}

export interface MenuCategoryFilter {
  label: string;
  slug: string;
}

export interface PdfMenuDocument {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  pagesLabel: string;
  sizeLabel: string;
  badge: string;
  file: string;
  downloadName: string;
}

export const PDF_MENUS: PdfMenuDocument[] = [
  {
    id: 'almuerzos',
    title: 'Menú Principal y Almuerzos 2026',
    shortTitle: 'Almuerzos 2026',
    subtitle: 'Carnes, Parrilladas, Mariscos, Pastas, Pizzas, Antojitos, Cenas y Bebidas.',
    pagesLabel: '30 Páginas',
    sizeLabel: '6.1 MB',
    badge: 'Nuevo 2026',
    file: '/pdfs/menu-almuerzos-2026.pdf',
    downloadName: 'Menu-Almuerzos-Tonys-Grill-2026.pdf',
  },
  {
    id: 'desayunos',
    title: 'Menú de Desayunos (7:00 – 11:00 AM)',
    shortTitle: 'Desayunos',
    subtitle: 'Desayunos típicos, Omelettes, Panqueques, Muffins, Livianos y Kids.',
    pagesLabel: '4 Páginas',
    sizeLabel: '0.6 MB',
    badge: '7 a 11 AM',
    file: '/pdfs/menu-desayunos.pdf',
    downloadName: 'Menu-Desayunos-Tonys-Grill.pdf',
  },
  {
    id: 'fresh',
    title: "Menú Tony's Fresh Eats & Coctelería",
    shortTitle: 'Fresh Eats',
    subtitle: 'Coctelería 2x1, Bebidas Refrescantes, Antojitos Típicos, Garnachas y Carpaccio.',
    pagesLabel: '4 Vistas',
    sizeLabel: '1.3 MB',
    badge: 'Fresh Eats',
    file: '/pdfs/menu-fresh-eats.pdf',
    downloadName: 'Menu-Fresh-Eats-Tonys-Grill.pdf',
  },
  {
    id: 'eventos',
    title: 'Menú de Eventos y Banquetes 2026',
    shortTitle: 'Eventos 2026',
    subtitle: 'Entradas, Platillos Fuertes V.I.P., Menú Infantil, Refacciones y Salón.',
    pagesLabel: '4 Páginas',
    sizeLabel: '0.7 MB',
    badge: 'Eventos 2026',
    file: '/pdfs/menu-eventos-2026.pdf',
    downloadName: 'Menu-Eventos-2026-Tonys-Grill.pdf',
  },
];

export const MENU_FILTER_CATEGORIES: MenuCategoryFilter[] = [
  { label: 'Todos', slug: 'todos' },
  { label: 'Asados, Combos y Pollo', slug: 'asados-y-carnes' },
  { label: 'Desayunos', slug: 'desayunos' },
  { label: 'Mariscos y Sopas', slug: 'mariscos-y-sopas' },
  { label: 'Pizzas, Pastas y Lasañas', slug: 'pizzas-y-lasanas' },
  { label: 'Antojitos, Burgers y Cenas', slug: 'antojitos-y-cenas' },
  { label: 'Ensaladas', slug: 'ensaladas' },
  { label: 'Crepas y Postres', slug: 'crepas-y-postres' },
  { label: "Bebidas y Tony's Fresh", slug: 'bebidas-y-fresh' },
  { label: 'Promociones', slug: 'promociones' },
  { label: 'Menú de Eventos', slug: 'eventos' },
];

/**
 * Organized visual galleries per category combining all 40 local compressed
 * dish/promo photos (/images/*.jpg) and the official 2026 menu pages (/menu-pages/*.jpg).
 */
export const CATEGORY_PDF_PAGES: Record<string, { title: string; image: string }[]> = {
  'asados-y-carnes': [
    { title: 'Carta 2026: Asados y Carnes', image: '/menu-pages/almuerzo-02.jpg' },
    { title: 'Carta 2026: Combos', image: '/menu-pages/almuerzo-03.jpg' },
    { title: 'Carta 2026: Parrilladas Familiares', image: '/menu-pages/almuerzo-04.jpg' },
    { title: 'Carta 2026: Aire, Mar y Tierra & Entraña', image: '/menu-pages/almuerzo-05.jpg' },
    { title: 'Carta 2026: Pollo', image: '/menu-pages/almuerzo-06.jpg' },
    { title: 'Carta 2026: Sizzling Fajitas & Pinchos', image: '/menu-pages/almuerzo-07.jpg' },
    { title: 'Puyazo Importado', image: '/images/puyazo-importado.jpg' },
    { title: 'Mar y Tierra', image: '/images/mar-y-tierra.jpg' },
    { title: 'Aire, Mar y Tierra', image: '/images/aire-mar-y-tierra.jpg' },
    { title: 'Churrasquito de Res', image: '/images/churrasquito-res.jpg' },
    { title: 'Costilla Ahumada', image: '/images/costilla-ahumada.jpg' },
    { title: 'Fajitas Mixtas (Pollo, Res & Camarón)', image: '/images/fajitas-mixtas.jpg' },
    { title: 'Pollo Asado', image: '/images/pollo-asado.jpg' },
  ],
  desayunos: [
    { title: 'Portada Desayunos', image: '/menu-pages/desayunos-01.jpg' },
    { title: 'Desayunos & Omelettes', image: '/menu-pages/desayunos-02.jpg' },
    { title: 'Panqueques, Muffins & Kids', image: '/menu-pages/desayunos-03.jpg' },
    { title: 'Livianos & Extras', image: '/menu-pages/desayunos-04.jpg' },
    { title: 'Desayuno Ranchero', image: '/images/desayuno-ranchero.jpg' },
    { title: 'Huevos con Loroco de Temporada', image: '/images/desayuno-loroco.jpg' },
    { title: 'Desayunos de 7 a 11 AM', image: '/images/desayunos-frutas.jpg' },
  ],
  'mariscos-y-sopas': [
    { title: 'Carta 2026: Mariscos Especiales & Camarones', image: '/menu-pages/almuerzo-08.jpg' },
    { title: 'Carta 2026: Ceviches, Sopas & Tapado', image: '/menu-pages/almuerzo-09.jpg' },
    { title: 'Ceviche de Camarón', image: '/images/ceviche-camaron.jpg' },
    { title: 'Salmón a la Plancha', image: '/images/salmon-plancha.jpg' },
    { title: 'Camarones Jumbo', image: '/images/camarones-jumbo.jpg' },
    { title: 'Camarones Empanizados', image: '/images/camarones-empanizados.jpg' },
    { title: 'Mojarra Frita', image: '/images/mojarra-frita.jpg' },
    { title: 'Sopa de Mariscos', image: '/images/sopa-mariscos.jpg' },
    { title: 'Sopa de Mariscos Especial', image: '/images/sopa-mariscos-especial.jpg' },
    { title: 'Domingo de Caldo de Res', image: '/images/caldo-de-res-domingo.jpg' },
    { title: 'Caldo de Res Dominical', image: '/images/caldo-de-res.jpg' },
  ],
  'pizzas-y-lasanas': [
    { title: 'Carta 2026: Especiales, Lasaña & Calzone', image: '/menu-pages/almuerzo-10.jpg' },
    { title: 'Carta 2026: Pastas', image: '/menu-pages/almuerzo-19.jpg' },
    { title: 'Carta 2026: Combo Pizzas', image: '/menu-pages/almuerzo-28.jpg' },
    { title: 'Carta 2026: Pizzas (4 Tamaños)', image: '/menu-pages/almuerzo-29.jpg' },
    { title: 'Martes y Jueves Pizza 2x1', image: '/images/promo-pizza-2x1.jpg' },
    { title: 'Lasaña Boloñesa', image: '/images/lasana-bolonesa.jpg' },
    { title: 'Pizza Especial', image: '/images/pizza-especial.jpg' },
    { title: 'Pizza de Loroco', image: '/images/pizza-loroco.jpg' },
    { title: 'Pizza de Loroco por Temporada', image: '/images/pizza-loroco-temporada.jpg' },
    { title: 'Calzón Supremo', image: '/images/calzon-supremo.jpg' },
    { title: 'Pasta Alfredo', image: '/images/pasta-alfredo.jpg' },
    { title: 'Pasta al Ajillo', image: '/images/pasta-ajillo.jpg' },
  ],
  'antojitos-y-cenas': [
    { title: 'Carta 2026: Carpaccio Especial', image: '/menu-pages/almuerzo-11.jpg' },
    { title: 'Carta 2026: Antojitos Dulce & Salado', image: '/menu-pages/almuerzo-12.jpg' },
    { title: 'Carta 2026: Antojitos Especiales', image: '/menu-pages/almuerzo-13.jpg' },
    { title: 'Carta 2026: Tradicionales & Al Horno', image: '/menu-pages/almuerzo-14.jpg' },
    { title: 'Carta 2026: Típicos & Sándwiches', image: '/menu-pages/almuerzo-15.jpg' },
    { title: 'Carta 2026: Nachos Chilibeans & Nuditos', image: '/menu-pages/almuerzo-16.jpg' },
    { title: 'Carta 2026: Hamburguesas', image: '/menu-pages/almuerzo-20.jpg' },
    { title: 'Carta 2026: Cenas Tradicionales', image: '/menu-pages/almuerzo-21.jpg' },
    { title: 'Carta 2026: Menú Infantil', image: '/menu-pages/almuerzo-22.jpg' },
    { title: "Tony's Fresh: Antojitos (Panorámica)", image: '/menu-pages/fresh-04.jpg' },
    { title: 'Exquisito Carpaccio', image: '/images/carpaccio.jpg' },
    { title: 'Hamburguesa Filadelfia', image: '/images/hamburguesa-filadelfia.jpg' },
    { title: 'Burrito Chapín', image: '/images/burrito-chapin.jpg' },
    { title: 'Pan Baguette', image: '/images/pan-baguette.jpg' },
    { title: 'Tacos Mexicanos', image: '/images/tacos-mexicanos.jpg' },
    { title: 'Exquisitas Garnachas', image: '/images/garnachas.jpg' },
    { title: 'Antojitos & Cubetazo Fresh', image: '/images/fresh-combo-antojitos.jpg' },
  ],
  ensaladas: [
    { title: 'Carta 2026: Ensaladas Especiales', image: '/menu-pages/almuerzo-18.jpg' },
    { title: 'Ensalada Californiana', image: '/images/ensalada-californiana.jpg' },
  ],
  'crepas-y-postres': [
    { title: 'Carta 2026: Crepas Dulces, Saladas & Postres', image: '/menu-pages/almuerzo-17.jpg' },
    { title: 'Carta 2026: American Doughnuts', image: '/menu-pages/almuerzo-23.jpg' },
    { title: 'Carta 2026: Antojitos Dulces (Canelitas, Hojuelas, Canoa)', image: '/menu-pages/almuerzo-12.jpg' },
  ],
  'bebidas-y-fresh': [
    { title: 'Carta 2026: Bebidas Calientes', image: '/menu-pages/almuerzo-24.jpg' },
    { title: 'Carta 2026: Bebidas Frías', image: '/menu-pages/almuerzo-25.jpg' },
    { title: 'Carta 2026: Bebidas Preparadas', image: '/menu-pages/almuerzo-26.jpg' },
    { title: 'Carta 2026: Licores, Cervezas & Vinos', image: '/menu-pages/almuerzo-27.jpg' },
    { title: "Tony's Fresh: Antojitos & Bebidas", image: '/menu-pages/fresh-01.jpg' },
    { title: "Tony's Fresh: Cóctelería 2x1", image: '/menu-pages/fresh-02.jpg' },
    { title: "Tony's Fresh: Vista Panorámica Cócteles", image: '/menu-pages/fresh-03.jpg' },
    { title: "Cóctelería Tony's Fresh", image: '/images/cocteleria-fresh.jpg' },
    { title: 'Sangría 2xQ49', image: '/images/promo-sangria.jpg' },
    { title: 'Capuchino 2xQ29', image: '/images/promo-capuchino.jpg' },
    { title: 'Ponche de Frutas y Chocolate Caliente', image: '/images/ponche-chocolate.jpg' },
    { title: 'Ponche de Frutas Q25', image: '/images/ponche-frutas.jpg' },
    { title: 'Antojitos, Sangría, Vino & Carpaccio', image: '/images/fresh-antojitos-vinos.jpg' },
  ],
  promociones: [
    { title: 'Combo Pizzas Familiares (Q149 - Q175)', image: '/menu-pages/almuerzo-28.jpg' },
    { title: 'Promoción Pizza Peperoni Q55', image: '/menu-pages/almuerzo-29.jpg' },
    { title: 'Martes y Jueves Pizza 2x1', image: '/images/promo-pizza-2x1.jpg' },
    { title: 'Desayuno de Temporada: Huevos con Loroco', image: '/images/desayuno-loroco.jpg' },
    { title: 'Capuchino 2xQ29', image: '/images/promo-capuchino.jpg' },
    { title: 'Sangría 2xQ49', image: '/images/promo-sangria.jpg' },
    { title: 'Pizza de Loroco por Temporada', image: '/images/pizza-loroco-temporada.jpg' },
    { title: 'Domingo de Caldo de Res', image: '/images/caldo-de-res-domingo.jpg' },
    { title: 'Caldo de Res Dominical', image: '/images/caldo-de-res.jpg' },
    { title: 'Cubetazo + 6 Garnachas Q150', image: '/images/fresh-combo-antojitos.jpg' },
    { title: 'Coctelería 2xQ49 & Cubetazos', image: '/images/cocteleria-fresh.jpg' },
    { title: 'Ponche de Frutas & Chocolate Q25', image: '/images/ponche-chocolate.jpg' },
  ],
  eventos: [
    { title: 'Eventos 2026: Entradas y Platillos Fuertes', image: '/menu-pages/eventos-1.jpg' },
    { title: 'Eventos 2026: Menú Infantil y Refacciones Saladas', image: '/menu-pages/eventos-2.jpg' },
    { title: 'Eventos 2026: Descorche, Horarios y Pagos', image: '/menu-pages/eventos-3.jpg' },
    { title: 'Eventos 2026: Salón 1 Nivel y Condiciones', image: '/menu-pages/eventos-4.jpg' },
  ],
};

export const OFFICIAL_PHONE_LINES = [
  { label: 'Línea 1', display: '+502 7942-4777', href: 'tel:+50279424777' },
  { label: 'Línea 2', display: '+502 7942-4776', href: 'tel:+50279424776' },
  { label: 'Línea 3', display: '+502 5237-5638', href: 'tel:+50252375638' },
] as const;

export const OFFICIAL_ADDRESS =
  '9 Calle, 15 Avenida, Zona 6, Colonia Las Lomas de Chiquimula, frente a Zona Vial 8, Chiquimula 20001, Guatemala.';

export const WHATSAPP_INQUIRY_TEXT = "Hola Tony's Grill, tengo una consulta sobre el menú";

export const menuData: MenuDataItem[] = (menuItemsJson as MenuDataItem[]).filter((item) => item.active !== false);
