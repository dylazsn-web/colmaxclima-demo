/* ==========================================================================
   CONFIG de Colmaxclima (demo adaptada de la plantilla base, 11-dic-2026).
   Datos reales: nombre, zona, WhatsApp, Google, horario (Maps y Facebook).
   PRECIOS = DE REFERENCIA (típicos del mercado chileno, NO publicados por Colmaxclima):
   confirmar con el dueño antes de mostrar.
   Los textos fijos de la plantilla ya se cambiaron a climatización en index.html y app.js (12-dic).
   ========================================================================== */
window.TALLER = {
  modoEjemplo: false,

  nombre: 'Colmaxclima',
  bajada: 'Climatización',
  ciudad: 'Concepción, Biobío',
  direccion: 'Belloto 4, San Pedro de la Paz', // Google Maps y Facebook
  whatsapp: '56986267198',                     // Maps (wa.me) y Facebook
  instagram: '',                               // no tiene Instagram
  facebook: 'https://www.facebook.com/people/Maxiclima/61587221202049/', // su página (la URL dice «Maxiclima»)
  google: 'https://www.google.com/maps/place/Colmaxclima+-+instalacion,+reparacion+y+mantencion+de+climatizaci%C3%B3n+en+Concepci%C3%B3n/@-36.8780599,-73.1330908,17z',

  titulo: 'Tu hogar\ncómodo todo\nel año',
  subtitulo: 'Instalación y mantención de aire acondicionado, recarga de refrigerante y calderas, a domicilio en el Biobío. Eliges el servicio, ves el precio de referencia y pides hora por WhatsApp.',

  // Azul del uniforme del logo (estimado a ojo, sin muestreo de píxeles).
  colores: { acento: '#1f5fa8' },

  // PRECIOS DE REFERENCIA (CLP, mercado chileno). Colmaxclima no los publica. Por confirmar.
  // Servicios reales según su Facebook: instalación de split, recarga de refrigerante y mantención de aire acondicionado,
  // reparación y mantención de calderas, instalación de termo eléctrico y de caldera, piso radiante.
  // Piso radiante queda fuera del cotizador: se cotiza por proyecto.
  servicios: [
    { id: 'instalacion', nombre: 'Instalación de aire acondicionado split', corto: 'Instalación',  incluye: 'Equipo split en muro, con montaje y puesta en marcha',  para: 'Para dormitorios, living y oficinas.',    precio: 120000, usaTamano: true,  usaPintura: false, destacado: true, unidad: 'por equipo' },
    { id: 'mantencion',  nombre: 'Mantención de aire acondicionado',        corto: 'Mantención',   incluye: 'Limpieza de filtros y unidades, revisión general',       para: 'Para que rinda y no gaste de más.',       precio: 35000,  usaTamano: false, usaPintura: false, destacado: true, unidad: 'por equipo' },
    { id: 'gas',         nombre: 'Recarga de refrigerante',                 corto: 'Refrigerante', incluye: 'Revisión de fugas y recarga de refrigerante',            para: 'Para equipos que ya no enfrían bien.',    precio: 45000,  usaTamano: true,  usaPintura: false, destacado: true, unidad: 'por equipo' },
    { id: 'reparacion',  nombre: 'Reparación y diagnóstico',                corto: 'Reparación',   incluye: 'Visita técnica y diagnóstico de la falla',               para: 'Para equipos que no encienden o gotean.', precio: 30000,  usaTamano: false, usaPintura: false, destacado: false },
    { id: 'caldera',     nombre: 'Mantención de caldera',                   corto: 'Caldera',      incluye: 'Revisión y mantención de caldera de agua y calefacción', para: 'Para llegar tranquilo al invierno.',      precio: 50000,  usaTamano: false, usaPintura: false, destacado: true, unidad: 'por equipo' },
    { id: 'termo',       nombre: 'Instalación de termo eléctrico',          corto: 'Termo',        incluye: 'Montaje, conexiones y prueba de agua caliente',          para: 'Para tener agua caliente en casa.',       precio: 70000,  usaTamano: false, usaPintura: false, destacado: false },
  ],

  // Aquí el «tamaño» es la capacidad del equipo según el recinto. Multiplica instalación y carga de gas. REFERENCIA.
  tamanos: [
    { id: 'b9',  nombre: '9.000 BTU · hasta 20 m²', mult: 1 },
    { id: 'b12', nombre: '12.000 BTU · 20 a 30 m²', mult: 1.15 },
    { id: 'b18', nombre: '18.000 BTU · 30 a 45 m²', mult: 1.5 },
    { id: 'b24', nombre: '24.000 BTU · 45 a 60 m²', mult: 1.8 },
  ],

  // No se usa (usaPintura: false en todos los servicios).
  pinturas: [],

  // Maps y Facebook: abierto las 24 horas, todos los días.
  horario: {
    zona: 'America/Santiago',
    dias: {
      lun: [['00:00', '23:59']],
      mar: [['00:00', '23:59']],
      mie: [['00:00', '23:59']],
      jue: [['00:00', '23:59']],
      vie: [['00:00', '23:59']],
      sab: [['00:00', '23:59']],
      dom: [['00:00', '23:59']],
    },
    feriados: [],
  },

  // Bloques de visita: supuesto de la demo, a confirmar con el dueño.
  agenda: {
    diasAMostrar: 6,
    bloques: [
      { id: 'manana', nombre: 'Mañana', rango: '9:00 a 13:00' },
      { id: 'tarde',  nombre: 'Tarde',  rango: '14:30 a 18:30' },
    ],
  },
  redondeo: 1000,

  // Fotos reales del Facebook de Colmaxclima (2026).
  fotos: [
    { src: 'fotos/split-recarga-gas.jpg',  texto: 'Recarga de gas en equipo split' },
    { src: 'fotos/piso-radiante.jpg',      texto: 'Piso radiante en una casa nueva' },
    { src: 'fotos/caldera-baxi.jpg',       texto: 'Caldera de condensación instalada' },
    { src: 'fotos/split-oficina.jpg',      texto: 'Split en muro de una oficina' },
    { src: 'fotos/termo-electrico.jpg',    texto: 'Termo eléctrico instalado' },
    { src: 'fotos/caldera-reparacion.jpg', texto: 'Reparación de caldera' },
  ],

  // Reseñas: Google Maps muestra 5,0 con 10 reseñas, pero no mostró el texto de ninguna.
  // [completar] 3 reseñas reales, tal cual, con nombre y fecha. Nunca inventarlas.
  resenas: {
    nota: '5,0',
    total: '10',
    lista: [
      { autor: '', texto: '', cuando: '', estrellas: '' },
      { autor: '', texto: '', cuando: '', estrellas: '' },
      { autor: '', texto: '', cuando: '', estrellas: '' },
    ],
  },
};
