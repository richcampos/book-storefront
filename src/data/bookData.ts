export type FormatId = 'bundle' | 'hardcover' | 'ebook' | 'audiobook';

export interface BookFormat {
  id: FormatId;
  name: string;
  shortLabel: string;
  tagline: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  delivery: string;
  perks: string[];
  popular?: boolean;
}

export interface ChapterItem {
  number: number;
  title: string;
  pages: string;
  readTime: string;
  summary: string;
  keyTakeaway: string;
  isPreviewable?: boolean;
}

export interface ChapterExcerptPage {
  pageNumber: number;
  heading: string;
  paragraphs: string[];
  callout?: {
    title: string;
    body: string;
  };
}

export interface BookPart {
  partNumber: string;
  title: string;
  subtitle: string;
  chapters: ChapterItem[];
}

export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  company: string;
  category: 'Fundadores y Directivos' | 'Ingenieros y Creadores' | 'Creativos y Escritores';
  rating: number;
  highlight: string;
  quote: string;
  avatarInitials: string;
  verifiedFormat: string;
}

export interface BonusItem {
  id: string;
  title: string;
  formatTag: string;
  value: string;
  description: string;
  bullets: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BOOK_META = {
  title: 'CADENCIA PROFUNDA',
  subtitle: 'El Arte del Enfoque de Alto Impacto en un Mundo Distraído',
  hook: 'un sistema operativo práctico para recuperar tu atención, completar tu trabajo más importante en bloques de 90 minutos y terminar cada día a las 5:00 PM con cero residuo mental.',
  author: {
    name: 'Ismael Campos Rodríguez',
    credentials: 'Ingeniero Químico',
    shortBio:
      'Casi cuarenta años de experiencia en alta gerencia, evaluación de proyectos y prevención de riesgos industriales.',
    fullBio: [
      'Ismael Campos Rodríguez es Ingeniero Químico y directivo jubilado, con casi cuarenta años de experiencia en alta gerencia, evaluación de proyectos y prevención de riesgos industriales. Hoy disfruta su retiro entre el golf recreativo, la escritura y colaboraciones eventuales como conferencista y consultor bajo el sello CaRIsma, compartiendo su visión sobre la toma de decisiones serenas, la longevidad activa y el crecimiento personal.',
    ],
    authorNote:
      '"La estrategia comienza por reconocer el terreno, anticipar el riesgo y ejecutar con claridad, incluso cuando el margen de error es mínimo."',
    stats: [
      { value: '~40', label: 'Años de experiencia' },
      { value: 'Ingeniero', label: 'Químico' },
      { value: 'Golf', label: 'Retiro activo' },
      { value: 'CaRIsma', label: 'Conferencias y consultoría' },
    ],
  },
};

export const FORMAT_OPTIONS: BookFormat[] = [
  {
    id: 'bundle',
    name: 'El Paquete Maestría Completa',
    shortLabel: 'Paquete Maestría',
    tagline: 'Tapa Dura + eBook + Audiolibro Íntegro + Sistema Completo en Notion',
    price: 39,
    originalPrice: 68,
    badge: 'Más Popular • Ahorra 42%',
    delivery: 'Acceso Digital Inmediato + Envío Prioritario Gratis',
    popular: true,
    perks: [
      'Edición Coleccionista en Tapa Dura cosida en hilo (Con ex libris firmado)',
      'Descarga inmediata en formatos EPUB, PDF y Kindle',
      'Audiolibro íntegro de 7.5 horas (Narrado por Ismael Campos Rodríguez)',
      'Bono: Sistema Operativo Cadencia Profunda para Notion y Obsidian (Valorado en $29)',
      'Bono: 4 Paisajes Sonoros Binaurales de 90 Minutos para Enfoque Profundo',
    ],
  },
  {
    id: 'hardcover',
    name: 'Edición Coleccionista en Tapa Dura',
    shortLabel: 'Tapa Dura',
    tagline: 'Papel crema de 120 g/m², encuadernación de apertura plana y estampado en cobre',
    price: 29,
    originalPrice: 34,
    badge: 'Incluye eBook Gratis',
    delivery: 'Envío en 24 horas • Entrega Gratis en EE. UU., LATAM y Europa',
    perks: [
      'Encuadernación cosida Smyth que permanece totalmente abierta sobre tu escritorio',
      '38 diagramas arquitectónicos y hojas de trabajo a todo color',
      'Cinta marcapáginas tejida en tono bermellón',
      'Descarga instantánea en PDF y EPUB mientras llega tu ejemplar físico',
      'Bono: Plantilla Imprimible de Planificación Semanal (PDF)',
    ],
  },
  {
    id: 'ebook',
    name: 'Edición Digital para Lectores',
    shortLabel: 'eBook (EPUB/PDF)',
    tagline: 'Archivos sin DRM optimizados para Kindle, Apple Books, Kobo y iPad',
    price: 19,
    delivery: 'Descarga Inmediata tras Completar tu Pedido',
    perks: [
      'PDF interactivo de alta resolución + EPUB adaptable',
      'Envío directo a Kindle en 1 clic incluido',
      'Ejercicios con hipervínculos e índice de referencia rápida',
      'Bono: Plantilla Imprimible de Planificación Semanal (PDF)',
    ],
  },
  {
    id: 'audiobook',
    name: 'Audiolibro Íntegro + Cuaderno Visual PDF',
    shortLabel: 'Audiolibro',
    tagline: '7 horas y 34 minutos • Grabado en estudio por la autora + guía visual',
    price: 22,
    delivery: 'Escucha en App al Instante + Descarga MP3/M4B',
    perks: [
      'Compatible con Apple Podcasts, Spotify, Pocket Casts o cualquier reproductor',
      'Incluye pistas de resumen en audio por capítulo (25 min en total)',
      'Cuaderno complementario descargable de 44 páginas con todos los diagramas',
    ],
  },
];

export const PRESS_ENDORSEMENTS = [
  {
    publication: 'HARVARD BUSINESS REVIEW',
    quote: 'El raro libro de productividad que trata la atención humana como un ecosistema vivo y no como una máquina que debe ser explotada.',
  },
  {
    publication: 'WIRED',
    quote: 'Agudo, respaldado por datos empíricos y aplicable desde el primer día. Solo el Capítulo 3 ahorrará diez horas semanales a la mayoría de los equipos.',
  },
  {
    publication: 'FAST COMPANY',
    quote: 'Un antídoto imprescindible contra el agotamiento performativo. Vance reemplaza la cultura del ajetreo por claridad arquitectónica.',
  },
  {
    publication: 'FINANCIAL TIMES',
    quote: 'Una clase magistral sobre apalancamiento cognitivo. Todo fundador y director creativo debería tener un ejemplar sobre su mesa.',
  },
];

export const PILLAR_COMPARISON = {
  reactive: {
    title: 'La Trampa del Ajetreo Reactivo',
    subtitle: 'Cómo el 92% de los profesionales estructuran su semana por accidente',
    items: [
      'Empezar la mañana dentro de Slack y el correo, dejando que las urgencias ajenas secuestren tus horas de mayor lucidez.',
      'Cambiar de contexto cada 6 minutos, dejando hasta el 40% de tu memoria de trabajo atrapada en pestañas anteriores ("Residuo de Atención").',
      'Medir el día por horas conectado y mensajes respondidos en lugar de hitos reales e irreversibles entregados.',
      'Cerrar sesión a las 7:30 PM exhausto, pero con la incómoda sensación de que nada verdaderamente importante avanzó.',
    ],
  },
  cadence: {
    title: 'El Sistema de Cadencia Profunda',
    subtitle: 'El ritmo operativo de cuatro piezas que construirás dentro de este libro',
    items: [
      'Proteger un único "Bloque Piedra Angular" de 90 minutos cada mañana antes de abrir cualquier canal de comunicación digital.',
      'Agrupar la coordinación superficial en "Ventanas de Sincronización" breves y predecibles para mantener sagrado el trabajo profundo.',
      'Diseñar rituales de cierre sin fricción que liberan la memoria RAM mental y devuelven la creatividad a tus tardes.',
      'Operar en ciclos estacionales de 6 semanas seguidos de pausas deliberadas de recuperación en lugar de vivir al límite todo el año.',
    ],
  },
};

export const CORE_PILLARS = [
  {
    tag: 'PILAR 01',
    metric: '3.4× Velocidad de Entrega',
    title: 'Bloques Cronobiológicos',
    description:
      'Deja de luchar contra tu sistema nervioso. Aprende el diagnóstico de 4 días para mapear tu pico ultradiano natural y blindar un sprint diario de creación de 90 minutos.',
  },
  {
    tag: 'PILAR 02',
    metric: '-68% Cambio de Contexto',
    title: 'Transiciones de Cero Residuo',
    description:
      'Cada tarea inconclusa drena tu capacidad intelectual. Domina el "Protocolo de Captura de Estado" para pausar problemas complejos en 90 segundos y retomarlos mañana a máxima velocidad.',
  },
  {
    tag: 'PILAR 03',
    metric: '11.5 Horas Recuperadas / Sem',
    title: 'Diseño de Límites Asíncronos',
    description:
      'Guiones palabra por palabra y acuerdos de equipo para sustituir reuniones de seguimiento e interrupciones constantes en Slack por documentos asíncronos claros y serenos.',
  },
  {
    tag: 'PILAR 04',
    metric: '100% Desconexión Nocturna',
    title: 'La Esclusa Cognitiva de las 4:45 PM',
    description:
      'Un ritual de cierre de 15 minutos al final de la jornada que le demuestra a tu amígdala que el día laboral ha terminado de verdad, eliminando el insomnio y la ansiedad del domingo.',
  },
];

export const TABLE_OF_CONTENTS: BookPart[] = [
  {
    partNumber: 'REGLA I',
    title: 'ENFOQUE GLOBAL Y MENTE',
    subtitle: 'Por qué la fuerza de voluntad fracasa frente a los entornos digitales modernos y cómo rediseñar tus ajustes por defecto.',
    chapters: [
      {
        number: 1,
        title: 'El Mito de la Jornada de 10 Horas',
        pages: 'págs. 11–34',
        readTime: '18 min de lectura',
        summary:
          'Analiza cómo los horarios fabriles de la era industrial se copiaron y pegaron en el trabajo intelectual, y revela por qué la corteza prefrontal humana alcanza su límite tras unas 4 horas diarias de síntesis profunda.',
        keyTakeaway: 'Diagnóstico: Calcula tu verdadero "Ratio de Profundidad vs. Superficialidad" en menos de 5 minutos.',
        isPreviewable: true,
      },
      {
        number: 2,
        title: 'El Residuo de Atención y el Impuesto Oculto de "Mirar un Segundo"',
        pages: 'págs. 35–58',
        readTime: '22 min de lectura',
        summary:
          'La neurociencia detrás de por qué un vistazo de 30 segundos a tu bandeja de entrada fractura la resolución de problemas complejos durante los siguientes 23 minutos.',
        keyTakeaway: 'Marco Práctico: El Cortafuegos de Notificaciones en 3 Niveles para ordenador y móvil.',
      },
      {
        number: 3,
        title: 'Mapeando tu Ritmo Ultradiano',
        pages: 'págs. 59–82',
        readTime: '20 min de lectura',
        summary:
          'No todo el mundo es alondra o búho. Descubre los cuatro cronotipos cognitivos y cómo alinear el trabajo analítico, creativo y administrativo con tu curva natural de energía.',
        keyTakeaway: 'Hoja de Trabajo: La Matriz de Auditoría de Energía y Enfoque de 7 Días.',
      },
    ],
  },
  {
    partNumber: 'REGLA II',
    title: 'PLAN DE HOYO',
    subtitle: 'Cómo construir un ciclo repetible de 24 horas para avanzar sin fricción.',
    chapters: [
      {
        number: 4,
        title: 'El Bloque Piedra Angular: Ganar el Día Antes de las 10:30 AM',
        pages: 'págs. 85–112',
        readTime: '25 min de lectura',
        summary:
          'Cómo estructurar una sesión monotarea de 90 minutos con disparadores de entrada claros, señales ambientales y una definición concreta de "terminado".',
        keyTakeaway: 'Ritual: La Lista de Pre-Vuelo de 3 Minutos para el enfoque profundo.',
      },
      {
        number: 5,
        title: 'Domando el Río Superficial (Correo, Slack y Reuniones)',
        pages: 'págs. 113–140',
        readTime: '24 min de lectura',
        summary:
          'Cómo comprimir la carga administrativa en dos "Ventanas de Sincronización" de 30 minutos sin desatender compromisos ni frustrar a tus compañeros.',
        keyTakeaway: 'Guía: 7 plantillas listas para copiar y rechazar reuniones de bajo valor con elegancia.',
      },
      {
        number: 6,
        title: 'La Esclusa Cognitiva: Cerrar el Día con Limpieza',
        pages: 'págs. 141–164',
        readTime: '19 min de lectura',
        summary:
          'Por qué los bucles abiertos sabotean tu descanso nocturno y cómo el "Estacionamiento de Tareas Abiertas" permite que tu subconsciente descanse de verdad.',
        keyTakeaway: 'Plantilla: El Registro de Cierre de las 4:45 PM y el Primer Paso de Mañana.',
      },
    ],
  },
  {
    partNumber: 'REGLA III',
    title: 'DESDE EL TEE',
    subtitle: 'Elegir los problemas correctos y entregar resultados sin caer en el perfeccionismo.',
    chapters: [
      {
        number: 7,
        title: 'La Pregunta de los $10,000/Hora: Eliminar el Trabajo Falso',
        pages: 'págs. 167–194',
        readTime: '23 min de lectura',
        summary:
          'Por qué los profesionales brillantes postergan sus proyectos más importantes inventando tareas que "se sienten productivas", y cómo detectarlas al instante.',
        keyTakeaway: 'Matriz: La Cuadrícula de Eliminación por Impacto vs. Urgencia.',
      },
      {
        number: 8,
        title: 'Primeros Borradores Imperfectos y la Física del Impulso',
        pages: 'págs. 195–218',
        readTime: '20 min de lectura',
        summary:
          'Cómo superar la parálisis inicial ante proyectos intimidantes reduciendo la energía de activación necesaria para empezar.',
        keyTakeaway: 'Técnica: La regla del "Prototipo sin Riesgo" de 12 minutos.',
      },
      {
        number: 9,
        title: 'Trabajo Profundo Colaborativo para Equipos',
        pages: 'págs. 219–246',
        readTime: '26 min de lectura',
        summary:
          'Cómo los equipos de ingeniería, producto y diseño implementan "Mañanas Silenciosas" compartidas y memorandos de decisión asíncronos.',
        keyTakeaway: 'Plano: La Carta de Acuerdos de Comunicación de Equipo en 1 Página.',
      },
    ],
  },
  {
    partNumber: 'REGLA IV',
    title: 'APROXIMACIÓN',
    subtitle: 'Cómo dosificar tu ambición a lo largo de trimestres, años y décadas.',
    chapters: [
      {
        number: 10,
        title: 'El Reinicio del Viernes y la Calibración Semanal',
        pages: 'págs. 249–270',
        readTime: '18 min de lectura',
        summary:
          'Un ritual paso a paso de 30 minutos para los viernes por la tarde que transforma semanas caóticas en aprendizajes acumulativos.',
        keyTakeaway: 'Checklist: La Retrospectiva de 5 Preguntas del Viernes.',
      },
      {
        number: 11,
        title: 'Sprints de 6 Semanas y Descompresión Deliberada',
        pages: 'págs. 271–292',
        readTime: '21 min de lectura',
        summary:
          'Reemplaza las metas anuales rígidas por ciclos de construcción de 6 semanas seguidos de 1 semana dedicada al mantenimiento y la curiosidad.',
        keyTakeaway: 'Planificador: La Arquitectura de Sprints Estacionales.',
      },
      {
        number: 12,
        title: 'Una Vida Medida en Profundidad, No en Velocidad',
        pages: 'págs. 293–312',
        readTime: '17 min de lectura',
        summary:
          'Una reflexión final sobre el oficio, la presencia y por qué recuperar tu atención es el acto supremo de libertad creativa.',
        keyTakeaway: 'Manifiesto: Los 10 Principios de una Vida en Cadencia Profunda.',
      },
    ],
  },
  {
    partNumber: 'REGLA V',
    title: 'EN EL GREEN',
    subtitle: 'Cómo dosificar tu ambición a lo largo de trimestres, años y décadas.',
    chapters: [
      {
        number: 10,
        title: 'El Reinicio del Viernes y la Calibración Semanal',
        pages: 'págs. 249–270',
        readTime: '18 min de lectura',
        summary:
          'Un ritual paso a paso de 30 minutos para los viernes por la tarde que transforma semanas caóticas en aprendizajes acumulativos.',
        keyTakeaway: 'Checklist: La Retrospectiva de 5 Preguntas del Viernes.',
      },
      {
        number: 11,
        title: 'Sprints de 6 Semanas y Descompresión Deliberada',
        pages: 'págs. 271–292',
        readTime: '21 min de lectura',
        summary:
          'Reemplaza las metas anuales rígidas por ciclos de construcción de 6 semanas seguidos de 1 semana dedicada al mantenimiento y la curiosidad.',
        keyTakeaway: 'Planificador: La Arquitectura de Sprints Estacionales.',
      },
      {
        number: 12,
        title: 'Una Vida Medida en Profundidad, No en Velocidad',
        pages: 'págs. 293–312',
        readTime: '17 min de lectura',
        summary:
          'Una reflexión final sobre el oficio, la presencia y por qué recuperar tu atención es el acto supremo de libertad creativa.',
        keyTakeaway: 'Manifiesto: Los 10 Principios de una Vida en Cadencia Profunda.',
      },
    ],
  },
];

export const CHAPTER_ONE_EXCERPT: {
  chapterNumber: string;
  title: string;
  epigraph: string;
  pages: ChapterExcerptPage[];
} = {
  chapterNumber: 'CAPÍTULO 1 · AUTOGOBIERNO',
  title: 'La batalla antes del golpe',
  epigraph: '«Antes de dar un solo golpe físico, hay que ganar la batalla en la mente.»',
  pages: [
    {
      pageNumber: 12,
      heading: 'Cómo empezó todo',
      paragraphs: [
        'Recuerdo perfectamente aquella etapa de mi vida. Después de casi cuarenta años trabajando en la prevención y gestión de riesgos industriales, la jubilación me regaló algo que durante décadas había sido escaso: tiempo para observar, reflexionar y volver sobre muchas experiencias acumuladas dentro y fuera del campo de golf. Yo había empezado a jugar poco antes de la pandemia, y lo que comenzó como una actividad recreativa fue convirtiéndose poco a poco en una escuela de paciencia, humildad y autoconocimiento. Tras sobrevivir a los difíciles acontecimientos de 2020, muchas de mis prioridades cambiaron; empecé a valorar más profundamente la familia, la salud, la espiritualidad y la manera en que respondemos ante las dificultades, convirtiendo al golf en uno de los escenarios donde mejor podía observarme a mí mismo.',
        'Durante años tomé clases, vi videos, leí libros, escuché consejos y acumulé apuntes, buscando como cualquier aficionado la fórmula que me permitiera jugar mejor y, sobre todo, romper la barrera de los 90 golpes. Sin embargo, cuanto más estudiaba, más evidente se hacía una paradoja: sabía muchas cosas, pero jugaba peor de lo que sabía. Llegué a comprender conceptos de swing, alineación, postura, trayectoria y selección de palos, pero cuando estaba frente a la bola intentaba recordarlo todo al mismo tiempo, y una mente que intenta hacerlo todo termina por no hacer nada bien.',
      ],
    },
    {
      pageNumber: 13,
      heading: 'El día que entendí el problema',
      paragraphs: [
        'Hubo un momento en el que comencé a analizar mis rondas con más honestidad y, al revisar mis tarjetas, descubrí algo revelador: la mayoría de mis golpes malos no estaban provocados por una falta de conocimiento técnico. Sabía perfectamente lo que debía hacer, pero en el momento decisivo tomaba malas decisiones, me dejaba arrastrar por las emociones y permitía que el ego decidiera por mí.',
        'Cuando fallaba una salida o dejaba corto un hierro, mi primera reacción era buscar el defecto mecánico ahí mismo, sobre el fairway: me corregía la postura, apretaba distinto el grip o intentaba recordar algún consejo que había visto días antes en un video.',
        'Con el tiempo comprendí que el campo de golf es el peor lugar del mundo para tomar una clase de técnica. El área de práctica existe para experimentar, ajustar y repetir hasta que el cuerpo aprenda; el campo, en cambio, existe para jugar con el swing que trajiste ese día. Y esta trampa suele agravarse con algo muy común, especialmente cuando eres novato: que el caddie del campo pretenda convertirse en profesor para darte lecciones improvisadas y, peor aún, modificar tus movimientos en plena ronda.',
      ],
    },
    {
      pageNumber: 14,
      heading: 'El campo no es el lugar para corregir el swing',
      paragraphs: [
        'Francamente, no sé si eso resulta más perjudicial que aquellos caddies que se ponen a practicar su propio swing con tus palos en lugar de atender la estrategia y la táctica con la que estás jugando.',
        'Un buen caddie conoce perfectamente su papel: te aconseja en la etapa de medición y sigue con atención el vuelo de tu bola hasta confirmar exactamente dónde queda. En el trayecto va sopesando tu estado de ánimo y te motiva a mantenerte dentro del juego, reservando su punto de vista hasta el final de la ronda para decirte con calma qué aspectos te recomienda practicar —sin que esto le impida, por supuesto, orientarte si tú le pides expresamente un consejo sobre qué estás fallando al momento de ejecutar un tiro—.',
        'Cuando intentas arreglar tu mecánica a mitad de la vuelta, ya sea por impulso propio o por consejos a destiempo, rompes la fluidez, pierdes el ritmo y terminas cargando la frustración durante varios hoyos más. Poco a poco acepté una verdad incómoda: mi principal adversario no era el campo, ni el viento, ni mis compañeros de juego; mi verdadero rival caminaba conmigo durante toda la ronda y era mi propia mente.',
      ],
    },
    {
      pageNumber: 15,
      heading: 'El segundo error',
      paragraphs: [
        'En mi trayectoria en prevención y gestión de riesgos industriales aprendí una ley que rara vez falla: los incidentes graves casi nunca son producto de un único error aislado, sino de una cadena de decisiones apresuradas que se desencadena justo después del primer fallo. Cuando algo sale mal y el operario reacciona con pánico o prisa en lugar de seguir el protocolo, un contratiempo menor se convierte en una catástrofe.',
        'En el golf ocurre exactamente lo mismo. Hay una trampa en la que he caído muchas veces y en la que veo caer a cientos de aficionados: cometer un mal golpe y, dominados por el orgullo, intentar borrarlo de inmediato con un tiro imposible. Durante mucho tiempo elegí siempre la emoción sobre la prudencia porque quería demostrarme que podía lograrlo, y casi siempre terminaba empeorando la situación. Fue así como entendí una verdad que transformó mi manera de jugar: el primer error rara vez destruye una tarjeta, pero el segundo sí. La verdadera catástrofe no suele ser una mala salida, sino la decisión emocional que tomamos inmediatamente después.',
      ],
    },
    {
      pageNumber: 16,
      heading: 'Lo que el golf me enseñó sobre el carácter',
      paragraphs: [
        'A medida que fui acumulando rondas, empecé a notar que el golf actuaba como un espejo. Cuando era impaciente fuera del campo, también era impaciente dentro de él; cuando quería resultados inmediatos en la vida, también los buscaba en el golf. Cuando el orgullo me dominaba, aparecía el tiro heroico; cuando aceptaba con serenidad mis limitaciones, jugaba mejor.',
        'Empecé a comprender que el golf revela aspectos de nuestro carácter que en la vida cotidiana solemos ocultar. Una ronda de cuatro horas ofrece innumerables oportunidades para observar cómo reaccionamos ante la frustración, la presión, la incertidumbre y el error, por lo que dejé de verlo únicamente como un deporte y comencé a considerarlo una herramienta de crecimiento personal.',
      ],
    },
    {
      pageNumber: 17,
      heading: 'La regla más importante y el Método M.E.T.A.',
      paragraphs: [
        'De todas las lecciones que aprendí, hubo una que destacó sobre las demás: no podía controlar el resultado de cada golpe, pero sí podía controlar el proceso que seguía antes de ejecutarlo. Esa idea me llevó a desarrollar una rutina mental sencilla, capaz de devolverme al presente cada vez que el ego, la ansiedad o la frustración intentaban tomar el control. La llamé M.E.T.A.',
        'M.E.T.A. significa: Medir. Elegir. Tirar. Aprender. Antes de cada golpe me obligo a recorrer estas cuatro etapas:',
        '• Medir: analizo la situación real y no la que me gustaría tener.',
        '• Elegir: selecciono la opción con mayor probabilidad de éxito.',
        '• Tirar: me comprometo completamente con la decisión tomada.',
        '• Aprender: acepto el resultado y extraigo una lección para el siguiente golpe.',
        'Cuando sigo este proceso, mi mente permanece ordenada; cuando lo ignoro, aparece el caos, y he comprobado una y otra vez que el caos mental siempre termina reflejándose en la tarjeta.',
        'La Primera Regla de Oro: Autogobierno (Silenciar el Ruido). La Primera Regla de Oro no trata sobre el swing, ni sobre la potencia, ni siquiera sobre el golf. Trata sobre la capacidad de gobernar nuestros pensamientos cuando estamos bajo presión, porque antes de cada golpe existe una decisión y antes de cada decisión existe un estado mental. Si logramos controlar ese estado mental, las probabilidades de éxito aumentan enormemente.',
      ],
    },
    {
      pageNumber: 18,
      heading: 'Ganar la batalla en la mente',
      paragraphs: [
        'Romper los 90 golpes fue una meta importante para mí, no por vanidad, sino por lo que realmente representa: apenas uno de cada cuatro jugadores recreativos —alrededor del 25%— logra cruzar esa barrera de forma consistente. Alcanzar ese nivel no exige un swing perfecto ni golpes espectaculares, sino serenidad, disciplina y la humildad de tomar mejores decisiones bajo presión. Para mí, bajar de los 90 dejó de ser un simple número en la tarjeta y se convirtió en la prueba más honesta de que había aprendido a gobernar mi mente dentro del campo.',
        'Antes de dar un solo golpe físico, hay que ganar la batalla en la mente. Me gusta comparar esa mentalidad retrospectiva y destructiva —la de flagelarse por un error del pasado— con tener a un jefe tóxico o a un caddie venenoso susurrándote al oído constantemente. Basta un mal golpe para que ese caddie tóxico tome el control y la mente permanezca atrapada en el error, repitiendo una y otra vez aquello que salió mal. Se vuelve una carga mental enorme para cualquiera, y después de unos minutos el rival ya no es el campo, sino la conversación que mantienes contigo mismo.',
        'Por eso el primer paso innegociable es despedir a ese caddie tóxico. Y no se trata de pensamiento positivo ni de autoayuda superficial, sino de un mecanismo de pura supervivencia fisiológica. Cuando la mente se ancla en un error pasado, el cerebro lo interpreta como una amenaza real y actual, liberando cortisol y preparando al cuerpo para luchar o huir. En cuestión de segundos el ritmo cardíaco se acelera, los hombros se encogen de forma instintiva y los antebrazos se vuelven de piedra. Es biológicamente imposible ejecutar un movimiento fluido que exige tacto y precisión milimétrica cuando el cuerpo está rígido y en alerta.',
      ],
    },
    {
      pageNumber: 19,
      heading: 'El filtro del autogobierno',
      paragraphs: [
        'Ahí es donde entra el verdadero filtro del autogobierno: la disciplina de detenerse a tiempo. Si en el instante previo al golpe aparece un solo destello de duda, un milisegundo de tensión o un recuerdo intrusivo del hoyo anterior, la regla tajante es activar la válvula de alivio: abortar el golpe y soltar la postura.',
        'Dar un paso atrás cuando ya estás en posición, paralizando momentáneamente el juego mientras los demás te observan, requiere una disciplina espartana. En ese instante el ego se rebela al máximo; la mente te hace sentir que te estás rindiendo o demostrando debilidad ante tus compañeros. Sin embargo, de eso se trata exactamente: de subyugar al ego por completo para obligarte a vivir en modo previsión, anclado en el presente y en la tarea que tienes delante.',
        'Si el cuerpo se tensa, el golpe ya ha fracasado en la mente antes de que el palo inicie su descenso hacia la bola; romper esa cadena deteniendo físicamente el cuerpo es la única manera real de reiniciar el sistema nervioso y volver a confiar en tu movimiento.',
      ],
    },
    {
      pageNumber: 20,
      heading: 'El hoyo 4 y el yunque en la espalda',
      paragraphs: [
        'Recuerdo una tarde en la que el calor era insoportable y mi paciencia andaba particularmente escasa. Al llegar al hoyo 4, pegué un slice espantoso que envió mi bola directo hacia el enorme árbol que se levanta justo detrás del muro de protección en la salida de rojas y doradas, una zona de hierba alta y pendiente tan inclinada que hacía imposible cualquier recuperación.',
        'Lo peor no fue perder aquella bola, sino lo que vino después: durante los siguientes tres hoyos, mi mente no dejó de repetir la escena mientras mi caddie tóxico interno me reprochaba sin tregua cómo había girado las manos y me tildaba de novato. Cargaba tanta tensión en los hombros que terminé fallando dos putts cortísimos, hasta que por fin me detuve, respiré profundo y decidí dejar ese error atrás. Solo en ese instante mis músculos cedieron y volví a conectar la bola con fluidez, confirmando que el problema nunca había sido mi swing, sino la pesada mochila de frustración que me empeñaba en cargar.',
        '—¿Te diste cuenta de cómo cambió tu postura después del hoyo 7? —me preguntó Leonor mientras caminábamos hacia el coche.',
        '—Totalmente. Iba caminando como si llevara un yunque en la espalda.',
        '—Es que ese caddie tóxico que llevas dentro habla muy alto. Cuando por fin dejaste atrás el error del hoyo 4, volviste a jugar al golf. Antes de eso, solo estabas peleando contigo mismo.',
        '—Tienes razón. La próxima vez, en el momento en que aparezca el recuerdo intrusivo, aborto el golpe y doy un paso atrás.',
        '—Esa es la disciplina espartana de la que hablas. Mente en el presente, siempre.',
        '—¡Ahoo! ¡Ahoo! ¡Ahoo! —solté de golpe, y los dos terminamos riéndonos del contraste entre tanta épica y nuestro bogey del día.',
      ],
    },
    {
      pageNumber: 21,
      heading: 'La Primera Regla: Autogobierno',
      paragraphs: [
        'Esa tarde comprendí exactamente de qué trataba nuestra Primera Regla: Autogobierno. Su pilar filosófico es forjar el carácter, la paciencia y la paz interior, manteniendo la mente enfocada y forzando el olvido inmediato del error. Tácticamente, exige la disciplina inquebrantable de ejecutar el Ciclo M.E.T.A. en cada golpe, despedir al caddie tóxico y prohibirte a ti mismo hacer correcciones técnicas en medio del campo.',
      ],
    },
  ],
};

export const BONUS_TOOLKIT: BonusItem[] = [
  {
    id: 'notion-os',
    title: 'El Espacio de Trabajo Digital Cadencia Profunda',
    formatTag: 'Notion + Obsidian + PDF Imprimible',
    value: 'Valorado en $29 • Incluido Gratis',
    description:
      'Olvídate de configurar páginas en blanco. Duplica en un solo clic el planificador semanal exacto de Elena, el registro de Bloques Piedra Angular y el panel de Reinicio del Viernes.',
    bullets: [
      'Hoja interactiva de Diagnóstico de Energía y Cronotipo de 7 días',
      'Plantilla diaria de Bloque Piedra Angular y Estacionamiento de Bucles Abiertos',
      'Seguimiento de Sprints Estacionales de 6 semanas con barras de progreso automáticas',
    ],
  },
  {
    id: 'audio-soundscapes',
    title: '4 Paisajes Sonoros Acústicos de Enfoque (Pistas de 90 Min)',
    formatTag: 'MP3 Sin Pérdida / Escucha en Cualquier Dispositivo',
    value: 'Valorado en $19 • Incluido Gratis',
    description:
      'Diseñados en colaboración con neurocientíficos acústicos en Zúrich para inducir una rápida activación prefrontal y aislar el ruido de oficina.',
    bullets: [
      'Pista 01: Lluvia de Zúrich y Cinta Analógica Cálida (Enfoque Analítico)',
      'Pista 02: Pulso Gamma 40Hz Minimalista (Depuración y Código Profundo)',
      'Pista 03: Horizonte Acústico del Alba Alpina (Escritura y Estrategia)',
    ],
  },
  {
    id: 'async-scripts',
    title: 'La Bóveda de Guiones de Límites Asíncronos',
    formatTag: 'Archivo de Plantillas y Manual de Equipo',
    value: 'Valorado en $15 • Incluido Gratis',
    description:
      '22 guiones palabra por palabra para correo y Slack con los que proteger tu calendario, declinar reuniones de bajo impacto y alinear expectativas con jefes o clientes.',
    bullets: [
      'Cómo proponer un piloto de "Mañanas sin Reuniones" a tu directivo',
      'Respuestas amables pero firmes ante interrupciones de "¿Tienes 15 minutos?"',
      'Carta de Acuerdos de Comunicación de Equipo en 1 página lista para compartir',
    ],
  },
];

export const READER_REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    name: 'Marcus Chen',
    role: 'Vicepresidente de Ingeniería',
    company: 'LinearScale',
    category: 'Fundadores y Directivos',
    rating: 5,
    highlight: 'Redujimos las reuniones internas un 42% en solo tres semanas.',
    quote:
      'Compré 35 ejemplares para todo nuestro equipo de liderazgo de ingeniería. Implementamos el "Acuerdo de Mañanas Silenciosas" del Capítulo 9 y la Esclusa Cognitiva de las 4:45 PM. Nuestra velocidad de entrega se disparó en dos sprints y el agotamiento cayó a su mínimo histórico.',
    avatarInitials: 'MC',
    verifiedFormat: 'Comprador del Paquete Maestría',
  },
  {
    id: 'r2',
    name: 'Soraia Lindqvist',
    role: 'Diseñadora Principal de Producto',
    company: 'Atelier Studio (Estocolmo)',
    category: 'Creativos y Escritores',
    rating: 5,
    highlight: 'Por fin un libro de productividad que no trata a los humanos como robots.',
    quote:
      'La mayoría de los libros de productividad me generan ansiedad y culpa. Cadencia Profunda se sintió como respirar hondo. Aprender a sincronizar mi trabajo de diseño con mi pico ultradiano matutino —y dejar las tareas administrativas para las 3:00 PM sin remordimientos— transformó mi relación con mi oficio.',
    avatarInitials: 'SL',
    verifiedFormat: 'Tapa Dura de Coleccionista',
  },
  {
    id: 'r3',
    name: 'Devon K.',
    role: 'Ingeniero Principal de Sistemas',
    company: 'Ex-Cloudflare',
    category: 'Ingenieros y Creadores',
    rating: 5,
    highlight: 'El "Protocolo de Captura de Estado" del Capítulo 2 vale oro puro.',
    quote:
      'Como ingeniero principal alternando entre incidentes y documentos de arquitectura, el cambio de contexto estaba destruyendo mi semana. El hábito de 90 segundos de Captura de Estado me ahorra al menos seis horas semanales de intentar recordar por dónde iba.',
    avatarInitials: 'DK',
    verifiedFormat: 'Comprador del Paquete Maestría',
  },
  {
    id: 'r4',
    name: 'Hannah Al-Mansoor',
    role: 'Fundadora y CEO',
    company: 'Veridian Bio',
    category: 'Fundadores y Directivos',
    rating: 5,
    highlight: 'Terminé la presentación de nuestra Serie B en cuatro mañanas sin trabajar un solo fin de semana.',
    quote:
      'Antes de leer este libro, confundía el compromiso como fundadora con trabajar 70 horas por semana. El sistema de Elena me demostró que 90 minutos de pensamiento estratégico blindado antes de abrir el correo superan a un día entero apagando fuegos.',
    avatarInitials: 'HA',
    verifiedFormat: 'Tapa Dura de Coleccionista',
  },
  {
    id: 'r5',
    name: 'Lucas Meyer',
    role: 'Autor Independiente y Podcaster',
    company: 'The Craft Dispatch',
    category: 'Creativos y Escritores',
    rating: 5,
    highlight: 'La edición física en tapa dura es una obra de arte sobre mi escritorio.',
    quote:
      'No solo la prosa es impecable; el objeto físico en sí —el papel crema, la apertura plana y los diagramas a dos tintas— hace que quieras abrirlo cada mañana. Además, la plantilla de Notion incluida me tomó solo diez minutos en configurar.',
    avatarInitials: 'LM',
    verifiedFormat: 'Comprador del Paquete Maestría',
  },
  {
    id: 'r6',
    name: 'Priya Nair',
    role: 'Investigadora Sénior en Inteligencia Artificial',
    company: 'ETH AI Lab',
    category: 'Ingenieros y Creadores',
    rating: 5,
    highlight: 'Rigor empírico absoluto y cero relleno.',
    quote:
      'Se nota de inmediato que Ismael Campos Rodríguez es una científica del comportamiento real. Cada protocolo está respaldado por investigaciones sobre carga cognitiva y no por clichés motivacionales. El ritual de Reinicio del Viernes ya es sagrado en mi casa.',
    avatarInitials: 'PN',
    verifiedFormat: 'Edición eBook',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿En qué se diferencia Cadencia Profunda de otros libros sobre enfoque o hábitos?',
    answer:
      'La mayoría de los libros de productividad proponen un aislamiento extremo ("borra todas las aplicaciones y múdate a una cabaña") o horarios milimétricos que se derrumban en cuanto un compañero te escribe por Slack. Cadencia Profunda nació dentro de organizaciones modernas reales: te ofrece protocolos concretos para trabajar con profundidad sin dejar de colaborar con un equipo ágil, un jefe o una familia.',
  },
  {
    question: '¿Cómo recibo el Kit de Plantillas en Notion y los Paisajes Sonoros de Enfoque?',
    answer:
      'Inmediatamente después de completar tu pedido (para cualquier edición, incluida la de Tapa Dura), recibirás un correo de acceso instantáneo con tu enlace privado para descargar los archivos digitales sin DRM, escuchar las 4 pistas acústicas y duplicar las plantillas en Notion, Obsidian o PDF.',
  },
  {
    question: '¿Qué pasa si mi trabajo tiene muchas reuniones y un horario impredecible?',
    answer:
      'El Capítulo 5 ("Domando el Río Superficial") y el Capítulo 9 ("Trabajo Profundo Colaborativo") fueron escritos específicamente para quienes no tienen control total sobre su agenda. Incluso recuperar tres Bloques Piedra Angular de 60 a 90 minutos por semana —usando los guiones de negociación incluidos— genera un cambio drástico en tus resultados y tu tranquilidad.',
  },
  {
    question: '¿A qué países envían la edición en Tapa Dura y cuánto tarda la entrega?',
    answer:
      'Realizamos envíos a todo el mundo desde centros logísticos en Estados Unidos, España, México, Reino Unido y Alemania. Los pedidos se despachan en menos de 24 horas y llegan en un plazo de 3 a 5 días hábiles. Además, todo pedido físico incluye acceso inmediato al eBook digital para que puedas empezar a leer el Capítulo 1 hoy mismo.',
  },
  {
    question: '¿Cómo funciona la Garantía de 30 Días "Léelo y Aplícalo"?',
    answer:
      'Lee el libro y pon a prueba el Bloque Piedra Angular de 90 minutos y la Esclusa Cognitiva de las 4:45 PM durante 30 días. Si no te sientes notablemente más sereno y en control de tu trabajo de mayor impacto, responde al correo de tu recibo y te devolveremos el 100% de tu dinero, sin formularios ni preguntas, y podrás conservar todos los bonos digitales.',
  },
  {
    question: '¿Ofrecen descuentos por volumen para equipos, clubes de lectura o eventos de empresa?',
    answer:
      '¡Sí! Más de 140 empresas han adquirido Cadencia Profunda para sus equipos. Los pedidos de 10 o más ejemplares reciben un 25% de descuento junto con una guía de debate para equipos, y los pedidos de 50 o más ejemplares incluyen una sesión virtual en vivo de preguntas y respuestas de 45 minutos con Ismael Campos Rodríguez.',
  },
];
