/**
 * Proyectos del portafolio.
 *
 * Sólo proyectos reales. Los de ejemplo (marcas ficticias) se retiraron a ejemplos/proyectos-de-ejemplo.js.
 *
 * Imágenes en /public/projects/<slug>/: cover.jpg → portada del panel 3D;  1.jpg … 6.jpg → capturas de la ficha del proyecto.
 * Si faltan, se dibuja una imagen por código a partir de `palette` y `art` (ver scripts/projectArt.js).
 *
 * art: 'hero' | 'catalog' | 'editorial'  → estilo de la imagen generada.
 *
 * Vídeo: en `images` también se puede poner un .mp4 (grabación de la web con sus animaciones); se reproduce solo, en bucle y sin sonido.
 * Portada animada: `coverVideo` (.mp4) sustituye a `cover` en el panel 3D en cuanto puede reproducirse; `cover` queda como imagen inicial.
 * Responsive: `mobile` (capturas de celular m1.jpg … m6.jpg); si existe, la ficha muestra el switch Desktop / Responsive.
 * Opcionales: `url` (enlace «Ver sitio» al proyecto publicado) y `result` (si no hay una cifra real, se omite y no se muestra).
 */
export const projects = [
  {
    // PROYECTO REAL. Portada animada y capturas tomadas de la web (de momento en casuto-cafe.vercel.app; cambiar `url` cuando pase a su dominio).
    slug: 'casuto',
    // ?v=3: al reemplazar un archivo con el mismo nombre, sube este número para que los navegadores no sigan mostrando el guardado
    cover: '/projects/casuto/cover.jpg?v=3',
    coverVideo: '/projects/casuto/hero.mp4?v=3',
    // capturas: hero · local y horarios · carta con opciones · pedido listo para WhatsApp · cómo pedir
    images: [1, 2, 3, 4, 5].map((n) => `/projects/casuto/${n}.jpg${n === 1 ? '?v=3' : ''}`),
    // celular (390 px), cada captura empieza al inicio de una sección: hero · local · carta · pedido · pago · cómo pedir
    mobile: [1, 2, 3, 4, 5, 6].map((n) => `/projects/casuto/m${n}.jpg?v=2`),
    name: 'Casuto',
    en: { desc: 'Digital menu for a to-go coffee shop in Arequipa: customers choose hot or iced drinks, milk and sweetener, build their order with delivery or pickup and send it ready to the shop’s WhatsApp in seconds.', category: 'Coffee shop · Digital menu and WhatsApp ordering', seo: { title: 'Casuto: digital menu with WhatsApp ordering | GrowLab', description: 'Digital menu for Casuto, a to-go coffee shop in Arequipa: product options, cart, delivery or pickup and orders sent straight to WhatsApp.' } },   // versión en inglés
    // título y descripción para Google (máx. ~60 y ~160 caracteres)
    seo: { title: 'Casuto: carta digital y pedidos por WhatsApp | GrowLab', description: 'Carta digital para Casuto, cafetería to go en Arequipa: opciones por producto, carrito, delivery o recojo y pedido enviado directo a WhatsApp.' },
    desc: 'Carta digital para una cafetería to go en Arequipa: el cliente elige caliente o helado, tipo de leche y endulzante, arma su pedido con delivery o recojo y lo envía listo al WhatsApp del local en segundos.',
    category: 'Cafetería · Carta digital y pedidos por WhatsApp',
    year: '2026',
    url: 'https://casuto-cafe.vercel.app/',
    services: ['UX/UI Design', 'Web Development & Ecommerce', 'SEO On-Page'],
    palette: { bg: '#fdf6ee', fg: '#2d5a7b', accent: '#e8a576' },
    art: 'catalog',
  },
  {
    // PROYECTO REAL. La portada animada y las capturas están tomadas de la web publicada (relengcorp.com).
    slug: 'relengcorp',
    cover: '/projects/relengcorp/cover.jpg',
    coverVideo: '/projects/relengcorp/hero.mp4',      // portada animada del panel 3D: un ciclo completo del hero (sin sonido, en bucle)
    // capturas: hero · soluciones · cifras · página de servicio · nosotros · portafolio (cada una termina donde termina su sección)
    images: [1, 2, 3, 4, 5, 6].map((n) => `/projects/relengcorp/${n}.jpg?v=2`),
    // celular: hero · soluciones · socio técnico · clientes · cifras · contacto
    mobile: [1, 2, 3, 4, 5, 6].map((n) => `/projects/relengcorp/m${n}.jpg?v=2`),
    name: 'Relengcorp',
    en: { desc: 'Corporate website for an engineering company specialized in critical operations: seven strategic solutions, project portfolio, clients and blog, with animations that follow the scroll.', category: 'Industrial engineering · Corporate website', seo: { title: 'Relengcorp: industrial engineering website | GrowLab Portfolio', description: 'Corporate website for Relengcorp, an engineering company in critical operations: UX/UI design, web development, animations and conversion tracking.' } },   // versión en inglés
    // título y descripción para Google (máx. ~60 y ~160 caracteres)
    seo: { title: 'Relengcorp: web de ingeniería industrial | Portafolio GrowLab', description: 'Sitio corporativo para Relengcorp, empresa de ingeniería en operaciones críticas: diseño UX/UI, desarrollo web, animaciones y medición de conversiones.' },
    desc: 'Sitio corporativo para una empresa de ingeniería especializada en operaciones críticas: siete soluciones estratégicas, portafolio de proyectos, clientes y blog, con animaciones que acompañan el scroll.',
    category: 'Ingeniería industrial · Web corporativa',
    year: '2025',
    url: 'https://www.relengcorp.com/',
    services: ['UX/UI Design', 'Web Development & Ecommerce', 'SEO On-Page', 'Tracking & Attribution'],
    palette: { bg: '#141b2d', fg: '#ffffff', accent: '#00a8e8' },
    art: 'hero',
  },
  {
    // PROYECTO REAL. Portada animada y capturas tomadas de la tienda publicada (alpaca111.com).
    slug: 'alpaca-111',
    cover: '/projects/alpaca-111/cover.jpg',
    coverVideo: '/projects/alpaca-111/hero.mp4',
    // capturas: hero · regalos de temporada · productos destacados · hombre y mujer · colección · ficha de producto
    images: [1, 2, 3, 4, 5, 6].map((n) => `/projects/alpaca-111/${n}.jpg?v=2`),
    // celular: hero · regalos · hombre · ficha de producto · bolsa de compras · newsletter
    mobile: [1, 2, 3, 4, 5, 6].map((n) => `/projects/alpaca-111/m${n}.jpg?v=2`),
    name: 'Alpaca 111',
    en: { desc: 'Online store for sustainable alpaca fiber fashion for women, men and home: seasonal campaigns, collections, product pages and online checkout.', category: 'Fashion · Ecommerce', seo: { title: 'Alpaca 111: alpaca fashion ecommerce | GrowLab Portfolio', description: 'Sustainable alpaca fiber fashion ecommerce for Alpaca 111: UX/UI design, collections, product pages and online checkout.' } },   // versión en inglés
    // título y descripción para Google (máx. ~60 y ~160 caracteres)
    seo: { title: 'Alpaca 111: ecommerce de moda en alpaca | Portafolio GrowLab', description: 'Ecommerce de moda sostenible en fibra de alpaca para Alpaca 111: diseño UX/UI, colecciones, fichas de producto y compra en línea.' },
    desc: 'Tienda online de moda sostenible en fibra de alpaca para mujer, hombre y hogar: campañas de temporada, colecciones, fichas de producto y compra en línea.',
    category: 'Moda · Ecommerce',
    year: '2024',
    url: 'https://alpaca111.com/',
    services: ['UX/UI Design', 'Web Development & Ecommerce'],
    palette: { bg: '#efefef', fg: '#111111', accent: '#5d6b2f' },
    art: 'catalog',
  },
  {
    // PROYECTO REAL. Portada animada y capturas tomadas de la web publicada (pacomarca.com).
    slug: 'pacomarca',
    cover: '/projects/pacomarca/cover.jpg',
    coverVideo: '/projects/pacomarca/hero.mp4',
    // capturas: hero · cifras de impacto · fibras · programas · página de fibras · El Quintal del Inca
    images: [1, 2, 3, 4, 5, 6].map((n) => `/projects/pacomarca/${n}.jpg?v=2`),
    // celular: hero · cifras · ecosistema · programas · fibras · únete
    mobile: [1, 2, 3, 4, 5, 6].map((n) => `/projects/pacomarca/m${n}.jpg?v=2`),
    name: 'Pacomarca',
    en: { desc: 'Institutional website for the sustainable alpaca ecosystem led by Grupo Inca: scientific research, fibers, social programs and blog, in Spanish and English.', category: 'Sustainability · Institutional website', seo: { title: 'Pacomarca: bilingual institutional website | GrowLab Portfolio', description: 'Spanish and English institutional website for Pacomarca, Grupo Inca’s sustainable alpaca ecosystem: UX/UI design, development and tracking.' } },   // versión en inglés
    // título y descripción para Google (máx. ~60 y ~160 caracteres)
    seo: { title: 'Pacomarca: web institucional bilingüe | Portafolio GrowLab', description: 'Sitio institucional en español e inglés para Pacomarca, ecosistema de alpaca sostenible del Grupo Inca: diseño UX/UI, desarrollo y medición.' },
    desc: 'Sitio institucional del ecosistema de alpaca sostenible impulsado por el Grupo Inca: investigación científica, fibras, programas sociales y blog, en español e inglés.',
    category: 'Sostenibilidad · Web institucional',
    year: '2026',
    url: 'https://pacomarca.com/',
    services: ['UX/UI Design', 'Web Development & Ecommerce', 'SEO On-Page', 'Tracking & Attribution'],
    palette: { bg: '#1c211b', fg: '#ffffff', accent: '#b9c48a' },
    art: 'hero',
  },
  {
    // PROYECTO REAL. Sólo diseño UX/UI. La portada es el home (imagen fija: su hero no tiene animación); el resto, páginas interiores.
    slug: 'kuna',
    cover: '/projects/kuna/cover.jpg',
    // capturas: home · Vikuna · Fall Winter 26 · colección · ficha de producto · home (Sassa de Osma). Las dos últimas las envió el cliente.
    images: [1, 2, 3, 4, 5, 6].map((n) => `/projects/kuna/${n}.jpg?v=2`),
    // celular (páginas diseñadas por GrowLab, no el home): Vikuna · Fall Winter 26 · colección (texto) · colección · ficha de producto · bolsa de compras
    mobile: [1, 2, 3, 4, 5, 6].map((n) => `/projects/kuna/m${n}.jpg?v=2`),
    name: 'Kuna',
    en: { desc: 'UX/UI design for the online store of KUNA, a Peruvian brand of alpaca and vicuña garments: collection and campaign pages, catalog and product page. The homepage adaptations were made by another agency.', category: 'Luxury fashion · Ecommerce', seo: { title: 'Kuna: luxury ecommerce UX/UI design | GrowLab Portfolio', description: 'UX/UI design for KUNA’s online store, a Peruvian brand of alpaca and vicuña garments: collection, campaign, catalog and product pages.' } },   // versión en inglés
    // título y descripción para Google (máx. ~60 y ~160 caracteres)
    seo: { title: 'Kuna: diseño UX/UI de ecommerce de lujo | Portafolio GrowLab', description: 'Diseño UX/UI de la tienda online de KUNA, marca peruana de prendas de alpaca y vicuña: páginas de colección, campaña, catálogo y ficha de producto.' },
    desc: 'Diseño UX/UI de la tienda online de KUNA, marca peruana de prendas de alpaca y vicuña: páginas de colección y de campaña, catálogo y ficha de producto. Las adaptaciones del home fueron realizadas por otra agencia.',
    category: 'Moda de lujo · Ecommerce',
    year: '2025',
    url: 'https://pe.kunastores.com/',
    services: ['UX/UI Design'],
    palette: { bg: '#1a1a1a', fg: '#ffffff', accent: '#8a4b2a' },
    art: 'editorial',
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);

/** Proyectos en el idioma de la página: en inglés se usan los textos del campo `en`. */
export const projectsFor = (lang) => (lang === 'en' ? projects.map((p) => ({ ...p, ...(p.en || {}) })) : projects);
