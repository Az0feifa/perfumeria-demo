// Datos de la DEMO. Marca, casas y fragancias son ficticias.
export const store = {
  name: 'Velora Perfumería',
  short: 'Velora',
  tagline: 'Perfumería de autor y fragancias originales',
  description:
    'Tienda de demostración de perfumes originales en Costa Rica: catálogo con filtros, ficha de producto, carrito, pago con tarjeta, SINPE Móvil o transferencia y envíos a todo el país.',
  phoneDisplay: '+506 0000-0000 (demo)',
  email: 'hola@velora-demo.cr',
  address: 'Calle Central, San Pedro de Montes de Oca, San José',
  city: 'San Pedro',
  region: 'San José',
  postal: '11501',
  geo: { lat: 9.9333, lng: -84.0502 },
  hours: [
    { days: 'Lunes a viernes', time: '9:00 a. m. a 7:00 p. m.' },
    { days: 'Sábados', time: '10:00 a. m. a 5:00 p. m.' },
    { days: 'Domingos', time: 'Cerrado (la tienda en línea sigue abierta)' },
  ],
  social: [
    { name: 'Instagram', href: '#', icon: 'instagram' },
    { name: 'Facebook', href: '#', icon: 'facebook' },
    { name: 'TikTok', href: '#', icon: 'tiktok' },
  ],
  freeShippingFrom: 50000,
};

// CTA del creador de la demo (Gerald)
export const leadWhatsApp = {
  number: '50672987020',
  text: 'Hola, me gustó la demo de la tienda de perfumes y quiero una para mi negocio.',
};
export const waLink = (extra = '') =>
  `https://wa.me/${leadWhatsApp.number}?text=${encodeURIComponent(leadWhatsApp.text + (extra ? ' ' + extra : ''))}`;

export type Gender = 'dama' | 'caballero' | 'unisex';
export type Family = 'Floral' | 'Amaderado' | 'Ámbar' | 'Cítrico' | 'Fresco' | 'Gourmand';

export interface Size { ml: number; price: number; compareAt?: number }
export interface Product {
  slug: string;
  img: string;
  img2: string;
  name: string;
  house: string;
  gender: Gender;
  family: Family;
  concentration: 'EDT' | 'EDP' | 'Parfum' | 'Extrait' | 'Body Mist' | 'Estuche';
  sizes: Size[];
  notes: { salida: string[]; corazon: string[]; fondo: string[] };
  description: string;
  colors: { glass: string; liquid: string; cap: string };
  shape: 'round' | 'tall' | 'square' | 'flask';
  tags: ('nuevo' | 'oferta' | 'top')[];
  collections: string[];
  stock: number;
  occasion: string;
}

const p = (x: Product) => x;

export const products: Product[] = [
  p({ slug: 'lumiere-de-cacao', img: '1733660227163-01bc46e0d7d7', img2: '1602928298849-325cec8771c0', name: 'Lumière de Cacao', house: 'Maison Solenne', gender: 'dama', family: 'Gourmand', concentration: 'EDP',
    sizes: [{ ml: 50, price: 38500 }, { ml: 100, price: 52000 }], notes: { salida: ['Pera', 'Bergamota'], corazon: ['Cacao', 'Jazmín sambac'], fondo: ['Vainilla de Madagascar', 'Haba tonka'] },
    description: 'Un gourmand cálido y elegante: cacao tostado envuelto en jazmín, con un fondo cremoso de vainilla que dura todo el día.',
    colors: { glass: '#f3d9c4', liquid: '#b5651d', cap: '#3b2416' }, shape: 'round', tags: ['top'], collections: ['dama', 'mas-vendidos', 'regalos'], stock: 12, occasion: 'Noche y citas' }),
  p({ slug: 'brisa-de-cedro', img: '1705899844877-81bb0a0665c1', img2: '1705899853374-d91c048b81d2', name: 'Brisa de Cedro', house: 'Casa Ceiba', gender: 'caballero', family: 'Amaderado', concentration: 'EDT',
    sizes: [{ ml: 100, price: 34000, compareAt: 41000 }], notes: { salida: ['Pimienta rosa', 'Limón'], corazon: ['Cedro del Atlas', 'Lavanda'], fondo: ['Vetiver', 'Ámbar gris'] },
    description: 'Fresco y amaderado para el día a día. Abre con pimienta y limón, y se asienta en cedro y vetiver.',
    colors: { glass: '#dfe6e0', liquid: '#7c8b6a', cap: '#2b2b2b' }, shape: 'square', tags: ['oferta'], collections: ['caballero', 'ofertas'], stock: 8, occasion: 'Oficina y día' }),
  p({ slug: 'nube-de-azahar', img: '1615108395437-df128ad79e80', img2: '1778434505577-28b8e26384f2', name: 'Nube de Azahar', house: 'Atelier Nube', gender: 'dama', family: 'Floral', concentration: 'EDP',
    sizes: [{ ml: 30, price: 24500 }, { ml: 90, price: 46000 }], notes: { salida: ['Mandarina', 'Neroli'], corazon: ['Azahar', 'Peonía'], fondo: ['Almizcle blanco', 'Sándalo'] },
    description: 'Floral luminoso, limpio y femenino. Azahar y peonía sobre un fondo suave de almizcle.',
    colors: { glass: '#fbeff2', liquid: '#f0b8c4', cap: '#d9b56c' }, shape: 'round', tags: ['nuevo'], collections: ['dama', 'novedades'], stock: 20, occasion: 'Día y primavera' }),
  p({ slug: 'noir-pacifico', img: '1553699357-fdefb876c402', img2: '1598634222670-87c5f558119c', name: 'Noir Pacífico', house: 'Noir Pacífico', gender: 'caballero', family: 'Fresco', concentration: 'EDP',
    sizes: [{ ml: 100, price: 49500 }, { ml: 200, price: 72000 }], notes: { salida: ['Sal marina', 'Toronja'], corazon: ['Salvia', 'Geranio'], fondo: ['Musgo de roble', 'Ámbar'] },
    description: 'Acuático intenso con alma de noche costera. Proyección alta y buena duración.',
    colors: { glass: '#1f2d3d', liquid: '#3d6e8f', cap: '#c0c0c0' }, shape: 'tall', tags: ['top'], collections: ['caballero', 'mas-vendidos'], stock: 15, occasion: 'Salidas y verano' }),
  p({ slug: 'ambar-sagrado', img: '1733660227168-444e3c751a1e', img2: '1783431412504-dba295fdee4e', name: 'Ámbar Sagrado', house: 'Lumen & Co.', gender: 'unisex', family: 'Ámbar', concentration: 'Extrait',
    sizes: [{ ml: 50, price: 62000 }, { ml: 100, price: 89000 }], notes: { salida: ['Azafrán', 'Cardamomo'], corazon: ['Rosa de Taif', 'Incienso'], fondo: ['Ámbar', 'Oud', 'Pachulí'] },
    description: 'Extracto oriental profundo, para quien busca un aroma que deje huella. Unas gotas bastan.',
    colors: { glass: '#3a2412', liquid: '#c77d2a', cap: '#d4af37' }, shape: 'square', tags: ['top'], collections: ['unisex', 'mas-vendidos', 'regalos'], stock: 6, occasion: 'Noche y eventos' }),
  p({ slug: 'citrico-tropical', img: '1709551264866-4573279d4c3e', img2: '1622618991746-fe6004db3a47', name: 'Cítrico Tropical', house: 'Verde Selva', gender: 'unisex', family: 'Cítrico', concentration: 'EDT',
    sizes: [{ ml: 100, price: 22000, compareAt: 27500 }], notes: { salida: ['Limón mandarina', 'Maracuyá'], corazon: ['Hoja de té', 'Jengibre'], fondo: ['Almizcle', 'Cedro'] },
    description: 'Una explosión cítrica con frutas tropicales. Ligero, alegre y perfecto para el clima de Costa Rica.',
    colors: { glass: '#fff6d6', liquid: '#f4c542', cap: '#3f7d4e' }, shape: 'flask', tags: ['oferta'], collections: ['unisex', 'ofertas'], stock: 25, occasion: 'Día y calor' }),
  p({ slug: 'rosa-imperial', img: '1617839400561-d55457a29da2', img2: '1778434505577-28b8e26384f2', name: 'Rosa Imperial', house: 'Maison Solenne', gender: 'dama', family: 'Floral', concentration: 'Parfum',
    sizes: [{ ml: 50, price: 58000 }], notes: { salida: ['Lichi', 'Frambuesa'], corazon: ['Rosa damascena', 'Magnolia'], fondo: ['Pachulí', 'Ámbar'] },
    description: 'La rosa en su versión más sofisticada: frutal al inicio y con un fondo chipre elegante.',
    colors: { glass: '#f7d6dc', liquid: '#c9466b', cap: '#e8c87a' }, shape: 'round', tags: [], collections: ['dama', 'regalos'], stock: 9, occasion: 'Eventos' }),
  p({ slug: 'vetiver-volcan', img: '1647507653704-bde7f2d6dbf0', img2: '1705899844877-81bb0a0665c1', name: 'Vetiver Volcán', house: 'Casa Ceiba', gender: 'caballero', family: 'Amaderado', concentration: 'EDP',
    sizes: [{ ml: 100, price: 44000 }], notes: { salida: ['Bergamota', 'Pimienta negra'], corazon: ['Vetiver de Haití', 'Iris'], fondo: ['Cuero', 'Madera ahumada'] },
    description: 'Ahumado, terroso y con carácter. Inspirado en la tierra volcánica.',
    colors: { glass: '#2e2a26', liquid: '#6b5a3e', cap: '#1a1a1a' }, shape: 'tall', tags: ['nuevo'], collections: ['caballero', 'novedades'], stock: 11, occasion: 'Noche y otoño' }),
  p({ slug: 'vainilla-orquidea', img: '1721068642990-09a06f8fe261', img2: '1615108395437-df128ad79e80', name: 'Vainilla & Orquídea', house: 'Atelier Nube', gender: 'dama', family: 'Gourmand', concentration: 'Body Mist',
    sizes: [{ ml: 250, price: 9500 }], notes: { salida: ['Coco'], corazon: ['Orquídea'], fondo: ['Vainilla', 'Azúcar'] },
    description: 'Bruma corporal suave y dulce para refrescarte durante el día.',
    colors: { glass: '#fff1e6', liquid: '#f2c9a0', cap: '#ffffff' }, shape: 'tall', tags: [], collections: ['dama', 'body-mist'], stock: 40, occasion: 'Diario' }),
  p({ slug: 'menta-glaciar', img: '1720423514789-15a33e59fc81', img2: '1594125311687-3b1b3eafa9f4', name: 'Menta Glaciar', house: 'Noir Pacífico', gender: 'caballero', family: 'Fresco', concentration: 'EDT',
    sizes: [{ ml: 100, price: 26000 }], notes: { salida: ['Menta', 'Lima'], corazon: ['Lavanda', 'Manzana verde'], fondo: ['Almizcle', 'Madera clara'] },
    description: 'Frescura limpia e inmediata. Ideal para el gimnasio, la oficina o después de la ducha.',
    colors: { glass: '#e2f4f4', liquid: '#7cc6c6', cap: '#2b4c5c' }, shape: 'square', tags: [], collections: ['caballero'], stock: 18, occasion: 'Día y deporte' }),
  p({ slug: 'oud-nocturno', img: '1627933234009-0f5ce6eb4e3a', img2: '1783431412504-dba295fdee4e', name: 'Oud Nocturno', house: 'Lumen & Co.', gender: 'unisex', family: 'Ámbar', concentration: 'EDP',
    sizes: [{ ml: 100, price: 39000, compareAt: 47000 }], notes: { salida: ['Ciruela', 'Canela'], corazon: ['Oud', 'Rosa'], fondo: ['Benjuí', 'Vainilla'] },
    description: 'Oud especiado con ciruela y canela. Una opción árabe moderna, cálida y envolvente.',
    colors: { glass: '#2b1d2e', liquid: '#7a3b5a', cap: '#c9a24a' }, shape: 'round', tags: ['oferta', 'top'], collections: ['unisex', 'ofertas', 'mas-vendidos'], stock: 7, occasion: 'Noche' }),
  p({ slug: 'jardin-de-te', img: '1594125311687-3b1b3eafa9f4', img2: '1709551264866-4573279d4c3e', name: 'Jardín de Té', house: 'Verde Selva', gender: 'unisex', family: 'Fresco', concentration: 'EDT',
    sizes: [{ ml: 50, price: 19500 }, { ml: 100, price: 28500 }], notes: { salida: ['Té verde', 'Limón'], corazon: ['Jazmín', 'Higo'], fondo: ['Cedro', 'Almizcle'] },
    description: 'Verde, sereno y fácil de llevar. Un aroma que no cansa.',
    colors: { glass: '#eef3e2', liquid: '#9fb86a', cap: '#ffffff' }, shape: 'flask', tags: [], collections: ['unisex'], stock: 14, occasion: 'Día' }),
  p({ slug: 'estuche-solenne-duo', img: '1721068642990-09a06f8fe261', img2: '1733660227163-01bc46e0d7d7', name: 'Estuche Solenne Dúo', house: 'Maison Solenne', gender: 'dama', family: 'Floral', concentration: 'Estuche',
    sizes: [{ ml: 100, price: 59000, compareAt: 68000 }], notes: { salida: ['Pera'], corazon: ['Jazmín', 'Rosa'], fondo: ['Vainilla'] },
    description: 'Estuche de regalo: perfume de 100 ml + loción corporal de 75 ml. Listo para regalar.',
    colors: { glass: '#f6e3d3', liquid: '#d48c6a', cap: '#3b2416' }, shape: 'round', tags: ['oferta'], collections: ['estuches', 'regalos', 'ofertas', 'dama'], stock: 5, occasion: 'Regalo' }),
  p({ slug: 'estuche-ceiba-viaje', img: '1705899853374-d91c048b81d2', img2: '1647507653704-bde7f2d6dbf0', name: 'Estuche Ceiba Viaje', house: 'Casa Ceiba', gender: 'caballero', family: 'Amaderado', concentration: 'Estuche',
    sizes: [{ ml: 100, price: 42000 }], notes: { salida: ['Limón'], corazon: ['Cedro'], fondo: ['Vetiver'] },
    description: 'Perfume de 100 ml + atomizador de viaje de 10 ml + bálsamo para después de afeitar.',
    colors: { glass: '#dfe6e0', liquid: '#7c8b6a', cap: '#2b2b2b' }, shape: 'square', tags: [], collections: ['estuches', 'regalos', 'caballero'], stock: 6, occasion: 'Regalo' }),
  p({ slug: 'flor-de-cafe', img: '1602928298849-325cec8771c0', img2: '1733660227163-01bc46e0d7d7', name: 'Flor de Café', house: 'Atelier Nube', gender: 'dama', family: 'Gourmand', concentration: 'EDP',
    sizes: [{ ml: 75, price: 36000 }], notes: { salida: ['Flor de café', 'Bergamota'], corazon: ['Café tostado', 'Jazmín'], fondo: ['Caramelo', 'Pachulí'] },
    description: 'Un homenaje al café de altura: floral, tostado y adictivo.',
    colors: { glass: '#efe1d1', liquid: '#7b4a2b', cap: '#e5d3b3' }, shape: 'flask', tags: ['nuevo', 'top'], collections: ['dama', 'novedades', 'mas-vendidos'], stock: 10, occasion: 'Tarde y noche' }),
  p({ slug: 'cuero-y-tabaco', img: '1760920250029-36af9369a0bb', img2: '1553699357-fdefb876c402', name: 'Cuero & Tabaco', house: 'Lumen & Co.', gender: 'caballero', family: 'Ámbar', concentration: 'Parfum',
    sizes: [{ ml: 100, price: 64000 }], notes: { salida: ['Ron', 'Pimienta'], corazon: ['Tabaco', 'Cuero'], fondo: ['Vainilla', 'Madera de guayaco'] },
    description: 'Elegancia clásica: tabaco dulce, cuero suave y un toque de ron.',
    colors: { glass: '#3d2a1c', liquid: '#8b5a2b', cap: '#111111' }, shape: 'square', tags: [], collections: ['caballero', 'regalos'], stock: 4, occasion: 'Noche y eventos' }),
  p({ slug: 'mar-de-sal', img: '1761659760494-32b921a2449f', img2: '1720423514789-15a33e59fc81', name: 'Mar de Sal', house: 'Noir Pacífico', gender: 'unisex', family: 'Fresco', concentration: 'EDP',
    sizes: [{ ml: 50, price: 29000 }, { ml: 100, price: 41000 }], notes: { salida: ['Sal', 'Limón'], corazon: ['Algas', 'Lirio'], fondo: ['Ámbar gris', 'Madera flotante'] },
    description: 'La piel después de un día de playa. Salino, luminoso y unisex.',
    colors: { glass: '#e6f0f5', liquid: '#9cc3d5', cap: '#f0e6d2' }, shape: 'round', tags: ['nuevo'], collections: ['unisex', 'novedades'], stock: 16, occasion: 'Día y verano' }),
  p({ slug: 'pink-sorbet-mist', img: '1617839400561-d55457a29da2', img2: '1622618991746-fe6004db3a47', name: 'Pink Sorbet Mist', house: 'Atelier Nube', gender: 'dama', family: 'Gourmand', concentration: 'Body Mist',
    sizes: [{ ml: 250, price: 8900, compareAt: 11000 }], notes: { salida: ['Fresa'], corazon: ['Sorbete de frambuesa'], fondo: ['Algodón de azúcar'] },
    description: 'Bruma frutal y divertida, perfecta para llevar en el bolso.',
    colors: { glass: '#ffe3ec', liquid: '#ff8fb1', cap: '#ffffff' }, shape: 'tall', tags: ['oferta'], collections: ['dama', 'body-mist', 'ofertas'], stock: 30, occasion: 'Diario' }),
];

export const collections = [
  { slug: 'dama', title: 'Dama', blurb: 'Florales, gourmands y chipres para ella.' },
  { slug: 'caballero', title: 'Caballero', blurb: 'Amaderados, frescos y ámbar para él.' },
  { slug: 'unisex', title: 'Unisex', blurb: 'Aromas para compartir, sin etiquetas.' },
  { slug: 'estuches', title: 'Estuches de regalo', blurb: 'Sets listos para regalar.' },
  { slug: 'body-mist', title: 'Body mist', blurb: 'Brumas corporales para el día a día.' },
  { slug: 'novedades', title: 'Novedades', blurb: 'Lo último que llegó a la tienda.' },
  { slug: 'mas-vendidos', title: 'Más vendidos', blurb: 'Los favoritos de nuestros clientes.' },
  { slug: 'ofertas', title: 'Ofertas', blurb: 'Precios especiales por tiempo limitado.' },
  { slug: 'regalos', title: 'Ideas de regalo', blurb: 'Aciertos seguros para cualquier ocasión.' },
];

export const genderLabel: Record<Gender, string> = { dama: 'Dama', caballero: 'Caballero', unisex: 'Unisex' };

export const fmt = (n: number) => '₡' + new Intl.NumberFormat('es-CR', { maximumFractionDigits: 0 }).format(n).replace(/\u00a0/g, ' ');
export const minPrice = (x: Product) => Math.min(...x.sizes.map((s) => s.price));
export const maxPrice = (x: Product) => Math.max(...x.sizes.map((s) => s.price));

export const faqs = [
  { q: '¿Los perfumes son 100 % originales?', a: 'Sí. Todos los productos vienen sellados de fábrica y compramos solo a importadores autorizados. Al recibir tu pedido puedes revisarlo antes de firmar la entrega.' },
  { q: '¿Qué métodos de pago aceptan?', a: 'Tarjeta de crédito o débito (Visa, Mastercard y American Express) por medio de una pasarela segura, SINPE Móvil, transferencia bancaria y, en tienda, efectivo. Con tarjetas BAC participantes puedes pagar en cuotas.' },
  { q: '¿Hacen envíos a todo Costa Rica?', a: 'Sí. Enviamos por Correos de Costa Rica a todo el país (2 a 4 días hábiles) y por mensajería en la GAM (24 a 48 horas). El envío es gratis en compras desde ₡50 000.' },
  { q: '¿Cuánto cuesta el envío?', a: 'Correos de Costa Rica: ₡2 500. Mensajería GAM: ₡3 500. Retiro en tienda: gratis. El costo exacto se calcula en el checkout.' },
  { q: '¿Puedo cambiar o devolver un perfume?', a: 'Aceptamos cambios en un plazo de 8 días naturales si el producto está sellado y sin uso. Si llegó dañado, te lo reponemos sin costo.' },
  { q: '¿Qué diferencia hay entre EDT, EDP y Parfum?', a: 'Es la concentración de esencia. Eau de Toilette (EDT) tiene entre 5 % y 15 %, Eau de Parfum (EDP) entre 15 % y 20 % y Parfum o Extrait más de 20 %. A mayor concentración, más duración en la piel.' },
  { q: '¿Venden al por mayor?', a: 'Sí. Tenemos precios para revendedores desde 4 unidades en la primera compra. Completa el formulario de mayoristas y te enviamos la lista de precios.' },
  { q: '¿Puedo retirar mi pedido en la tienda?', a: 'Claro. Elige "Retiro en tienda" en el checkout y te avisamos por WhatsApp cuando esté listo, normalmente el mismo día.' },
];

export const photos = {A3: '1761659760494-32b921a2449f', A5: '1622618991746-fe6004db3a47', A6: '1760920250029-36af9369a0bb', A17: '1602928298849-325cec8771c0', A19: '1615108395437-df128ad79e80', A21: '1778434505577-28b8e26384f2', A22: '1783431412504-dba295fdee4e', B1: '1598634222670-87c5f558119c', B3: '1594125311687-3b1b3eafa9f4', B4: '1705899853374-d91c048b81d2', B5: '1627933234009-0f5ce6eb4e3a', B6: '1705899844877-81bb0a0665c1', B7: '1720423514789-15a33e59fc81', B8: '1617839400561-d55457a29da2', B9: '1553699357-fdefb876c402', B10: '1647507653704-bde7f2d6dbf0', B12: '1709551264866-4573279d4c3e', B13: '1721068642990-09a06f8fe261', B14: '1733660227163-01bc46e0d7d7', B17: '1733660227168-444e3c751a1e'} as const;
export const unsplash = (id: string, w = 800, h?: number, q = 72) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=${q}`;
export const srcset = (id: string, ratio?: number) =>
  [400, 640, 900, 1200, 1600].map((w) => `${unsplash(id, w, ratio ? Math.round(w * ratio) : undefined)} ${w}w`).join(', ');

export const reviews = [
  { name: 'Mariana R.', place: 'Heredia', product: 'Lumière de Cacao', text: 'Me lo recomendaron por WhatsApp y acertaron. Dura todo el día y me preguntan qué llevo puesto.' },
  { name: 'Daniel V.', place: 'Liberia', product: 'Noir Pacífico', text: 'Pedí un martes y el jueves ya lo tenía en Guanacaste. Venía sellado y con bolsa de regalo.' },
  { name: 'Sofía A.', place: 'Cartago', product: 'Nube de Azahar', text: 'Pagué en cuotas con la tarjeta sin complicarme. El aroma es limpio y elegante, perfecto para la oficina.' },
];
