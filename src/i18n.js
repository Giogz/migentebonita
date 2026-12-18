import { useShop } from './store/useShop'

const dict = {
  es: {
    shop: 'Tienda', offers: 'Ofertas', visit: 'Visítanos', faq: 'Preguntas', wholesale: 'Pedidos por caja', openAll: 'Abierto para todos',
    search: 'Buscar productos, marcas…', cart: 'Pedido', addCase: 'Agregar caja', added: 'Agregado',
    perCase: 'por caja', perUnit: 'c/u', caseOf: 'Caja de', inStock: 'cajas disponibles', outStock: 'Agotado', lowStock: 'Últimas cajas',
    shopNow: 'Pedir por caja en línea', directions: 'Cómo llegar', seeAll: 'Ver todo', categories: 'Categorías',
    weekly: 'Ofertas de la semana', featured: 'Lo más pedido', endsIn: 'Termina en', days: 'd', save: 'Ahorra',
    howTitle: '¿Compras en cantidad? Pide por caja en línea', step1: 'Elige tus cajas', step1d: 'Explora el catálogo con precio por caja y lo que sale cada unidad.',
    step2: 'Envía tu pedido', step2d: 'Sin pago en línea: confirmamos disponibilidad y total por WhatsApp o llamada.',
    step3: 'Recoge o recibe', step3d: 'Tu pedido listo en la tienda o entregado en tu casa o negocio.',
    forWho: 'Para tu casa, tu negocio y tu fiesta', families: 'Familias y hogares', bodegas: 'Tiendas y bodegas', restaurants: 'Restaurantes y taquerías', events: 'Fiestas y eventos', churches: 'Iglesias y organizaciones',
    galleryTitle: 'Un mercado que tienes que ver', galleryText: 'Pasillos llenos de color, productos de todo el mundo y el trato de siempre.',
    hours: 'Horario', phone: 'Teléfono', address: 'Dirección', faqTitle: 'Preguntas frecuentes',
    subtotal: 'Subtotal', volume: 'Descuento por volumen', checkout: 'Enviar pedido', minOrder: 'Pedido mínimo', missing: 'Te faltan',
    emptyCart: 'Tu pedido está vacío', continue: 'Seguir comprando', cases: 'cajas', case: 'caja',
    all: 'Todo', sort: 'Ordenar', sortPop: 'Destacados', sortLow: 'Precio: menor', sortHigh: 'Precio: mayor', sortName: 'Nombre', onlyOffers: 'Solo ofertas', results: 'productos',
    volumeTitle: 'Precio por volumen', from: 'Desde', origin: 'Origen', sku: 'SKU', brand: 'Marca', related: 'También te puede interesar',
    orderTitle: 'Finaliza tu pedido por caja', business: 'Negocio (opcional)', contact: 'Persona de contacto', email: 'Correo', bizType: 'Tipo de cliente',
    pickup: 'Recoger en tienda', delivery: 'Entrega local', deliveryAddr: 'Dirección de entrega', notes: 'Notas (horario, sustituciones…)',
    placeOrder: 'Enviar pedido', orderOk: '¡Pedido recibido!', orderOkText: 'Te contactaremos pronto para confirmar disponibilidad, total y hora.', orderNo: 'Número de pedido',
    sendWa: 'Enviar también por WhatsApp', noPay: 'No se cobra en línea. Pagas al recoger o al recibir.', deliveryFee: 'Entrega', free: 'Gratis', total: 'Total estimado',
    onlineWholesale: 'En la tienda compras lo que necesites, por unidad o por libra. En línea, pedidos por caja.', footerAbout: 'Supermercado latino en Newark, Delaware. Productos de todo el mundo: latinoamericanos, de Estados Unidos y más. ¡Estamos súper surtidos!',
    rights: 'Todos los derechos reservados.', admin: 'Administración', notFound: 'Página no encontrada', back: 'Volver al inicio',
    offTag: 'OFF', storeNote: '¿Compras para la casa? En la tienda vendemos por unidad y por libra. En línea solo vendemos cajas completas.', twoWays: 'Dos formas de comprar', inStoreT: 'En la tienda', inStoreD: 'Compra lo que necesites para tu casa: por unidad, por libra o por docena. Frutas frescas, carnicería, mariscos, panadería y todo lo de nuestra tierra.', onlineT: 'En línea, por caja', onlineD: 'Para negocios, fiestas, iglesias y familias grandes: pide cajas completas a mejor precio, con descuento por volumen, y recógelas listas.', orderOnline: 'Ver catálogo por caja', cta2: 'Te esperamos en Newark', cta2d: 'Ven a hacer tu mercado o pide por caja en línea y recógelo listo.', fresh: 'Fresco todos los días', countries: 'países en nuestros pasillos', byCase: 'Precios por caja', pickupReady: 'Listo para recoger',
  },
  en: {
    shop: 'Shop', offers: 'Deals', visit: 'Visit us', faq: 'FAQ', wholesale: 'Case orders', openAll: 'Open to everyone',
    search: 'Search products, brands…', cart: 'Order', addCase: 'Add case', added: 'Added',
    perCase: 'per case', perUnit: 'ea', caseOf: 'Case of', inStock: 'cases available', outStock: 'Sold out', lowStock: 'Last cases',
    shopNow: 'Order cases online', directions: 'Get directions', seeAll: 'See all', categories: 'Categories',
    weekly: 'Deals of the week', featured: 'Best sellers', endsIn: 'Ends in', days: 'd', save: 'Save',
    howTitle: 'Buying in bulk? Order by the case online', step1: 'Pick your cases', step1d: 'Browse the catalog with case price and the price per unit.',
    step2: 'Send your order', step2d: 'No online payment: we confirm stock and total by WhatsApp or phone.',
    step3: 'Pick up or get it delivered', step3d: 'Ready at the store or delivered to your home or business.',
    forWho: 'For your home, your business and your party', families: 'Families & homes', bodegas: 'Stores & bodegas', restaurants: 'Restaurants & taquerías', events: 'Parties & events', churches: 'Churches & nonprofits',
    galleryTitle: 'A market you have to see', galleryText: 'Colorful aisles, products from around the world and the warm service you know.',
    hours: 'Hours', phone: 'Phone', address: 'Address', faqTitle: 'Frequently asked questions',
    subtotal: 'Subtotal', volume: 'Volume discount', checkout: 'Send order', minOrder: 'Minimum order', missing: 'You need',
    emptyCart: 'Your order is empty', continue: 'Keep shopping', cases: 'cases', case: 'case',
    all: 'All', sort: 'Sort', sortPop: 'Featured', sortLow: 'Price: low', sortHigh: 'Price: high', sortName: 'Name', onlyOffers: 'Deals only', results: 'products',
    volumeTitle: 'Volume pricing', from: 'From', origin: 'Origin', sku: 'SKU', brand: 'Brand', related: 'You may also like',
    orderTitle: 'Complete your case order', business: 'Business (optional)', contact: 'Contact person', email: 'Email', bizType: 'Customer type',
    pickup: 'In-store pickup', delivery: 'Local delivery', deliveryAddr: 'Delivery address', notes: 'Notes (time, substitutions…)',
    placeOrder: 'Send order', orderOk: 'Order received!', orderOkText: 'We will contact you shortly to confirm stock, total and time.', orderNo: 'Order number',
    sendWa: 'Also send via WhatsApp', noPay: 'No online charge. Pay at pickup or on delivery.', deliveryFee: 'Delivery', free: 'Free', total: 'Estimated total',
    onlineWholesale: 'In store, buy whatever you need, by the unit or by the pound. Online, order by the case.', footerAbout: 'Latin supermarket in Newark, Delaware. Products from all over the world: Latin American, American and more. We are fully stocked!',
    rights: 'All rights reserved.', admin: 'Admin', notFound: 'Page not found', back: 'Back home',
    offTag: 'OFF', storeNote: 'Shopping for home? In store we sell by the unit and by the pound. Online we sell full cases only.', twoWays: 'Two ways to shop', inStoreT: 'In store', inStoreD: 'Buy what you need for your home: by the unit, by the pound or by the dozen. Fresh produce, butcher, seafood, bakery and all the flavors from home.', onlineT: 'Online, by the case', onlineD: 'For businesses, parties, churches and big families: order full cases at better prices, with volume discounts, and pick them up ready.', orderOnline: 'See case catalog', cta2: 'See you in Newark', cta2d: 'Come do your grocery shopping, or order cases online and pick them up ready.', fresh: 'Fresh every day', countries: 'countries in our aisles', byCase: 'Case pricing', pickupReady: 'Ready for pickup',
  },
}

export function useT() {
  const lang = useShop((s) => s.lang)
  const t = (k) => dict[lang][k] ?? k
  const L = (obj) => (obj ? obj[lang] ?? obj.es : '')
  const LK = (o, base) => o[`${base}${lang === 'en' ? 'En' : 'Es'}`]
  return { t, L, LK, lang }
}

export const money = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n || 0)
