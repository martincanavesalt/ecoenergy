// Todos los datos del negocio en un solo lugar: editá acá y se actualiza el sitio entero.
export const site = {
  nombre: 'Ecoenergy',
  slogan: 'Energía solar para tu casa, comercio o campo',
  zona: 'Funes, Roldán, Rosario y alrededores',
  telefono: '341 585-8527',
  whatsapp: '543415858527',
  instagram: 'ecoenergy.arg',
  // Cuando el cotizador tenga su subdominio, cambiar por https://calculadora.ecoenergyarg.com/
  calculadora: 'https://martincanavesalt.github.io/calculosolar/',
  // Dominio elegido: ecoenergyarg.com. La URL pública real la define SITE_URL al compilar
  // (ver seo.config.js y .github/workflows/deploy.yml).
  dominio: 'ecoenergyarg.com',
  ciudad: 'Funes',
  provincia: 'Santa Fe',
  // Lema del testimonio de diciembre 2026
  lema: 'Estamos en redes y somos de confianza',
}

// IDs de los reels de Instagram (la parte después de /reel/ en el link)
export const reels = ['Dem1I4gq_1E', 'Dc7B_d9Rz7G', 'Db80ULTqAAD']

export const waLink = (mensaje = 'Hola Ecoenergy! Quiero pedir un presupuesto.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensaje)}`

// ID del reel de Instagram con el video testimonio (la parte después de /reel/).
// Dejalo vacío hasta subirlo: la sección muestra el texto y el link a Instagram.
export const reelTestimonio = ''

export const beneficios = [
  { icono: '💡', titulo: 'Bajá tu factura', texto: 'Generás tu propia energía durante el día y consumís menos de la red.' },
  { icono: '🔋', titulo: 'Respaldo ante cortes', texto: 'Con baterías, tu casa sigue funcionando cuando se corta la luz.' },
  { icono: '🌱', titulo: 'Energía limpia', texto: 'Cada kWh que generás es uno menos producido con combustibles fósiles.' },
  { icono: '🏡', titulo: 'Valorizás tu propiedad', texto: 'Una instalación solar es una mejora permanente para tu inmueble.' },
]

export const servicios = [
  {
    titulo: 'On-grid (conectado a red)',
    texto: 'Paneles e inversor conectados a la red eléctrica. La opción más directa para ahorrar en la factura.',
    ideal: 'Casas y comercios con buena conexión',
    ruta: '/energia-solar-on-grid/',
  },
  {
    titulo: 'Off-grid (aislado)',
    texto: 'Sistema autónomo con baterías para lugares sin red o donde la red no llega bien.',
    ideal: 'Campos, quintas, motorhomes y casas de fin de semana',
    ruta: '/sistema-solar-off-grid/',
  },
  {
    titulo: 'Híbrido con baterías',
    texto: 'Lo mejor de los dos: ahorro todos los días y respaldo cuando hay cortes.',
    ideal: 'Quien no quiere quedarse sin luz',
    ruta: '/sistema-solar-hibrido-con-baterias/',
  },
  {
    titulo: 'Termotanques solares',
    texto: 'Agua caliente calentada por el sol para reducir el consumo de gas o electricidad.',
    ideal: 'Familias y complejos',
  },
]

export const pasos = [
  { titulo: 'Contacto', texto: 'Nos escribís por WhatsApp y nos contás tu consumo y tu idea.' },
  { titulo: 'Visita y proyecto', texto: 'Relevamos el lugar y diseñamos el sistema a medida. Sin cargo.' },
  { titulo: 'Presupuesto', texto: 'Te pasamos el presupuesto detallado y la proyección de ahorro.' },
  { titulo: 'Instalación', texto: 'Instalamos, probamos y te explicamos cómo funciona todo.' },
]

export const preguntas = [
  {
    p: '¿Cuánto cuesta el presupuesto?',
    r: 'Nada. El presupuesto y el proyecto son gratuitos y sin compromiso.',
  },
  {
    p: '¿Cuánto puedo ahorrar?',
    r: 'Depende de tu consumo y del tamaño del sistema. Podés hacer una estimación rápida con nuestra calculadora solar online.',
  },
  {
    p: '¿Funciona en días nublados?',
    r: 'Sí, genera menos que en un día soleado, pero sigue produciendo. El cálculo anual ya contempla esa variación.',
  },
  {
    p: '¿Qué mantenimiento necesita?',
    r: 'Muy poco: limpiar los paneles cada tanto y una revisión periódica del sistema.',
  },
  {
    p: '¿En qué zonas trabajan?',
    r: 'Funes, Roldán, Rosario y localidades cercanas. Consultanos por otras zonas.',
  },
]

// Datos que se repiten en los presupuestos de Ecoenergy (dic 2026)
export const destacados = [
  { valor: 'Hasta 50%', texto: 'menos en tu factura de luz' },
  { valor: 'Hasta 8 h', texto: 'de respaldo ante cortes' },
  { valor: '30 años', texto: 'de vida útil de los paneles' },
  { valor: '6 a 8 años', texto: 'de amortización estimada' },
]

// Sistemas típicos que cotizamos. Sin precios: se consultan por WhatsApp.
export const paquetes = [
  {
    nombre: 'Backup básico',
    potencia: 'Respaldo',
    detalle: 'Cubre heladera e iluminación en los cortes, con generación solar durante el día.',
    para: 'Para no quedarte sin lo esencial',
  },
  {
    nombre: 'Hogar chico',
    potencia: '4,5 kW',
    detalle: '4 paneles de 450 W, baterías e inverter con WiFi. Hasta 4.500 W en simultáneo: un aire u horno eléctrico, heladera e iluminación.',
    para: 'Casa pequeña o mediana',
  },
  {
    nombre: 'Hogar familiar',
    potencia: '6,2 kW a 6,5 kW',
    detalle: 'Inversor híbrido, 6 a 8 paneles y batería de litio. Consumo integral con 2 o 3 aires en simultáneo.',
    para: 'Casa de familia o negocio',
  },
  {
    nombre: 'Negocio o familia grande',
    potencia: '10 kW',
    detalle: 'Inverter de 10 kW con batería de litio. Aires, heladeras y freezers funcionando a la vez.',
    para: 'Comercios y casas grandes',
  },
  {
    nombre: 'Trifásico',
    potencia: '8,2 kW a 10 kW',
    detalle: 'Sistemas híbridos trifásicos con paneles de 600 W o bifaciales N-TopCon y respaldo en litio.',
    para: 'Instalaciones trifásicas',
  },
  {
    nombre: 'Por etapas',
    potencia: 'Escalable',
    detalle: 'Empezás con el inversor y los paneles, y sumás baterías y más paneles a tu ritmo.',
    para: 'Arrancar hoy y ampliar después',
  },
]

export const financiacion = 'Cuotas fijas en pesos con tarjeta de crédito: 6, 12 y 24 cuotas.'

export const marcas = ['Deye', 'Trina Solar', 'Blunery', 'Taiyo', 'E-Cológica']

export const localidades = ['Rosario', 'Funes', 'Roldán']
