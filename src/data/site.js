// Todos los datos del negocio en un solo lugar: editá acá y se actualiza el sitio entero.
export const site = {
  nombre: 'Ecoenergy',
  slogan: 'Energía solar para tu casa, comercio o campo',
  zona: 'Funes, Roldán, Rosario y alrededores',
  telefono: '341 585-8527',
  whatsapp: '543415858527',
  instagram: 'ecoenergy.arg',
  // Cotizador (repo calculosolar) en su subdominio
  calculadora: 'https://calculadora.ecoenergyarg.com/',
  // Dominio propio. La URL pública la define SITE_URL al compilar (seo.config.js y deploy.yml).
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
    p: '¿Cuánto sale instalar paneles solares?',
    r: 'Los sistemas llave en mano van desde USD 1.280 (backup básico) hasta USD 11.870 (trifásico Deye 10 kW), con instalación, capacitación y posventa incluidas. Podés pagar en efectivo o en 6, 12 o 24 cuotas fijas en pesos con tarjeta de crédito. Los precios pueden variar sin previo aviso.',
  },
  {
    p: '¿Cuánto cuesta el presupuesto?',
    r: 'Nada. El presupuesto y el proyecto son gratuitos y sin compromiso.',
  },
  {
    p: '¿Cuánto puedo ahorrar?',
    r: 'Depende de tu consumo y del tamaño del sistema. Cargá tu factura y tu consumo en la calculadora de arriba y te mostramos cuánto genera cada equipo.',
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

// Los 6 sistemas llave en mano con precio (presupuestos de Ecoenergy, diciembre 2026).
// Para cambiar un precio o una cuota, editá este listado: se actualizan el banner, la calculadora y las tarjetas.
// "cuotas" son los valores de las imágenes; si un sistema no las tiene, se calculan con "recargoCuotas".
export const kits = [
  {
    id: 1,
    nombre: 'Backup básico',
    potencia: 'Backup',
    precio: 1280,
    paneles: null,
    panelW: 450,
    fase: 'mono',
    detalle: 'Respaldo para cortes de luz: cubre heladera e iluminación básica, con generación continua durante el día.',
    incluye: ['Heladera + iluminación', '≈ 4 h de autonomía nocturna'],
    cuotas: null,
  },
  {
    id: 2,
    nombre: 'Hogar chico / consumo moderado',
    potencia: '4,5 kW',
    precio: 3540,
    paneles: 4,
    panelW: 450,
    fase: 'mono',
    detalle: 'Para casa pequeña o mediana: hasta 4.500 W en simultáneo, como 1 aire acondicionado u horno eléctrico + heladera e iluminación.',
    incluye: ['4 paneles de 450 W', '2 baterías de gel', 'Inverter + módulo WiFi', 'Backup en cortes nocturnos'],
    cuotas: { 6: 691, 12: 394, 24: 251 },
    upgradeLitio: 400,
  },
  {
    id: 3,
    nombre: 'Hogar familiar completo',
    potencia: '6,2 kW',
    precio: 5980,
    paneles: 8,
    panelW: 450,
    fase: 'mono',
    detalle: 'Consumo integral de una casa o negocio, con 2 o 3 aires acondicionados en simultáneo sin depender de la red.',
    incluye: ['8 paneles de 450 W', 'Batería de litio 5,1 kWh', 'Módulo WiFi'],
    cuotas: { 6: 1168, 12: 666, 24: 424 },
  },
  {
    id: 4,
    nombre: 'Negocio o familia grande',
    potencia: '10 kW',
    precio: 6440,
    paneles: 8,
    panelW: 450,
    fase: 'mono',
    detalle: 'Consumo integral con 2 o 3 aires acondicionados, heladeras y freezers funcionando a la vez, sin depender de la red.',
    incluye: ['8 paneles de 450 W', 'Batería de litio 5,1 kWh', 'Inverter 10 kW + WiFi'],
    cuotas: { 6: 1257, 12: 718, 24: 456 },
  },
  {
    id: 5,
    nombre: 'Trifásico marca Ecológica',
    potencia: '8,2 kW trifásico',
    precio: 9800,
    paneles: 10,
    panelW: 600,
    fase: 'tri',
    nuevo: true,
    detalle: 'Sistema híbrido trifásico de 8,2 kW con 6.000 Wp de paneles y respaldo en litio para cortes y uso nocturno.',
    incluye: ['10 paneles de 600 W', 'Batería de litio 5,12 kWh', 'Inversor Ecológica 8,2 kW', 'Estructura y protecciones'],
    cuotas: { 6: 1913, 12: 1092, 24: 695 },
  },
  {
    id: 6,
    nombre: 'Trifásico marca Deye',
    potencia: '10 kW trifásico',
    precio: 11870,
    paneles: 12,
    panelW: 620,
    fase: 'tri',
    nuevo: true,
    detalle: 'Sistema llave en mano de 7.440 Wp con paneles bifaciales N-TopCon y respaldo en litio.',
    incluye: ['12 paneles bifaciales 620 W', 'Batería de litio Deye 5,12 kWh', 'Inversor Deye 10 kW', 'Estructura y protecciones'],
    cuotas: { 6: 2318, 12: 1323, 24: 841 },
  },
]

// Valor de cada cuota sobre el precio en efectivo, sacado de las cuotas de las imágenes
// (6 cuotas: 19,52% · 12 cuotas: 11,14% · 24 cuotas: 7,09%). Se usa solo donde no hay cuota cargada.
export const recargoCuotas = { 6: 0.1952, 12: 0.1114, 24: 0.0709 }

// Precio de cada panel que se suma a un sistema (USD, instalado) y cuántos se pueden sumar.
// Mientras esté en null, la calculadora deja sumar paneles pero el adicional se cotiza por WhatsApp.
export const panelExtra = { precioUSD: null, maximo: 4 }

// Supuestos de la calculadora: horas de sol pico promedio en la zona y rendimiento del sistema.
// Con 4,5 h y 80%, 1 kWp genera unos 216 kWh por bimestre.
export const solar = { horasSol: 4.5, rendimiento: 0.8, coberturaObjetivo: 0.5 }

export const avisoPrecios =
  'Los precios pueden variar sin previo aviso. Incluyen equipos, materiales, instalación, capacitación de uso y servicio posventa. ' +
  'Cuotas fijas en pesos con tarjeta de crédito vía Getnet (todos los bancos): el monto en USD es de referencia y la cuota en pesos se fija con el tipo de cambio del día de la compra.'

export const financiacion = 'Pagalo en efectivo o en 6, 12 y 24 cuotas fijas en pesos con tarjeta de crédito (todos los bancos).'

export const marcas = ['Deye', 'Trina Solar', 'Blunery', 'Taiyo', 'E-Cológica']

export const localidades = ['Rosario', 'Funes', 'Roldán']
