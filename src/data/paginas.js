// Una entrada por página del sitio. Cada una se genera como HTML estático (ver scripts/prerender.mjs)
// para que Google lea el contenido sin ejecutar JavaScript, y sirve como página de destino para Google Ads.

const faqGenerales = [
  {
    p: '¿Cuánto sale instalar paneles solares?',
    r: 'Los sistemas llave en mano van desde USD 1.280 (backup básico) hasta USD 11.870 (trifásico Deye 10 kW), con instalación, capacitación y posventa incluidas. Podés pagar en efectivo o en 6, 12 o 24 cuotas fijas en pesos con tarjeta de crédito. Los precios pueden variar sin previo aviso.',
  },
  {
    p: '¿Cuánto cuesta el presupuesto?',
    r: 'Nada. El presupuesto y el proyecto son gratuitos y sin compromiso.',
  },
  {
    p: '¿Se puede pagar en cuotas?',
    r: 'Sí. Ofrecemos cuotas fijas en pesos con tarjeta de crédito vía Getnet (todos los bancos), en 6, 12 o 24 cuotas.',
  },
  {
    p: '¿Funciona en días nublados?',
    r: 'Sí. Genera menos que en un día soleado, pero sigue produciendo. El cálculo anual ya contempla esa variación.',
  },
]

export const paginas = [
  {
    ruta: '/',
    tipo: 'inicio',
    titulo: 'Paneles solares en Rosario, Funes y Roldán | Ecoenergy',
    descripcion:
      '¿Cuánto sale instalar paneles solares? Sistemas llave en mano desde USD 1.280 en Rosario, Funes y Roldán, en efectivo o en 6, 12 y 24 cuotas fijas en pesos. Calculá tu equipo y tu precio.',
  },
  {
    ruta: '/energia-solar-on-grid/',
    tipo: 'servicio',
    titulo: 'Energía solar on-grid conectada a red en Rosario | Ecoenergy',
    descripcion:
      'Sistemas solares on-grid para casas y comercios en Rosario, Funes y Roldán. Generá tu energía de día y pagá menos luz. Presupuesto sin cargo.',
    etiqueta: 'Sistemas on-grid',
    h1: 'Energía solar on-grid: generá tu propia luz y pagá menos',
    intro:
      'Un sistema on-grid son paneles solares e inversor conectados a la red eléctrica. De día consumís la energía del sol y la red solo completa lo que falta. Es la forma más directa de bajar la factura.',
    bloques: [
      {
        titulo: 'Cómo funciona',
        texto:
          'Los paneles generan electricidad durante el día, el inversor la convierte para tu casa y la usás en el momento. Lo que no alcanza lo sigue aportando la red, sin que notes el cambio.',
      },
      {
        titulo: 'Para quién conviene',
        texto:
          'Casas y comercios con buena conexión a la red y consumo de día: heladeras, aires acondicionados, bombas, oficinas y locales.',
      },
      {
        titulo: '¿Y si se corta la luz?',
        texto:
          'Un sistema on-grid puro se apaga con la red por seguridad. Si querés seguir con luz en los cortes, el camino es un sistema híbrido con baterías, que también podés sumar más adelante.',
        enlace: { texto: 'Ver sistemas híbridos', ruta: '/sistema-solar-hibrido-con-baterias/' },
      },
    ],
    incluye: ['Relevamiento y proyecto sin cargo', 'Paneles monocristalinos e inversor', 'Estructura y protecciones', 'Instalación, capacitación y posventa'],
    faqs: [
      { p: '¿Cuánto puedo ahorrar con un sistema on-grid?', r: 'Depende de tu consumo y del tamaño del sistema. En nuestros presupuestos estimamos hasta un 50% menos de factura. Probá la calculadora para una estimación con tus datos.' },
      ...faqGenerales,
    ],
  },
  {
    ruta: '/sistema-solar-hibrido-con-baterias/',
    tipo: 'servicio',
    titulo: 'Sistema solar híbrido con baterías de litio en Rosario | Ecoenergy',
    descripcion:
      'Sistemas solares híbridos con baterías de litio: ahorrás todos los días y seguís con luz cuando se corta. Monofásicos y trifásicos de 6,5 kW a 10 kW en Rosario, Funes y Roldán.',
    etiqueta: 'Sistemas híbridos',
    h1: 'Sistema solar híbrido con baterías: ahorro todos los días y luz en los cortes',
    intro:
      'Un sistema híbrido combina paneles, un inversor híbrido y baterías. De día te ahorra luz y carga las baterías; de noche o cuando se corta la red, tu casa sigue funcionando.',
    bloques: [
      {
        titulo: 'Respaldo ante cortes',
        texto:
          'Con baterías de litio tenés respaldo de hasta 8 horas según el equipo y el consumo. La heladera, la iluminación, el WiFi y los aires siguen andando.',
      },
      {
        titulo: 'Monofásico o trifásico',
        texto:
          'Instalamos inversores híbridos monofásicos de 6,5 kW y 10 kW, y trifásicos de 8,2 kW y 10 kW, con paneles de 450 W a 620 W y baterías de litio de 5,12 kWh ampliables.',
      },
      {
        titulo: 'Escalable a tu ritmo',
        texto:
          'Podés empezar con el inversor y los paneles, sumar la batería después y ampliar paneles más adelante, sin cambiar el equipo principal.',
      },
    ],
    incluye: ['Inversor híbrido con monitoreo WiFi', 'Paneles solares monocristalinos', 'Batería de litio 51,2 V ampliable', 'Protecciones, conmutación y estructura', 'Instalación llave en mano y posventa'],
    faqs: [
      { p: '¿Cuántas horas me dura la batería en un corte?', r: 'Depende de cuántas baterías tenga el sistema y de qué tengas encendido. Con una batería de litio de 5,12 kWh calculamos hasta 8 horas de respaldo para un consumo hogareño moderado.' },
      { p: '¿Puedo sumar baterías más adelante?', r: 'Sí. Los sistemas que instalamos son escalables: se pueden agregar baterías y paneles después.' },
      ...faqGenerales,
    ],
  },
  {
    ruta: '/sistema-solar-off-grid/',
    tipo: 'servicio',
    titulo: 'Sistema solar off-grid para campo, quinta y motorhome | Ecoenergy',
    descripcion:
      'Equipos solares off-grid autónomos con baterías de gel o litio para campos, quintas, casas de fin de semana y motorhomes. Proyecto a medida en la zona de Rosario.',
    etiqueta: 'Sistemas off-grid',
    h1: 'Sistemas solares off-grid: energía donde no llega la red',
    intro:
      'Un sistema off-grid es totalmente autónomo: paneles, regulador, inversor cargador y baterías. Es la solución para lugares sin red o con una red que no anda bien.',
    bloques: [
      {
        titulo: 'Campos, quintas y casas de fin de semana',
        texto:
          'Dimensionamos el equipo según lo que necesitás alimentar: iluminación, heladera, bomba de agua, herramientas o electrodomésticos.',
      },
      {
        titulo: 'Motorhomes y equipos de 12 V',
        texto:
          'Armamos kits con inversor cargador de 2000 W, paneles de 450 W y baterías de gel o litio de 12 V para heladeras de 220 V y consumos de 12 V.',
      },
      {
        titulo: 'Gel o litio',
        texto:
          'Las baterías de gel tienen menor costo inicial. Las de litio duran más ciclos, pesan menos y aprovechan mejor la energía. Te ayudamos a elegir.',
      },
    ],
    incluye: ['Proyecto según tus consumos', 'Paneles y regulador MPPT', 'Inversor cargador de onda pura', 'Baterías de gel o litio', 'Instalación y capacitación'],
    faqs: [
      { p: '¿Qué puedo alimentar con un sistema off-grid?', r: 'Lo que necesites, siempre que el equipo esté bien dimensionado: iluminación, heladera, bombas, TV, herramientas. Por eso armamos cada proyecto según tus consumos.' },
      ...faqGenerales,
    ],
  },
  ...['Rosario', 'Funes', 'Roldán'].map((ciudad) => {
    const slug = ciudad.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    return {
      ruta: `/paneles-solares-${slug}/`,
      tipo: 'localidad',
      ciudad,
      titulo: `Paneles solares en ${ciudad}: instalación y presupuesto | Ecoenergy`,
      descripcion: `Instalamos paneles solares y sistemas híbridos con baterías en ${ciudad}. Visita, proyecto y presupuesto sin cargo. Cuotas fijas en pesos con tarjeta.`,
      etiqueta: `Energía solar en ${ciudad}`,
      h1: `Paneles solares en ${ciudad}`,
      intro: `Diseñamos e instalamos sistemas de energía solar en ${ciudad} y alrededores: on-grid, híbridos con baterías y off-grid. Vamos a tu casa, relevamos el techo y te pasamos el proyecto sin cargo.`,
      bloques: [
        {
          titulo: `Instaladores de la zona`,
          texto: `Trabajamos en ${ciudad} y en toda la zona de Rosario, Funes y Roldán. Hacemos la instalación, te explicamos cómo funciona y te acompañamos después con la posventa.`,
        },
        {
          titulo: 'Qué podés instalar',
          texto: 'Desde un backup básico para heladera e iluminación hasta sistemas híbridos de 10 kW monofásicos o trifásicos para casas grandes y comercios.',
          enlace: { texto: 'Ver sistemas híbridos', ruta: '/sistema-solar-hibrido-con-baterias/' },
        },
        {
          titulo: 'Cuánto ahorrás',
          texto: 'Con el sol de la región (unas 4,85 horas solares pico por día de promedio) un sistema bien dimensionado puede bajar hasta la mitad de tu factura.',
        },
      ],
      incluye: ['Visita y proyecto sin cargo', 'Equipos de marcas reconocidas', 'Instalación llave en mano', 'Capacitación y posventa'],
      faqs: [
        { p: `¿Hacen instalaciones en ${ciudad}?`, r: `Sí. Trabajamos en ${ciudad}, Funes, Roldán, Rosario y localidades cercanas. Escribinos por WhatsApp y coordinamos la visita.` },
        ...faqGenerales,
      ],
    }
  }),
]

export const paginaPorRuta = (ruta) => paginas.find((p) => p.ruta === ruta) || paginas[0]
