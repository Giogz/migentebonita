// Datos de prueba (seed). Reemplazar por el catálogo real cuando esté listo.
// Puro JS sin imports: lo usan la app y el script de SEO (scripts/gen-seo.mjs).

export const SITE = {
  // Se define al compilar (VITE_SITE_URL). En GitHub Pages lo pone el workflow automáticamente.
  url: ((typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_SITE_URL) ||
    (typeof process !== 'undefined' && process.env.VITE_SITE_URL) ||
    'https://migentebonitamarket.com').replace(/\/$/, ''),
  name: 'Mi Gente Bonita Produce Market',
  short: 'Mi Gente Bonita',
}

export const categories = [
  { id: 'frutas-verduras', emoji: '🥭', img: 'produce', color: '#16a34a', es: 'Frutas y Verduras', en: 'Fruits & Vegetables', descEs: 'Mango, aguacate, chiles, tomatillo, plátano macho, yuca y todo lo fresco, por caja.', descEn: 'Mango, avocado, chiles, tomatillo, plantains, yuca and all fresh produce, by the case.' },
  { id: 'carnes', emoji: '🥩', img: 'meat', color: '#dc2626', es: 'Carnes', en: 'Meats', descEs: 'Res, cerdo y pollo con cortes latinos: arrachera, chorizo, costilla y más.', descEn: 'Beef, pork and chicken in Latin cuts: skirt steak, chorizo, ribs and more.' },
  { id: 'pescados-mariscos', emoji: '🦐', img: 'seafood', color: '#0284c7', es: 'Pescados y Mariscos', en: 'Fish & Seafood', descEs: 'Camarón, tilapia, salmón, pulpo y mariscos congelados.', descEn: 'Shrimp, tilapia, salmon, octopus and frozen seafood.' },
  { id: 'abarrotes', emoji: '🫘', img: 'grocery', color: '#ca8a04', es: 'Abarrotes', en: 'Pantry & Groceries', descEs: 'Frijoles, arroz, masa, aceites, salsas, especias y chiles secos de toda Latinoamérica.', descEn: 'Beans, rice, masa, oils, sauces, spices and dried chiles from all of Latin America.' },
  { id: 'bebidas', emoji: '🥤', img: 'drinks', color: '#7c3aed', es: 'Bebidas y Sodas', en: 'Drinks & Sodas', descEs: 'Coca-Cola, Pepsi, Jarritos, Inca Kola, jugos y aguas. De todo.', descEn: 'Coca-Cola, Pepsi, Jarritos, Inca Kola, juices and water. Everything.' },
  { id: 'dulces', emoji: '🍬', img: 'aisle', color: '#db2777', es: 'Dulces Latinos y Mexicanos', en: 'Latin & Mexican Candy', descEs: 'Dulces enchilados, mazapanes, paletas y galletas para tienda o fiesta.', descEn: 'Spicy candy, mazapán, lollipops and cookies for your store or party.' },
  { id: 'fiestas', emoji: '🪅', img: 'pinatas', color: '#ea580c', es: 'Fiestas y Piñatas', en: 'Parties & Piñatas', descEs: 'Piñatas, dulces para piñata, desechables y todo para tu fiesta.', descEn: 'Piñatas, piñata candy, disposables and everything for your party.' },
  { id: 'panaderia', emoji: '🥖', img: 'bakery', color: '#b45309', es: 'Panadería', en: 'Bakery', descEs: 'Pan dulce, conchas, bolillos y tortillas.', descEn: 'Pan dulce, conchas, bolillos and tortillas.' },
  { id: 'limpieza', emoji: '🧼', img: 'cleaning', color: '#0891b2', es: 'Limpieza y Hogar', en: 'Cleaning & Home', descEs: 'Foca, Zote, Fabuloso, Suavitel y ollas de aluminio.', descEn: 'Foca, Zote, Fabuloso, Suavitel and aluminum pots.' },
  { id: 'farmacia', emoji: '💊', img: 'checkout', color: '#059669', es: 'Farmacia', en: 'Pharmacy (OTC)', descEs: 'Medicinas de venta libre que tu familia ya conoce.', descEn: 'Over-the-counter remedies your family already knows.' },
  { id: 'artesanias', emoji: '🧺', img: 'welcome', color: '#9333ea', es: 'Artesanías', en: 'Crafts & Handmade', descEs: 'Sombreros, hamacas, bolsas tejidas y artesanía latinoamericana.', descEn: 'Sombreros, hammocks, woven bags and Latin American crafts.' },
]

let n = 0
const p = (cat, emoji, es, en, brand, unitEs, unitEn, caseQty, casePrice, stock, extra = {}) => {
  n += 1
  const slug = en.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  return {
    id: `p${n}`,
    sku: `MGB-${String(1000 + n)}`,
    slug,
    category: cat,
    emoji,
    name: { es, en },
    brand,
    unit: { es: unitEs, en: unitEn },
    caseQty,
    casePrice,
    stock, // en cajas
    minCases: 1,
    origin: extra.origin || '',
    featured: !!extra.featured,
    active: true,
    image: '',
    tiers: extra.tiers || [{ min: 5, off: 3 }, { min: 10, off: 6 }], // % de descuento por volumen
    desc: {
      es: extra.descEs || `${es} de ${brand || 'calidad'}, caja de ${caseQty} ${unitEs}. Ideal para tiendas, restaurantes y eventos.`,
      en: extra.descEn || `${en} by ${brand || 'quality brands'}, case of ${caseQty} × ${unitEn}. Ideal for stores, restaurants and events.`,
    },
  }
}

export const products = [
  // Frutas y verduras
  p('frutas-verduras', '🥭', 'Mango Ataulfo', 'Ataulfo Mango', 'Fresco', 'piezas', 'pieces', 16, 18.99, 60, { origin: 'MX', featured: true }),
  p('frutas-verduras', '🥑', 'Aguacate Hass', 'Hass Avocado', 'Fresco', 'piezas (48 ct)', 'pieces (48 ct)', 48, 42.0, 40, { origin: 'MX', featured: true }),
  p('frutas-verduras', '🍅', 'Tomate Roma', 'Roma Tomato', 'Fresco', 'lb', 'lb', 25, 27.5, 55, { origin: 'MX' }),
  p('frutas-verduras', '🫑', 'Tomatillo Verde', 'Green Tomatillo', 'Fresco', 'lb', 'lb', 25, 31.0, 30, { origin: 'MX' }),
  p('frutas-verduras', '🌶️', 'Chile Serrano', 'Serrano Pepper', 'Fresco', 'lb', 'lb', 10, 14.9, 35, { origin: 'MX' }),
  p('frutas-verduras', '🍌', 'Plátano Macho', 'Green Plantain', 'Fresco', 'lb', 'lb', 50, 29.0, 25, { origin: 'GT' }),
  p('frutas-verduras', '🍋‍🟩', 'Limón Persa', 'Persian Lime', 'Fresco', 'lb', 'lb', 40, 34.0, 45, { origin: 'MX', featured: true }),
  p('frutas-verduras', '🥔', 'Yuca', 'Cassava (Yuca)', 'Fresco', 'lb', 'lb', 40, 36.0, 18, { origin: 'CR' }),
  // Carnes
  p('carnes', '🥩', 'Arrachera Marinada', 'Marinated Skirt Steak', 'Carnicería MGB', 'lb', 'lb', 10, 79.9, 20, { featured: true }),
  p('carnes', '🌭', 'Chorizo Mexicano', 'Mexican Chorizo', 'Carnicería MGB', 'lb', 'lb', 10, 39.5, 24),
  p('carnes', '🍗', 'Pollo Entero', 'Whole Chicken', 'Carnicería MGB', 'piezas', 'pieces', 12, 64.0, 15),
  p('carnes', '🥓', 'Costilla de Cerdo', 'Pork Spare Ribs', 'Carnicería MGB', 'lb', 'lb', 20, 58.0, 12),
  // Pescados y mariscos
  p('pescados-mariscos', '🦐', 'Camarón Congelado 21/25', 'Frozen Shrimp 21/25', 'Mar Azul', 'bolsas 2 lb', '2 lb bags', 10, 119.0, 22, { featured: true }),
  p('pescados-mariscos', '🐟', 'Filete de Tilapia', 'Tilapia Fillet', 'Mar Azul', 'lb', 'lb', 10, 42.0, 30),
  p('pescados-mariscos', '🐙', 'Pulpo Congelado', 'Frozen Octopus', 'Mar Azul', 'lb', 'lb', 10, 89.0, 8),
  p('pescados-mariscos', '🦑', 'Mezcla de Mariscos', 'Seafood Mix', 'Mar Azul', 'bolsas 1 lb', '1 lb bags', 12, 54.0, 16),
  // Abarrotes
  p('abarrotes', '🫘', 'Frijol Negro Goya', 'Goya Black Beans', 'Goya', 'latas 15.5 oz', '15.5 oz cans', 24, 26.4, 80, { featured: true }),
  p('abarrotes', '🌽', 'Harina de Maíz Maseca', 'Maseca Corn Flour', 'Maseca', 'bolsas 4.4 lb', '4.4 lb bags', 10, 34.9, 50, { origin: 'MX' }),
  p('abarrotes', '🍚', 'Arroz Grano Largo', 'Long Grain Rice', 'Goya', 'bolsas 5 lb', '5 lb bags', 8, 39.0, 40),
  p('abarrotes', '🫙', 'Chiles Jalapeños La Costeña', 'La Costeña Jalapeños', 'La Costeña', 'latas 26 oz', '26 oz cans', 12, 33.0, 36, { origin: 'MX' }),
  p('abarrotes', '🌶️', 'Salsa Valentina', 'Valentina Hot Sauce', 'Valentina', 'botellas 12.5 oz', '12.5 oz bottles', 24, 28.8, 42, { origin: 'MX' }),
  p('abarrotes', '🌻', 'Aceite Mazola Maíz', 'Mazola Corn Oil', 'Mazola', 'galones', 'gallons', 6, 59.0, 25, { featured: true }),
  p('abarrotes', '☕', 'Café La Llave', 'Café La Llave Espresso', 'La Llave', 'latas 10 oz', '10 oz cans', 12, 66.0, 20, { origin: 'US' }),
  p('abarrotes', '🍫', 'Chocolate Abuelita', 'Abuelita Hot Chocolate', 'Nestlé', 'cajas 19 oz', '19 oz boxes', 12, 71.0, 18, { origin: 'MX' }),
  p('abarrotes', '🧂', 'Sal Morton', 'Morton Salt', 'Morton', 'paquetes 26 oz', '26 oz packs', 24, 22.0, 30, { origin: 'US' }),
  p('abarrotes', '🍜', 'Sopa Instantánea Maruchan', 'Maruchan Ramen', 'Maruchan', 'paquetes', 'packs', 24, 7.9, 120, { origin: 'US' }),
  // Bebidas
  p('bebidas', '🥤', 'Coca-Cola Mexicana 355 ml', 'Mexican Coca-Cola 355 ml', 'Coca-Cola', 'botellas de vidrio', 'glass bottles', 24, 36.0, 70, { origin: 'MX', featured: true }),
  p('bebidas', '🥤', 'Pepsi 12 oz', 'Pepsi 12 oz Cans', 'Pepsi', 'latas', 'cans', 24, 17.5, 90, { origin: 'US' }),
  p('bebidas', '🍊', 'Jarritos Surtido', 'Jarritos Assorted', 'Jarritos', 'botellas 12.5 oz', '12.5 oz bottles', 24, 27.0, 64, { origin: 'MX' }),
  p('bebidas', '💛', 'Inca Kola', 'Inca Kola', 'Inca Kola', 'botellas 500 ml', '500 ml bottles', 12, 21.0, 30, { origin: 'PE' }),
  p('bebidas', '🍉', 'Jugo de Sandía 100%', '100% Watermelon Juice', 'Vinut', 'latas 16 oz', '16 oz cans', 24, 31.0, 40),
  p('bebidas', '💧', 'Agua Topo Chico', 'Topo Chico Mineral Water', 'Topo Chico', 'botellas 12 oz', '12 oz bottles', 24, 32.0, 50, { origin: 'MX' }),
  // Dulces
  p('dulces', '🍬', 'Pulparindo', 'Pulparindo Tamarind Candy', 'De la Rosa', 'piezas', 'pieces', 120, 21.0, 40, { origin: 'MX', featured: true }),
  p('dulces', '🥜', 'Mazapán De la Rosa', 'De la Rosa Mazapán', 'De la Rosa', 'piezas', 'pieces', 120, 24.0, 38, { origin: 'MX' }),
  p('dulces', '🍭', 'Paletas Vero Mango', 'Vero Mango Lollipops', 'Vero', 'piezas', 'pieces', 120, 19.5, 45, { origin: 'MX' }),
  p('dulces', '🍪', 'Galletas Marías', 'Marías Cookies', 'Gamesa', 'paquetes', 'packs', 20, 25.0, 34, { origin: 'MX' }),
  // Fiestas
  p('fiestas', '🪅', 'Piñata Estrella Clásica', 'Classic Star Piñata', 'Hecho a mano', 'piezas', 'pieces', 6, 84.0, 14, { origin: 'MX', featured: true }),
  p('fiestas', '🎉', 'Mezcla de Dulces para Piñata', 'Piñata Candy Mix', 'Ricolino', 'bolsas 5 lb', '5 lb bags', 6, 72.0, 20, { origin: 'MX' }),
  p('fiestas', '🍽️', 'Platos Desechables 10"', '10" Disposable Plates', 'Party Pro', 'paquetes de 50', '50-ct packs', 10, 38.0, 26),
  // Panadería
  p('panaderia', '🫓', 'Tortilla de Maíz', 'Corn Tortillas', 'El Sombrero', 'paquetes 80 ct', '80-ct packs', 12, 30.0, 48, { featured: true }),
  p('panaderia', '🥐', 'Conchas Bimbo', 'Bimbo Conchas', 'Bimbo', 'paquetes', 'packs', 12, 33.0, 22, { origin: 'MX' }),
  // Limpieza
  p('limpieza', '🧺', 'Detergente Foca 5 kg', 'Foca Laundry Detergent 5 kg', 'Foca', 'bolsas', 'bags', 4, 49.0, 30, { origin: 'MX', featured: true }),
  p('limpieza', '🧼', 'Jabón Zote Rosa', 'Zote Pink Laundry Soap', 'Zote', 'barras 14 oz', '14 oz bars', 25, 32.0, 40, { origin: 'MX' }),
  p('limpieza', '🫧', 'Fabuloso Lavanda', 'Fabuloso Lavender', 'Fabuloso', 'botellas 56 oz', '56 oz bottles', 6, 27.0, 28),
  p('limpieza', '🍲', 'Olla de Aluminio 40 qt', '40 qt Aluminum Pot', 'La Madrileña', 'piezas', 'pieces', 2, 69.0, 10),
  // Farmacia (venta libre)
  p('farmacia', '🫙', 'Vick VapoRub 50 g', 'Vicks VapoRub 50 g', 'Vicks', 'frascos', 'jars', 12, 45.0, 15),
  p('farmacia', '💊', 'Alka-Seltzer Original', 'Alka-Seltzer Original', 'Bayer', 'cajas 12 ct', '12-ct boxes', 12, 48.0, 12),
  // Artesanías
  p('artesanias', '👒', 'Sombrero Artesanal', 'Handmade Sombrero', 'Artesanal', 'piezas', 'pieces', 6, 90.0, 6, { origin: 'MX' }),
  p('artesanias', '🏝️', 'Hamaca Tejida', 'Woven Hammock', 'Artesanal', 'piezas', 'pieces', 4, 112.0, 5, { origin: 'MX' }),
  p('artesanias', '👜', 'Bolsa Tejida', 'Woven Tote Bag', 'Artesanal', 'piezas', 'pieces', 10, 95.0, 9, { origin: 'GT' }),
]

const iso = (d) => new Date(Date.now() + d * 864e5).toISOString().slice(0, 10)

export const offers = [
  { id: 'o1', productId: 'p1', percent: 20, titleEs: 'Temporada de mango', titleEn: 'Mango season', start: iso(-2), end: iso(10), active: true },
  { id: 'o2', productId: 'p27', percent: 15, titleEs: 'Coca-Cola Mexicana', titleEn: 'Mexican Coke deal', start: iso(-1), end: iso(6), active: true },
  { id: 'o3', productId: 'p13', percent: 18, titleEs: 'Camarón para Navidad', titleEn: 'Holiday shrimp', start: iso(-1), end: iso(14), active: true },
  { id: 'o4', productId: 'p37', percent: 12, titleEs: 'Fiesta en grande', titleEn: 'Party big', start: iso(-3), end: iso(8), active: true },
  { id: 'o5', productId: 'p42', percent: 10, titleEs: 'Limpieza por caja', titleEn: 'Cleaning by the case', start: iso(0), end: iso(12), active: true },
  { id: 'o6', productId: 'p33', percent: 15, titleEs: 'Dulce enchilado', titleEn: 'Spicy candy', start: iso(-1), end: iso(9), active: true },
]

// Todo lo que el público ve en textos "de negocio" vive aquí y se edita desde /admin → Ajustes.
export const settings = {
  phone: '(302) 000-0000', // PENDIENTE: confirmar teléfono real
  whatsapp: '13020000000', // PENDIENTE: confirmar número de WhatsApp (solo dígitos, con 1)
  email: 'ventas@migentebonitamarket.com', // PENDIENTE: confirmar correo
  address: '1300 Capitol Trail',
  city: 'Newark',
  state: 'DE',
  zip: '19711',
  mapsUrl: 'https://maps.app.goo.gl/ouzXLxDKLqwqBquz9',
  hours: [
    // PENDIENTE: confirmar horario real
    { dayEs: 'Lunes a Sábado', dayEn: 'Monday – Saturday', time: '8:00 AM – 9:00 PM' },
    { dayEs: 'Domingo', dayEn: 'Sunday', time: '8:00 AM – 8:00 PM' },
  ],
  minOrder: 150,
  deliveryRadius: 25,
  deliveryFee: 25,
  freeDeliveryOver: 500,
  announceEs: '🛒 Abiertos para todos en 1300 Capitol Trail, Newark · 📦 Nuevo: pide por caja en línea y recógelo listo',
  announceEn: '🛒 Open to everyone at 1300 Capitol Trail, Newark · 📦 New: order by the case online and pick it up ready',
  heroTitleEs: 'Toda Latinoamérica,\nen un solo mercado.',
  heroTitleEn: 'All of Latin America,\nin one market.',
  heroSubEs: 'Frutas frescas, carnicería, mariscos, panadería, abarrotes, sodas, dulces y piñatas para tu familia, con productos de todo el mundo. ¿Compras en cantidad? Pide por caja en línea y recógelo listo.',
  heroSubEn: 'Fresh produce, butcher, seafood, bakery, pantry staples, sodas, candy and piñatas for your family, with products from all over the world. Buying in bulk? Order by the case online and pick it up ready.',
}

export const faqs = [
  { qEs: '¿Cualquier persona puede comprar?', qEn: 'Can anyone shop here?', aEs: 'Sí. Somos un supermercado abierto a todo el público: en la tienda compras lo que necesites, por unidad, por libra o por docena. Además, en línea puedes hacer pedidos por caja completa (mayoreo) y recogerlos listos.', aEn: 'Yes. We are a supermarket open to everyone: in store you buy whatever you need, by the unit, by the pound or by the dozen. Online you can also order full cases (bulk) and pick them up ready.' },
  { qEs: '¿Puedo comprar en línea por unidad?', qEn: 'Can I buy single items online?', aEs: 'En línea solo vendemos cajas completas. Para comprar por unidad o por libra, visítanos en la tienda.', aEn: 'Online we only sell full cases. To buy single items or by the pound, visit us in store.' },
  { qEs: '¿Hay una compra mínima?', qEn: 'Is there a minimum purchase?', aEs: 'Solo en los pedidos en línea: el mínimo es de {min} USD y cada producto se vende por caja. En la tienda no hay mínimo.', aEn: 'Only for online orders: the minimum is ${min} and every product is sold by the case. In store there is no minimum.' },
  { qEs: '¿Dónde están ubicados?', qEn: 'Where are you located?', aEs: 'En 1300 Capitol Trail, Newark, DE 19711, con estacionamiento amplio.', aEn: 'At 1300 Capitol Trail, Newark, DE 19711, with plenty of parking.' },
  { qEs: '¿Hacen entregas?', qEn: 'Do you deliver?', aEs: 'Sí, entregamos en un radio de {radius} millas desde Newark. Gratis en pedidos mayores a {free} USD.', aEn: 'Yes, we deliver within {radius} miles of Newark. Free on orders over ${free}.' },
  { qEs: '¿Tienen descuentos por volumen?', qEn: 'Do you offer volume discounts?', aEs: 'Sí. Desde 5 cajas del mismo producto obtienes descuento automático, y más desde 10 cajas.', aEn: 'Yes. From 5 cases of the same product you get an automatic discount, and more from 10 cases.' },
  { qEs: '¿Qué productos tienen?', qEn: 'What products do you carry?', aEs: 'Productos de todo el mundo: latinoamericanos, mexicanos, centroamericanos, peruanos, caribeños, asiáticos y marcas locales de Estados Unidos.', aEn: 'Products from all over the world: Latin American, Mexican, Central American, Peruvian, Caribbean, Asian and local US brands.' },
]
