/**
 * Contenido exacto de las 31 páginas de la maqueta final ("Revista fundamentos (4).pdf").
 * - Textos replicados literalmente del PDF final, sin modificar contenido.
 * - Numeración limpia solo con número (1 a 29 en páginas interiores; portada y contraportada sin número).
 * - Sin encabezados ni pies decorativos de colores.
 */

const ASSET = (name) => `${import.meta.env.BASE_URL}assets/revista/${name}`;

export const AUTHOR_NAME = 'ADRIÁN JIMÉNEZ MAÍLLO';

export const MAGAZINE_PAGES = [
  // =========================================================================
  // HOJA 1 — PORTADA
  // =========================================================================
  {
    sheet: 1,
    pageNum: null,
    type: 'full-art',
    src: ASSET('page_01_portada.jpg'),
    alt: 'Portada — La Gaceta Educativa · Edición Especial: El STEAM es el futuro · Adrián Jiménez Maíllo',
    searchText:
      'La gaceta educativa EDICIÓN ESPECIAL: EL STEAM ES EL FUTURO REVISTA EDUCATIVA ¡SUSCRÍBETE YA! ADRIÁN JIMÉNEZ MAÍLLO',
  },

  // =========================================================================
  // HOJA 2 (Página 1) — PÁGINA EN BLANCO / RESERVA DE ÍNDICE
  // =========================================================================
  {
    sheet: 2,
    pageNum: 1,
    type: 'blank',
    bgColor: '#f3f4f3',
    searchText: 'Página 1 Adrián Jiménez Maíllo',
  },

  // =========================================================================
  // HOJA 3 (Página 2) — NUESTRO PROFESORADO (6 docentes)
  // =========================================================================
  {
    sheet: 3,
    pageNum: 2,
    type: 'profesorado',
    titleLines: ['Nuestro', 'profesorado'],
    teachers: [
      { name: 'Mercedes', image: ASSET('p03_mercedes.jpg') },
      { name: 'Belén', image: ASSET('p03_belen.jpg') },
      { name: 'Vanessa', image: ASSET('p03_vanessa.jpg') },
      { name: 'Juan', image: ASSET('p03_juan.jpg') },
      { name: 'Sonia', image: ASSET('p03_sonia.jpg') },
      { name: 'Irene', image: ASSET('p03_irene.jpg') },
    ],
  },

  // =========================================================================
  // HOJA 4 (Página 3) — LA EVOLUCIÓN DEL STEM AL STEAM
  // =========================================================================
  {
    sheet: 4,
    pageNum: 3,
    type: 'article',
    left: [
      { kind: 'h1', text: 'LA EVOLUCIÓN DEL\nSTEM AL STEAM' },
      {
        kind: 'lead',
        text: 'Aprendamos el recorrido de la ciencia, la tecnología, la ingeniería, el arte y las matemáticas en la educación.',
      },
      { kind: 'image', src: ASSET('p06_stem_circles.png'), alt: 'S T E M', maxHeight: 74 },
      {
        kind: 'p',
        text: 'En la actualidad, cuando hablamos de la metodología STEAM pensamos en la utilización de las nuevas tecnologías en el proceso educativo. Sin embargo, el STEAM no se reduce a este aspecto, sino que consiste en realizar conexiones entre los diferentes términos que componen el acrónimo.',
      },
      {
        kind: 'p',
        text: 'No obstante, la metodología STEAM parte de una perspectiva diferente a la que conocemos actualmente. En concreto, nace del término STEM, que ignora el arte dentro de este mismo acrónimo.',
      },
      {
        kind: 'p',
        text: 'El origen de la metodología y el término STEM nace de las misiones espaciales de EE. UU. durante la Guerra Fría contra la URSS. En concreto, nace de los proyectos Sputnik y la carrera espacial. En este momento se buscaba una educación concreta de la población, por lo que se les dio una gran importancia a los elementos científico-tecnológicos, con el objetivo de superar a los rusos en la carrera espacial.',
      },
      {
        kind: 'p',
        text: 'No obstante, el término STEM parte del acrónimo SME&T (Celis & González, 2021), consolidándose de forma oficial en la Universidad de Virginia en 2005.',
      },
      {
        kind: 'p',
        text: 'Posteriormente, en 2007, se incorpora el arte dentro del acrónimo STEM, evolucionando a la metodología STEAM, buscando conectar la importancia del arte dentro de las ciencias. Sin embargo, este arte no solo hace referencia a los elementos artísticos propios de las obras, sino también',
      },
    ],
    right: [
      {
        kind: 'p',
        text: 'al desarrollo del pensamiento crítico del alumnado, la autonomía personal y las competencias creativas (Celis & González, 2021).',
      },
      { kind: 'h1', text: 'El arte es ciencia' },
      {
        kind: 'image',
        src: ASSET('p06_stem_vs_steam.png'),
        alt: 'Comparativa STEM vs STEAM',
        maxHeight: 158,
        framed: true,
      },
      {
        kind: 'p',
        text: 'Para trabajar la metodología STEAM en el aula es necesario que los docentes tengamos en cuenta una característica esencial: trabajar cada letra de forma aislada no es STEAM, aunque sea todo lo bonito que tú quieras.',
      },
      {
        kind: 'p',
        text: 'Desde una perspectiva educativa, es fundamental que el STEAM se presente de forma transdisciplinar, de forma que el alumno no sepa diferenciar qué letra estamos trabajando. Para lograr esto, todos los elementos tienen que estar conectados entre sí, de forma que, si nos falta un agente, el proyecto no puede seguir adelante.',
      },
      {
        kind: 'image',
        src: ASSET('p06_transdisciplinar.png'),
        alt: 'Niveles: Disciplinar, Multidisciplinar, Interdisciplinar y Transdisciplinar',
        maxHeight: 145,
        framed: true,
      },
    ],
  },

  // =========================================================================
  // HOJA 5 (Página 4) — ¿CÓMO INTRODUZCO EL ARTE?
  // =========================================================================
  {
    sheet: 5,
    pageNum: 4,
    type: 'article',
    left: [
      {
        kind: 'p',
        text: 'Desde una perspectiva tradicional, los proyectos STEAM que se han elaborado en los centros se han caracterizado por ser todo menos STEAM.',
      },
      {
        kind: 'p',
        text: 'Cuando nos referimos a elaborar proyectos STEAM buscamos que todos los elementos se encuentren relacionados y conectados entre sí.',
      },
      {
        kind: 'image',
        src: ASSET('p07_science_art.png'),
        alt: 'Science · wonder · Art',
        maxHeight: 108,
      },
      { kind: 'h2', text: '¿Cómo introduzco el\narte?' },
      {
        kind: 'p',
        text: 'Desde las aulas no podemos identificar el arte (A) en los proyectos STEAM como medio decorativo. En concreto, la letra A de los proyectos STEAM aporta el toque humano, la creatividad, la búsqueda, la innovación... aporta todos los elementos que embellecen la vida.',
      },
      {
        kind: 'p',
        text: 'Muchas veces hemos oído que el arte tiene matemáticas allá donde lo mires, ¿es esto verdad? Sí, las matemáticas y el arte van de la mano siempre.',
      },
      {
        kind: 'p',
        text: 'Cuando pensamos en elementos artísticos podemos identificar:',
      },
      {
        kind: 'art-gallery',
        items: [
          { src: ASSET('p07_pintura.png'), label: 'Pintura' },
          { src: ASSET('p07_musica.png'), label: 'Música' },
          { src: ASSET('p07_escultura.png'), label: 'Escultura' },
          { src: ASSET('p07_danza.png'), label: 'Danza' },
          { src: ASSET('p07_fotografia.png'), label: 'Fotografía' },
        ],
      },
    ],
    right: [
      {
        kind: 'p',
        text: '¿Qué tienen en común todos estos elementos? Son artísticos, su valor y su base principal son el arte, pero desde la perspectiva STEAM también aportan mucho.',
      },
      {
        kind: 'p',
        text: 'Todos estos elementos tienen la misma característica común que comparten los proyectos STEAM: la creatividad y la transmisión de ideas y opiniones.',
      },
      {
        kind: 'p',
        text: 'Analizando detenidamente otros proyectos que se autodenominan STEAM, se puede observar que son de todo menos STEAM. Muchos presumen de tener todas las letras. Sin embargo, la letra A solo es empleada para que los estudiantes pinten o dibujen. Sabemos que esto es arte, pero no es el arte que quieren transmitir los proyectos STEAM. Por ello, para implementar correctamente la A en nuestros proyectos, se deberían tener en cuenta las siguientes ideas:',
      },
      {
        kind: 'icon-list',
        items: [
          {
            icon: ASSET('p07_icon1.png'),
            text: '1. Que el problema tenga numerosas formas de resolución. Si solo hay una posible forma, carecemos de A.',
          },
          {
            icon: ASSET('p07_icon2.png'),
            text: '2. Que el arte no solo sea que los alumnos pinten.',
          },
          {
            icon: ASSET('p07_icon3.png'),
            text: '3. Que el problema permita reflexionar sobre el mundo que rodea al alumnado.',
          },
          {
            icon: ASSET('p07_icon4.png'),
            text: '4. Que la creatividad, la imaginación y la innovación se presenten continuamente.',
          },
        ],
      },
      {
        kind: 'image',
        src: ASSET('p07_puzzle_team.png'),
        alt: 'Trabajo colaborativo conectando piezas',
        maxHeight: 148,
      },
    ],
  },

  // =========================================================================
  // HOJA 6 (Página 5) — EL CURRÍCULO STEAM QUE NO ES STEAM
  // =========================================================================
  {
    sheet: 6,
    pageNum: 5,
    type: 'article',
    left: [
      { kind: 'h1', text: 'El currículo STEAM\nque no es STEAM' },
      {
        kind: 'lead',
        text: 'Analicemos nuestro propio currículo educativo. ¿Es tan STEAM como nos hacen creer?',
      },
      {
        kind: 'image',
        src: ASSET('p08_curriculo.png'),
        alt: 'Currículo educativo',
        maxHeight: 82,
        framed: true,
      },
      {
        kind: 'p',
        text: '¿Cuántas veces hemos analizado el currículo educativo en la Universidad? Miles de veces y siempre hemos llegado a las mismas conclusiones: nuestro currículo educativo deja mucho que desear.',
      },
      {
        kind: 'p',
        text: 'Como es bien sabido, nuestro currículo educativo tiene un enfoque claramente competencial, buscando que los estudiantes sean competentes, es decir, capaces de realizar acciones concretas. Pero este enfoque competencial raramente se observa en las aulas, prefiriéndose una educación claramente tradicional basada en exposiciones del docente y exámenes.',
      },
      {
        kind: 'p',
        text: 'Es fundamental que identifiquemos que todos los elementos del currículo se encuentran relacionados entre sí. A través de los criterios de evaluación conseguimos las competencias específicas, y con estas los descriptores operativos y las competencias clave para desarrollar el perfil de salida del alumnado.',
      },
      {
        kind: 'image',
        src: ASSET('p08_piramide.png'),
        alt: 'Pirámide curricular: Perfil de salida, Competencias clave, Descriptores operativos, Competencias específicas y Criterios de evaluación',
        maxHeight: 162,
      },
    ],
    right: [
      {
        kind: 'p',
        text: 'Desde el mismo currículo podemos observar que este hace menciones al término STEM. ¿Dónde? En las competencias clave y sus descriptores operativos.',
      },
      {
        kind: 'p',
        text: 'No obstante, si analizamos lo que pone en cada uno de los descriptores, podemos observar que estos se trabajan de forma aislada. Como ya sabemos, si queremos trabajar STEM, tenemos que relacionar todas las letras entre sí. Por ello, no estamos trabajando STEM, sino cada una de las letras de forma aislada.',
      },
      { kind: 'h2', text: 'STEAM y sus áreas' },
      {
        kind: 'p',
        text: 'Desde el propio currículo educativo podemos observar claras menciones a los proyectos STEAM. En concreto, aparecen casi todas sus letras en un apartado fundamental: las competencias clave. En nuestro currículo educativo, el Decreto 61/2022 y el Real Decreto 157/2022 incluyen la competencia STEM, persiguiendo desarrollar todas las capacidades de nuestros estudiantes. Sin embargo, la letra A ha sido completamente erradicada de este apartado. ¿Por qué?',
      },
      {
        kind: 'p',
        text: 'Por otro lado, en el artículo 11 de nuestro decreto autonómico aparece un término fundamental en los proyectos STEAM: los proyectos integrados. Cuando se habla de un proyecto integrado, este hace referencia a la elaboración de situaciones de aprendizaje que conecten contenidos curriculares de diversas áreas. En este sentido, muchas escuelas se llenan la boca diciendo que elaboran proyectos integrados STEM, pero no es verdad, es un quiero y no puedo.',
      },
      {
        kind: 'p',
        text: 'Como es bien sabido, cada una de las letras del término STEAM hace referencia a un término concreto. Si tuviéramos que enlazar cada una de las letras con un área y sus elementos curriculares podríamos observar que todas se encuentran relacionadas… o eso nos hacen creer.',
      },
      {
        kind: 'p',
        text: 'Analicemos el currículo y las letras STEAM:',
      },
    ],
  },

  // =========================================================================
  // HOJA 7 (Página 6) — ÁREAS STEAM Y ¿QUÉ PODEMOS HACER?
  // =========================================================================
  {
    sheet: 7,
    pageNum: 6,
    type: 'article',
    left: [
      {
        kind: 'bold-lines',
        lines: [
          '-Sciences (Ciencias)',
          '-Technology (Tecnología)',
          '-Arts (Artes)',
          '-Engineering (Ingeniería)',
          '-Maths (Matemáticas)',
        ],
      },
      {
        kind: 'p',
        text: 'Ahora, tú como lector tienes un reto. Lee cada bloque de contenidos y dime si eres capaz de relacionar cada una de las áreas con las demás. Si analizas cada una de ellas puedes observar que todas pueden tener una conexión entre sí. Sin embargo, las artes se muestran completamente aisladas de todas las demás áreas, sin salir incluso en las competencias clave.',
      },
      {
        kind: 'p',
        text: 'Por ello, desde nuestra perspectiva, debemos ser críticos y reconocer que algo no estamos haciendo bien. No se pueden plantear proyectos STEAM correctamente si ni siquiera nuestro currículo educativo lo contempla.',
      },
      { kind: 'h2', text: '¿Qué podemos hacer?' },
      {
        kind: 'p',
        text: 'Aunque nuestro currículo educativo nos ponga las cosas difíciles para trabajar las artes en los proyectos, no podemos quedarnos parados y observar, porque estamos impulsando alumnos STEAM. Para cambiar la situación y permitir que las artes ganen un mayor peso, debemos comenzar cuanto antes, no buscando un cambio inesperado que nunca va a llegar. Por ello, como docentes STEAM podemos impulsar las siguientes medidas educativas:',
      },
      {
        kind: 'ul',
        items: [
          { text: 'Eliminar la falsa concepción del arte como solo elemento decorativo.' },
          { text: 'Fomentar el trabajo conjunto entre diferentes profesores.' },
          { text: 'Reconocer la importancia de los agentes externos al colegio.' },
          { text: 'Transformar la práctica educativa por completo.' },
        ],
      },
    ],
    right: [
      {
        kind: 'p',
        text: 'Incorporar la letra A no consiste únicamente en añadir una letra a nuestros papeles de la programación, sino que es cambiar la forma en la que enseñamos y planteamos los retos a los estudiantes.',
      },
      {
        kind: 'p',
        text: 'Desde las aulas debemos impulsar que las ciencias no pueden contemplarse sin el arte, y viceversa, el arte requiere que las ciencias sigan avanzando para lograr un verdadero pensamiento crítico y reflexivo de la sociedad que engloba al alumnado.',
      },
      {
        kind: 'quote',
        text: '“Los más grandes científicos son también artistas”',
        author: 'Albert Einstein (1937).',
      },
    ],
  },

  // =========================================================================
  // HOJA 8 (Página 7) — ¿CÓMO APRENDEN LOS NIÑOS EN STEAM?
  // =========================================================================
  {
    sheet: 8,
    pageNum: 7,
    type: 'article',
    left: [
      { kind: 'h1', text: '¿Cómo aprenden los\nniños en STEAM?' },
      {
        kind: 'p',
        parts: [
          'Cuando pensamos en la forma en la que aprenden los niños, lo primero que se nos viene a la cabeza son las infinidades de teorías del aprendizaje que hemos aprendido en la carrera: ',
          { bi: 'constructivismo, conductismo, cognitivismo y muchos -ismos más.' },
          ' Desde el enfoque STEAM, se debe buscar un aprendizaje constructivista, tal y como defiende Ausubel, buscando una aplicación real y una conexión con los aprendizajes previos de los estudiantes.',
        ],
      },
      {
        kind: 'image',
        src: ASSET('p08n_chico_puzzle.png'),
        alt: 'Estudiante conectando piezas de aprendizaje',
        maxHeight: 150,
      },
      {
        kind: 'p',
        parts: [
          'Pero cuando pensamos en cómo aprenden los estudiantes en los proyectos STEAM, se nos vienen a la cabeza numerosas metodologías de aprendizaje, siendo el ',
          { bi: 'aprendizaje basado en proyectos' },
          ' en el que primero pensamos. Se debe destacar que el aprendizaje basado en proyectos es un arma de doble filo, puesto que posee numerosos beneficios, pero aplicado de forma errónea no beneficia el aprendizaje:',
        ],
      },
      {
        kind: 'ul',
        items: [
          {
            lead: 'Positivo:',
            italicLead: true,
            text: 'fomenta la socialización de los estudiantes, permite el pensamiento crítico y facilita la conexión de lo aprendido con el contexto real.',
          },
          {
            lead: 'Negativo:',
            italicLead: true,
            text: 'requiere una mayor planificación y formación por parte del docente y se puede generar desigualdad, provocando que algunos estudiantes no asuman su trabajo.',
          },
        ],
      },
    ],
    right: [
      {
        kind: 'p',
        text: 'Como hemos visto tanto en esta asignatura como en Pensamiento Computacional, el aprendizaje basado en proyectos de forma grupal tiene sus riesgos. En concreto, debido a la baja formación del profesorado, estos suelen plantear actividades o proyectos de forma grupal cuando es innecesario.',
      },
      {
        kind: 'p',
        text: 'A partir de estas ideas, es fundamental que como docentes nos cuestionemos constantemente si el aprendizaje en grupos será beneficioso o perjudicial.',
      },
      {
        kind: 'p',
        parts: [{ bi: '¿Para construir Lego?' }, ' Perjudicial.'],
      },
      {
        kind: 'p',
        parts: [
          {
            bi: '¿Para explorar las consecuencias y reducir el plástico de un solo uso en la escuela?',
          },
          ' Positivo.',
        ],
      },
      {
        kind: 'image',
        src: ASSET('p08n_grupo_mesa.png'),
        alt: 'Trabajo colaborativo en grupo',
        maxHeight: 94,
      },
      { kind: 'h2', text: '¿Qué aspectos técnicos\ntiene el STEAM?' },
      {
        kind: 'p',
        text: 'Cuando hablamos de los elementos técnicos que tiene un proyecto STEAM no hacemos referencia a cada una de las letras o recursos, sino al conjunto de aspectos que determinan el desarrollo del proyecto. Estos elementos mencionados abarcan desde la temporalización hasta la propia evaluación, siendo esencial reconocerlos.',
      },
      {
        kind: 'p',
        parts: [
          'En relación con la ',
          { bi: 'temporalización,' },
          ' esta es uno de los elementos más importantes. La temporalización de un proyecto STEAM no es fija, pero sí que tiene que cumplir una regla de oro para asegurar su éxito en el proceso educativo: ',
          { bi: 'si se tiene que alargar, se alarga.' },
          ' Un proyecto puede tener una duración estimada de 3 semanas, pero si durante su desarrollo observamos que los alumnos aprenden y descubrimos nuevos aspectos, ¿por qué no alargarlo un poco más?',
        ],
      },
    ],
  },

  // =========================================================================
  // HOJA 9 (Página 8) — AGRUPACIONES, EVALUACIÓN Y PENSAMIENTOS STEAM
  // =========================================================================
  {
    sheet: 9,
    pageNum: 8,
    type: 'article',
    left: [
      {
        kind: 'p',
        parts: [
          'Por otro lado, en relación con ',
          { bi: 'las agrupaciones,' },
          ' este aspecto es completamente variable. En concreto, un proyecto STEAM puede tener tanto trabajo individual como colectivo. Sin embargo, el trabajo colectivo debe asegurar un aspecto clave: ',
          { bi: 'todos los estudiantes deben construir aprendizaje de forma conjunta.' },
          ' Si se observa que el aprendizaje conjunto no genera este aspecto, algo se debe cambiar, siendo fundamental hacerlo cuanto antes.',
        ],
      },
      {
        kind: 'p',
        parts: [
          'Si pensamos en ',
          { bi: 'la evaluación,' },
          ' lo que primero se nos viene a la cabeza son los exámenes. Por ello, si se te viene a la cabeza elaborar un examen después de un proyecto STEAM, es mejor que ni intentes elaborar el proyecto. Para asegurar una correcta evaluación, es fundamental que llevemos a cabo una ',
          { bi: 'evaluación formativa,' },
          ' analizando constantemente las necesidades de los estudiantes, para permitir el aprendizaje y la corrección del alumnado.',
        ],
      },
      {
        kind: 'image',
        src: ASSET('p09n_venn.png'),
        alt: 'Diagrama de temporalización, agrupaciones y evaluación formativa',
        maxHeight: 180,
      },
      { kind: 'h2', text: 'Pensamientos STEAM' },
      {
        kind: 'p',
        parts: [
          'A partir de las ideas de cómo plantear un proyecto STEAM, es fundamental que analicemos las diferentes formas en las que los estudiantes abordan y resuelven los retos, ya que constituyen la base para asegurar el éxito del aprendizaje. En concreto, debemos destacar los diferentes ',
          { bi: 'ways of thinking' },
          ' que articulan el pensamiento de cada proyecto:',
        ],
      },
    ],
    right: [
      {
        kind: 'ul',
        items: [
          {
            lead: 'Inquiry-based (indagación):',
            italicLead: true,
            text: 'formulación de preguntas e hipótesis reflexionando sobre las soluciones para construir nuevos retos.',
          },
        ],
      },
      {
        kind: 'image',
        src: ASSET('p09n_icon_inquiry.png'),
        alt: 'Inquiry-based (indagación)',
        maxHeight: 54,
      },
      {
        kind: 'ul',
        items: [
          {
            lead: 'Model-based (modelos):',
            italicLead: true,
            text: 'creación de nuevos modelos para la resolución de problemáticas.',
          },
        ],
      },
      {
        kind: 'image',
        src: ASSET('p09n_icon_model.png'),
        alt: 'Model-based (modelos)',
        maxHeight: 58,
      },
      {
        kind: 'ul',
        items: [
          {
            lead: 'Systems thinking (sistemas):',
            italicLead: true,
            text: 'analizar las conexiones dentro de un conjunto para poder entender y elaborar patrones.',
          },
        ],
      },
      {
        kind: 'image',
        src: ASSET('p09n_icon_systems.png'),
        alt: 'Systems thinking (sistemas)',
        maxHeight: 54,
      },
      {
        kind: 'ul',
        items: [
          {
            lead: 'Design-Based thinking (diseño):',
            italicLead: true,
            text: 'elaborar nuevas soluciones creativas para solucionar problemas reales del alumnado.',
          },
        ],
      },
      {
        kind: 'image',
        src: ASSET('p09n_icon_design.png'),
        alt: 'Design-Based thinking (diseño)',
        maxHeight: 58,
      },
      {
        kind: 'ul',
        items: [
          {
            lead: 'Philosophical thinking (filosófico):',
            italicLead: true,
            text: 'analizar los argumentos de forma crítica para actuar de forma responsable en la sociedad.',
          },
        ],
      },
      {
        kind: 'image',
        src: ASSET('p09n_icon_philosophical.png'),
        alt: 'Philosophical thinking (filosófico)',
        maxHeight: 70,
      },
    ],
  },

  // =========================================================================
  // HOJA 10 (Página 9) — LA PLANTILLA QUE ES UNA BRÚJULA
  // =========================================================================
  {
    sheet: 10,
    pageNum: 9,
    type: 'article',
    left: [
      { kind: 'h1', text: 'La plantilla que es\nuna brújula' },
      {
        kind: 'p',
        parts: [
          'Cuando salimos de la carrera de Educación Primaria o, en su defecto, del máster de formación del profesorado, nos creemos que sabemos elaborar realmente proyectos STEAM. Sin embargo, a lo largo de la sesión de hoy hemos descubierto que realmente no sabemos hacer proyectos STEAM, creamos ',
          { b: 'proyectos purpurina' },
          ' como dice Belén. Estos proyectos comprenden un conjunto de propuestas atractivas para el alumnado, pero estas carecen de fundamento científico y una verdadera aportación STEAM.',
        ],
      },
      {
        kind: 'image',
        src: ASSET('p11_manos_puzzle.png'),
        alt: 'Manos conectando piezas de puzle',
        maxHeight: 106,
      },
      {
        kind: 'p',
        text: 'En esta sesión aprendimos realmente a analizar los proyectos desde una mirada crítica. Para realizarlo correctamente, empleamos una plantilla que nos acompañará siempre en nuestra vida profesional.',
      },
      {
        kind: 'p',
        text: 'En concreto, la plantilla que se empleó nos permite identificar de forma crítica todas las dimensiones STEAM que están en los proyectos. La plantilla sigue una secuencia sencilla de colores, donde el nivel intermedio indica claramente que el proyecto cumple el requisito, pero de forma escasa.',
      },
      {
        kind: 'p',
        text: 'Por ello, para mejorar nuestra práctica educativa es fundamental que borremos gran parte de los elementos que nos han enseñado en el grado. Durante nuestra formación en el grado hemos aprendido a rellenar las programaciones didácticas de las asignaturas sin cuestionarnos realmente si los estudiantes aprenderán correctamente. En concreto, hemos aprendido a rellenar tablas sin un verdadero fundamento pedagógico, con el fin de elaborar actividades innovadoras dentro del marco',
      },
    ],
    right: [
      {
        kind: 'p',
        text: 'educativo. Trabajar realmente de forma STEAM implica asumir que es necesario menos purpurina y más fundamento científico.',
      },
      { kind: 'h2', text: '¿Cómo se usa la\nplantilla?' },
      {
        kind: 'p',
        text: 'Emplear esta plantilla de primeras parece mucho más complejo de lo que es realmente. Su uso como brújula educativa se basa principalmente en estructurar el trabajo en 5 grandes bloques:',
      },
      {
        kind: 'ul',
        items: [
          { lead: 'Objetivos:', text: 'analiza si el proyecto es transferible al contexto del alumnado.' },
          { lead: 'Disciplinas STEAM:', text: 'identifica si trabaja las diferentes letras de STEAM.' },
          { lead: 'Actividades:', text: 'estudia la correcta progresión y adecuación de las actividades en el proceso de aprendizaje.' },
          { lead: 'Planificación:', text: 'analiza el papel del docente como guía en el aprendizaje.' },
          { lead: 'Organización:', text: 'estudia la adecuación del proyecto según el contexto del aula y del alumnado.' },
        ],
      },
      {
        kind: 'p',
        text: 'De todos estos ítems, el más complejo de entender, bajo mi perspectiva, es el primero de todos. No obstante, a pesar de su complejidad, es el más importante de todos, puesto que nos permite entender la forma en la que piensan y actúan los estudiantes a la hora de realizar el proyecto.',
      },
      {
        kind: 'p',
        parts: [
          'Si se tuviese que realizar una crítica de esta misma plantilla, sería su dificultad de uso si careces de los conocimientos adecuados. Por ello, una forma de ',
          { b: 'mejorar esta plantilla' },
          ' es introducir una explicación de los “Ways of Thinking”, permitiendo a cualquier docente analizar su proyecto.',
        ],
      },
      {
        kind: 'image',
        src: ASSET('p11_sello_check.png'),
        alt: 'Sello de verificación',
        maxHeight: 96,
      },
    ],
  },

  // =========================================================================
  // HOJA 11 (Página 10) — DEL DALTONISMO A LA ALIMENTACIÓN
  // =========================================================================
  {
    sheet: 11,
    pageNum: 10,
    type: 'article',
    left: [
      { kind: 'h1', text: 'Del daltonismo a la\nalimentación' },
      {
        kind: 'p',
        parts: [
          'Para poner en práctica esta brújula pedagógica, se nos solicitó analizar una serie de proyectos educativos que presumen de ser proyectos STEAM. En concreto, nuestro grupo analizó los proyectos de ',
          { bi: 'Colors' },
          ' y ',
          { bi: 'Alimentación.' },
        ],
      },
      {
        kind: 'p',
        text: 'Debido al gran volumen de páginas de algunos proyectos, se pusieron en práctica las técnicas Scrum que aprendimos en Pensamiento Computacional. No obstante, estas no se pusieron en marcha de primeras, puesto que nunca habíamos trabajado de dicha forma. Tras la aplicación del Scrum, la investigación y el análisis se aceleraron, demostrando su eficacia para actividades laboriosas y complejas, no para actividades sencillas como construir un Lego.',
      },
      {
        kind: 'p',
        text: 'De primeras, todos los integrantes de todos los grupos identificaron sus respectivos proyectos como proyectos maravillosos, donde de primeras veíamos todos los elementos STEAM. Sin embargo, al emplear profundamente la plantilla, fuimos descubriendo progresivamente que no son tan STEAM como nos hacen creer. En concreto, durante el análisis se generaron diferentes discusiones enriquecedoras, puesto que cada uno aportaba su propia perspectiva. Estas discusiones permitieron realizar un análisis más exhaustivo, generando una evaluación más crítica.',
      },
      {
        kind: 'image',
        src: ASSET('p12_oso_gato.png'),
        alt: 'Evaluación crítica: sí y no',
        maxHeight: 130,
      },
    ],
    right: [
      {
        kind: 'p',
        parts: [
          'Al aplicar correctamente los criterios de la rúbrica, llegamos a la conclusión de que nos encontramos ante dos polos completamente opuestos: la excelencia STEAM de ',
          { bi: 'Colors' },
          ' y el reducido STEAM de ',
          { bi: 'Alimentación.' },
        ],
      },
      {
        kind: 'p',
        text: 'El proyecto relacionado con el daltonismo demostró ser un claro ejemplo STEAM, puesto que movilizaba una necesidad social (la situación de las personas con daltonismo) y la conexión con diversas áreas, desde las Matemáticas hasta el Arte con la reinterpretación de obras con el daltonismo.',
      },
      {
        kind: 'image',
        src: ASSET('p12_ishihara.png'),
        alt: 'Test visual de daltonismo',
        maxHeight: 126,
      },
      {
        kind: 'p',
        parts: [
          'Por el contrario, el proyecto relacionado con la alimentación, a pesar de conectar diversas áreas, carecía de una de las más importantes para considerarse realmente STEAM: ',
          { bi: 'las artes.' },
          ' A pesar de que los alumnos analicen los alimentos, elaboren menús o identifiquen los diferentes nutrientes, no se presenta un contexto motivador para el alumnado, pudiéndose realizar este mismo proyecto como una unidad aislada del área de Ciencias de la Naturaleza.',
        ],
      },
      {
        kind: 'image',
        src: ASSET('p12_comida.png'),
        alt: 'Plato de alimentos saludables',
        maxHeight: 108,
      },
      {
        kind: 'p',
        text: 'En definitiva, incorporar esta plantilla como una brújula educativa permitirá el desarrollo y mejora de proyectos de forma crítica, permitiendo a los estudiantes que piensen, se cuestionen y creen conocimiento que les sea útil en su día a día.',
      },
    ],
  },

  // =========================================================================
  // HOJA 12 (Página 11) — STEAM Y CIENCIAS, CIENCIAS Y STEAM
  // =========================================================================
  {
    sheet: 12,
    pageNum: 11,
    type: 'article',
    left: [
      { kind: 'h1', text: 'STEAM y ciencias,\nciencias y STEAM' },
      {
        kind: 'p',
        text: 'Como hemos estado viendo estos días, el término STEAM no es algo reciente. En concreto, parte de la necesidad de cambiar la sociedad debido a los avances tecnológicos. Sin embargo, el concepto proyecto STEAM sí que es relativamente reciente.',
      },
      {
        kind: 'p',
        parts: [
          'Analizando la bibliometría sobre los proyectos STEAM, podemos observar que su tratamiento y desarrollo es algo novedoso en el aula. En concreto, la profesora Sonia nos mostró una serie de artículos que mencionan la evolución STEM y STEAM, llegándose a la misma conclusión: ',
          { bi: 'todavía tenemos mucho que hacer.' },
        ],
      },
      {
        kind: 'image',
        src: ASSET('p13_estudiando.png'),
        alt: 'Estudiante investigando',
        maxHeight: 158,
      },
      {
        kind: 'p',
        text: 'Este conjunto de sesiones de carácter experimental tuvo una conexión directa con todos los estudiantes de la rama de experimentales. En concreto, las sesiones permitieron descubrir la necesidad de educar a la sociedad en ciencias. Este aspecto conecta directamente con lo trabajado en la asignatura de Alfabetización Científica de Ángel Ezquerra, puesto que se trabajó la importancia de tener una sociedad alfabetizada en las ciencias.',
      },
      {
        kind: 'p',
        text: 'Una sociedad que tenga una alta alfabetización científica es fundamental, puesto que no caería en los bulos desinformativos. Sin embargo, las personas',
      },
    ],
    right: [
      {
        kind: 'p',
        text: 'que desconfían de la ciencia o transmiten los bulos son individuos cuya alfabetización es nula.',
      },
      {
        kind: 'image',
        src: ASSET('p13_isla.png'),
        alt: 'Tierra y medio natural',
        maxHeight: 80,
      },
      { kind: 'h2', text: '¿Cómo educamos\nen ciencias?' },
      {
        kind: 'p',
        text: 'Para educar en ciencias no es necesario elaborar proyectos sumamente elaborados, sino plantear actividades que permitan a los estudiantes reflexionar sobre el medio que les rodea.',
      },
      {
        kind: 'p',
        parts: [
          'En relación con los proyectos STEAM y las ciencias, debemos destacar que esta es una de las áreas que más conexión tiene. En concreto, se pueden plantear infinidades de proyectos STEAM que partan de cuestiones científicas: ',
          { bi: 'cuerpo humano, medio ambiente, contaminación u otros aspectos de interés.' },
          ' Sin embargo, lo difícil de plantear proyectos STEAM es la vinculación de las ciencias con el resto de áreas, destacando el arte, la eterna olvidada, dando prioridad a los proyectos STEM.',
        ],
      },
      {
        kind: 'p',
        parts: [
          'Como hemos aprendido a lo largo de estas sesiones de ciencias, el término de STEAM es raramente empleado de forma correcta, siendo algo completamente innovador y complejo de aplicar correctamente. En concreto, el análisis bibliométrico sobre las ciencias demuestra que este término está comenzando. En concreto, a mediados de los años 2010, se pudo observar un crecimiento del término STEAM, originándose un ',
          { bi: 'boom.' },
        ],
      },
      {
        kind: 'image',
        src: ASSET('p13_boom.png'),
        alt: 'BOOM',
        maxHeight: 92,
      },
    ],
  },

  // =========================================================================
  // HOJA 13 (Página 12) — MINERVA Y SARASVATI · EPIDEMICS
  // =========================================================================
  {
    sheet: 13,
    pageNum: 12,
    type: 'article',
    left: [
      { kind: 'h1', text: 'Minerva y Sarasvati' },
      {
        kind: 'p',
        parts: [
          'A lo largo de la segunda sesión de los contenidos relacionados con ciencias estuvimos analizando los proyectos expuestos por ',
          { b: 'Minerva y Sarasvati.' },
          ' Tener la posibilidad de estos recursos ofrece una gran oportunidad de aprendizaje, sobre todo puesto que permiten movilizar todas las capacidades de los estudiantes.',
        ],
      },
      {
        kind: 'p',
        text: 'Estos proyectos recopilados en su página web presentan una metodología educativa basada en proyectos (ABP). Estos proyectos destacan por movilizar todas las capacidades de los estudiantes, movilizando una gran cantidad de contenidos y áreas de conocimiento.',
      },
      {
        kind: 'p',
        text: 'Sin embargo, si tomamos como base la formación de los estudiantes del máster, todos estos proyectos son difíciles de aplicar, puesto que somos docentes de Educación Primaria en su mayoría, habiendo dos docentes de Educación Secundaria (Química y Matemáticas).',
      },
      {
        kind: 'p',
        text: 'No obstante, a pesar de la alta dificultad de los proyectos, estos trabajados correctamente pueden aplicarse en las aulas de Educación Primaria, únicamente en los cursos más amplios, destacando sexto con un correcto andamiaje.',
      },
      {
        kind: 'image',
        src: ASSET('p14_escalera.png'),
        alt: 'Andamiaje y superación de retos',
        maxHeight: 96,
      },
      { kind: 'h2', text: 'Epidemics' },
      {
        kind: 'p',
        parts: [
          'Uno de los proyectos que más nos llamó la atención fue el de ',
          { bi: 'Epidemics.' },
          ' Este proyecto tiene una gran conexión para sensibilizar a la población sobre las epidemias y las enfermedades, destacando su importancia cuando hubo la crisis del COVID-19 en el mundo.',
        ],
      },
    ],
    right: [
      {
        kind: 'image',
        src: ASSET('p14_epidemics.png'),
        alt: 'Ilustración sobre epidemias y salud',
        maxHeight: 122,
      },
      {
        kind: 'p',
        text: 'El objetivo principal de este proyecto es conocer cómo se expanden las epidemias y la importancia de la medicina a nivel mundial. En concreto, los estudiantes analizan y estudian cómo actúan las epidemias y cómo se expanden. Por ello, este proyecto es fundamental no solo a nivel escolar y académico, sino a nivel cultural de la sociedad, evitando la extensión de bulos sobre las vacunas (como estudiamos con Ángel Ezquerra).',
      },
      {
        kind: 'p',
        text: 'Sin embargo, este proyecto en un aula de Educación Primaria es imposible debido a su magnitud, siendo necesario realizar numerosas adaptaciones para poder aplicarse correctamente. Por ello, para aplicar este proyecto planteamos las siguientes recomendaciones:',
      },
      {
        kind: 'ul',
        items: [
          {
            lead: 'Adaptación de la hoja de cálculo:',
            italicLead: true,
            text: 'introducir la programación de la evolución de la enfermedad a través de Scratch en vez de hojas Excel.',
          },
          {
            lead: 'Reducción del vocabulario:',
            italicLead: true,
            text: 'reducir el vocabulario de las enfermedades a términos clave: infección, cura y mortalidad, evitando términos complejos.',
          },
          {
            lead: 'Introducción de debates y reflexiones:',
            italicLead: true,
            text: 'que permitan a los estudiantes ser conscientes de las enfermedades mundiales.',
          },
          {
            lead: 'Aplicación real:',
            italicLead: true,
            text: 'transmisión de la información a través de los canales del centro educativo.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // HOJA 14 (Página 13) — LAS CIENCIAS SOCIALES SON CIENCIAS
  // =========================================================================
  {
    sheet: 14,
    pageNum: 13,
    type: 'article',
    left: [
      { kind: 'h1', text: 'Las ciencias sociales\nson ciencias' },
      {
        kind: 'p',
        text: '¿Cuántas veces hemos escuchado que las ciencias sociales no son ciencias? Muchas, siendo una de las frases más repetidas en los debates sobre las ciencias en la educación.',
      },
      {
        kind: 'p',
        parts: [
          'El argumento principal que hemos escuchado para defender esta postura es que las ciencias sociales no emplean algo que usan el resto de ciencias: ',
          { bi: 'el método científico.' },
          ' Esta afirmación es completamente falsa, siendo una simplificación máxima de lo que defienden e investigan las ciencias sociales.',
        ],
      },
      {
        kind: 'image',
        src: ASSET('p15_grabado.jpg'),
        alt: 'Grabado histórico y ciencias sociales',
        maxHeight: 145,
        framed: true,
      },
      {
        kind: 'p',
        text: 'A pesar de que muchas personas defiendan a capa y espada que las ciencias sociales no son ciencias, en los proyectos STEAM son uno de los motores principales de todos los proyectos que se proponen.',
      },
      {
        kind: 'p',
        text: 'A través de las ciencias sociales perseguimos el componente humano y social de los proyectos, permitiendo enfocar las investigaciones y actividades del alumnado para favorecer y mejorar el ambiente en el que viven.',
      },
      {
        kind: 'p',
        parts: [
          'En concreto, las ciencias sociales permiten elaborar proyectos que conecten con los estudiantes, dándoles una perspectiva real y atractiva para su contexto diario. Sin embargo, ¿cómo conseguimos crear proyectos interesantes para el alumnado? La respuesta es sencilla: ',
          { bi: 'pensando en la forma de los árboles.' },
        ],
      },
    ],
    right: [
      {
        kind: 'image',
        src: ASSET('p15_arbol_esquema.png'),
        alt: 'Esquema del árbol de problemas: Causa, Problema, Efectos',
        maxHeight: 138,
      },
      { kind: 'h2', text: 'El árbol de los\nproblemas' },
      {
        kind: 'p',
        text: 'Como futuros docentes STEAM, si queremos elaborar un proyecto transdisciplinar, debemos pensar en los tres elementos principales que tienen los árboles:',
      },
      {
        kind: 'ul',
        items: [
          { lead: 'Raíces:', text: 'causas del problema.', italicLead: true },
          { lead: 'Tronco:', text: 'problema que afecta al alumnado.', italicLead: true },
          { lead: 'Copa:', text: 'consecuencias que genera dicho problema en el alumnado.', italicLead: true },
        ],
      },
      {
        kind: 'image',
        src: ASSET('p15_arbol_foto.jpg'),
        alt: 'Ficha trabajada del árbol de problemas',
        maxHeight: 295,
        framed: true,
      },
    ],
  },

  // =========================================================================
  // HOJA 15 (Página 14) — EL ÁRBOL CURRICULAR
  // =========================================================================
  {
    sheet: 15,
    pageNum: 14,
    type: 'article',
    left: [
      {
        kind: 'p',
        text: '¿Y cómo podemos entender los problemas y la metáfora del árbol? La respuesta es más sencilla de lo que parece si pensamos en el cuidado de las plantas.',
      },
      {
        kind: 'image',
        src: ASSET('p16_arbol_personaje.png'),
        alt: 'Metáfora del árbol',
        maxHeight: 118,
      },
      {
        kind: 'p',
        text: 'Si podamos las ramas del árbol, estas volverán a crecer, floreciendo nuevamente el problema en el árbol. Sin embargo, si quitamos las raíces, evitaremos que el árbol vuelva a crecer.',
      },
      {
        kind: 'p',
        text: 'Esta metáfora se puede conectar directamente con los problemas. Si nos centramos en eliminar las consecuencias, las ramas, el problema sigue estando, generándose nuevos problemas. Sin embargo, si eliminamos o cambiamos el origen del problema, las raíces, evitaremos que este pueda seguir desarrollándose.',
      },
      {
        kind: 'p',
        parts: [
          'Esta misma metáfora puede conectarse y asimilarse con el famoso iceberg. Los problemas, tanto en los proyectos como en lo social, son como los icebergs: ',
          { i: 'las consecuencias son la punta del iceberg, pero las causas que las mantienen a flote se ocultan bajo el agua, bajo nuestra vista.' },
        ],
      },
      {
        kind: 'image',
        src: ASSET('p16_iceberg.png'),
        alt: 'Iceberg: Consecuencias y Causas',
        maxHeight: 168,
        framed: true,
      },
    ],
    right: [
      {
        kind: 'p',
        text: 'Por ello, siempre que veamos o planteemos un problema, debemos ser conscientes de que no solo existen las consecuencias (ramas o punta), sino que estas se mantienen y se sustentan sobre las causas (raíces y la base).',
      },
      { kind: 'h2', text: 'El árbol curricular' },
      {
        kind: 'p',
        text: 'Siguiendo con la metáfora de los árboles y los proyectos STEAM/STEM, estos deben seguir una forma similar.',
      },
      {
        kind: 'p',
        text: 'En concreto, los proyectos STEAM deben presentarse de forma caótica, conectándose todos los elementos curriculares entre sí, aunque sean de diferentes áreas. Esta característica es la que nos permite elaborar e identificar un proyecto transdisciplinar, de forma que todos los aspectos estén relacionados.',
      },
      {
        kind: 'image',
        src: ASSET('p16_pizarra.jpg'),
        alt: 'Pizarra con conexiones del árbol curricular',
        maxHeight: 162,
        framed: true,
      },
      {
        kind: 'p',
        text: 'Como podemos observar, en esta imagen predomina el caos y las líneas. No obstante, estas líneas no se presentan al azar, sino que están todas relacionadas y razonadas entre sí.',
      },
      {
        kind: 'p',
        text: 'Como futuros docentes STEAM, todos nuestros proyectos deben seguir este mismo caos de líneas. Sin este caos, sin estas conexiones, no estaríamos ante un proyecto transdisciplinar, estaríamos ante un proyecto de purpurina y colores, tal y como dice nuestra profesora Belén Palop.',
      },
    ],
  },

  // =========================================================================
  // HOJA 16 (Página 15) — LA PURPURINA DEL STEAM
  // =========================================================================
  {
    sheet: 16,
    pageNum: 15,
    type: 'article',
    left: [
      { kind: 'h1', text: 'La purpurina del\nSTEAM' },
      {
        kind: 'p',
        text: 'Muchos colegios se llenan la boca cuando hablan de que su centro realiza proyectos STEAM, pero... ¿esto es verdad?',
      },
      {
        kind: 'p',
        text: 'Los proyectos STEAM movilizan todas las capacidades de los estudiantes involucrando diferentes áreas de forma conjunta. Es decir, que si una de las áreas o letras de STEAM desaparece, el proyecto STEAM carece de sentido y se hunde. Es por esto que los proyectos STEAM que vemos en redes sociales de centros son de todo menos proyectos STEAM, son proyectos purpurina.',
      },
      {
        kind: 'p',
        text: 'Cuando hablamos de proyectos STEAM, debemos destacar que todas las letras deben estar participando constantemente. En concreto, nunca sabremos si estamos ante la A, la E, o cualquier otra letra... porque esto es STEAM, trabajar de forma transdisciplinar.',
      },
      {
        kind: 'image',
        src: ASSET('p17_estrella.png'),
        alt: 'Conexión transdisciplinar de colores',
        maxHeight: 126,
      },
      {
        kind: 'p',
        parts: [
          'Siguiendo con el término ',
          { bi: '“proyecto de purpurina”,' },
          ' debemos destacar que nuestra labor es identificar estos proyectos y cambiarlos completamente, o incluso eliminarlos de la faz educativa, evitando que crezca el monstruo de purpurina.',
        ],
      },
      {
        kind: 'p',
        parts: [
          'Muchas veces, cuando se presenta un proyecto STEAM, este entra primero por los ojos: “Los alumnos crearán hologramas como en la película Star Wars”. Tú como profesor lo lees y piensas: hologramas, matemáticas, artes, tabletas... claramente es un proyecto STEAM. ',
          { b: '¡Pues no! Esto es purpurina allá donde lo veas.' },
        ],
      },
    ],
    right: [
      {
        kind: 'image',
        src: ASSET('p17_starwars.jpg'),
        alt: 'Escena holograma Star Wars',
        maxHeight: 132,
        framed: true,
      },
      {
        kind: 'p',
        parts: [
          'Esta famosa escena y frase identifican claramente la preocupación de los verdaderos docentes STEAM: ',
          { bi: '“Ayúdame STEAM. Eres mi única esperanza”.' },
        ],
      },
      {
        kind: 'p',
        text: 'Como bien hemos aprendido, todas las letras tienen que estar relacionadas. Un novel de los proyectos STEAM diría: “Sí, claramente están todas las letras del STEAM”. Pero esto no es verdad, la letra A presenta muchas lagunas.',
      },
      {
        kind: 'p',
        text: 'La A de los proyectos STEAM no se centra únicamente en pintar o en dibujar, porque la A permite a los estudiantes la reflexión del proyecto, la innovación, la búsqueda de nuevas respuestas o medios. En este proyecto, ¿la A se presenta de alguna otra forma?',
      },
      {
        kind: 'image',
        src: ASSET('p17_no.png'),
        alt: 'No',
        maxHeight: 92,
      },
      {
        kind: 'p',
        text: '¿Habría otras formas para darle un mayor sentido a la letra ignorada? Sí, de eso trata un proyecto STEAM, de buscarle un sentido práctico y conectado con la propia realidad de los estudiantes. Este proyecto STEAM tiene una gran ventaja y una gran oportunidad para convertirse en un verdadero proyecto.',
      },
      {
        kind: 'p',
        text: 'La actividad final, el holograma, queda aislada para un momento puntual, para mostrar qué se ha hecho. Pero lo importante del STEAM es buscarle un uso real, teniendo infinidades de aplicaciones:',
      },
    ],
  },

  // =========================================================================
  // HOJA 17 (Página 16) — TRANSFORMAR LA PURPURINA
  // =========================================================================
  {
    sheet: 17,
    pageNum: 16,
    type: 'article',
    left: [
      { kind: 'h3', text: '1. Animación literaria' },
      {
        kind: 'p',
        text: 'Si la finalidad del proyecto es elaborar un holograma, podríamos darle un sentido narrativo. La película Star Wars emplea los hologramas para contar historias, siendo la base que se podría emplear para este proyecto en el Día del Libro.',
      },
      {
        kind: 'p',
        text: 'A través de este proyecto, los estudiantes podrán representar famosas historias a los niños más pequeños de Educación Infantil, incluso cumpliendo el marco del Diseño Universal para el Aprendizaje.',
      },
      { kind: 'h3', text: '2. Museo holográfico del cuerpo humano' },
      {
        kind: 'p',
        text: 'A través de los hologramas, los estudiantes podrán crear su propio museo sobre las diferentes partes del cuerpo humano. Este aspecto se podría complementar con el uso de audios explicativos creados por los estudiantes, explicando y narrando los huesos, músculos u órganos del cuerpo humano.',
      },
      { kind: 'h3', text: '3. Geometría 3D holográfica' },
      {
        kind: 'p',
        text: 'Uno de los contenidos que más se atragantan al alumnado de Educación Primaria y Educación Secundaria son los cuerpos geométricos, destacando los cuerpos de revolución.',
      },
      {
        kind: 'p',
        text: 'A través de los hologramas, los estudiantes deberán poner en práctica lo aprendido en las sesiones de Matemáticas, aplicando los fundamentos teóricos.',
      },
      { kind: 'h2', text: 'Transformar la purpurina' },
      {
        kind: 'p',
        text: 'Como hemos visto, un proyecto de purpurina y colores puede transformarse claramente en un verdadero proyecto STEAM. Para lograr esta hazaña se debe aplicar lo aprendido a lo largo de todo el máster, destacando la sesión del árbol curricular.',
      },
      {
        kind: 'p',
        text: 'Los proyectos STEAM deben ser iguales a los árboles que trabajamos: un conjunto de líneas',
      },
    ],
    right: [
      {
        kind: 'p',
        text: 'donde todas ellas están relacionadas entre sí. Así son los verdaderos proyectos STEAM, la unión y transdisciplinariedad de áreas, dependiendo todas de todas.',
      },
      {
        kind: 'p',
        text: 'Para poder crear un verdadero proyecto, lo suyo no es partir de lo que hemos aprendido en la carrera: el producto final. Este elemento debe ser nuestro complemento, puesto que no debemos pensar en qué van a hacer, sino cómo van a hacerlo y cómo van a llegar a ello.',
      },
      {
        kind: 'p',
        text: 'Muchos proyectos STEAM presentan una conexión directa con la situación y contexto del alumnado. Por ejemplo, crear una bufanda a una jirafa que está resfriada… Sí, como habéis leído, crear una bufanda para una jirafa resfriada.',
      },
      {
        kind: 'p',
        text: 'Aunque parezca mentira, este proyecto conecta realmente con los estudiantes más pequeños. ¿Quién a su edad no querría ayudar a una jirafa? Esta es la esencia de un proyecto STEAM: no se tiene que crear un superproyecto, sino conectarlo con su contexto y darle un sentido didáctico.',
      },
      {
        kind: 'image',
        src: ASSET('p18_jirafa.png'),
        alt: 'Jirafa con bufanda',
        maxHeight: 195,
      },
    ],
  },

  // =========================================================================
  // HOJA 18 (Página 17) — LOS DOCENTES EN HUELGA
  // =========================================================================
  {
    sheet: 18,
    pageNum: 17,
    type: 'article',
    left: [
      { kind: 'h1', text: 'Los docentes en\nhuelga' },
      {
        kind: 'p',
        text: 'Hoy es un día importante en la historia educativa de los estudiantes y en la vida laboral del profesorado. La huelga educativa no solo es un parón de la actividad escolar, es una jornada que persigue impactar y paralizar a la sociedad.',
      },
      {
        kind: 'p',
        text: 'Tanto en la universidad como en nuestras planificaciones, elaboramos actividades bajo un mundo ideal, donde todos los estudiantes atienden, donde los recursos no escasean y donde el alumnado es normotipo. Pero esto no es real, es un mundo imaginario que nos creamos los docentes a la hora de planificar las actividades.',
      },
      {
        kind: 'callout',
        text: 'LA INNOVACIÓN EDUCATIVA NO OCURRE EN EL VACÍO.',
      },
      {
        kind: 'image',
        src: ASSET('p19_escritorio.png'),
        alt: 'Sobrecarga burocrática docente',
        maxHeight: 102,
      },
      {
        kind: 'p',
        text: 'Ningún proyecto STEAM que pensamos y trabajamos ocurre y tiene éxito de forma aislada si no se tienen los recursos y medios disponibles para su planificación.',
      },
      {
        kind: 'p',
        text: 'Como docentes STEAM, nuestra labor y objetivo es conseguir que nuestros estudiantes sean conscientes y actúen en la situación que les rodea y les afecta día a día, trabajando poco a poco para mejorar progresivamente el medio en el que viven.',
      },
      {
        kind: 'p',
        text: 'Sin embargo, debido a la excesiva carga burocrática del profesorado, la falta de recursos y la gran variedad de alumnado que se posee en el aula provocan que las actividades y proyectos STEAM se vean rechazados o ignorados por el profesorado.',
      },
    ],
    right: [
      {
        kind: 'p',
        text: 'Por ello, esta reflexión del porfolio se presenta como medio para visualizar la situación del sistema educativo español. Esta reflexión tiene el objetivo principal de unir la innovación educativa con las reivindicaciones del profesorado.',
      },
      {
        kind: 'image',
        src: ASSET('p19_ods4.png'),
        alt: 'ODS 4 Quality Education',
        maxHeight: 142,
      },
      {
        kind: 'p',
        text: 'Añadido a esto, los últimos informes PISA (dañinos para casi todos los países del mundo) demuestran que el nivel académico de los estudiantes ha bajado en gran medida.',
      },
      {
        kind: 'p',
        text: 'La solución de estos resultados desastrosos está en nuestras manos. Sin embargo, la realidad de las aulas que enfrentamos hoy en día impide mejorar estos resultados.',
      },
      {
        kind: 'p',
        parts: [
          'Por ello, los docentes de la educación pública reivindicamos la mejora de la situación educativa. En concreto, se quiere mejorar las condiciones en las que aprende nuestro alumnado, fomentando así una ',
          { b: 'educación pública, lúdica, activa y de calidad.' },
        ],
      },
      {
        kind: 'p',
        text: 'Esta situación no va por nosotros, los docentes, esto va por nuestro alumnado. Los docentes quieren enseñar y quieren que los alumnos aprendan de forma activa, pero sin recursos, sin tiempos y con aulas desbordadas, la innovación educativa queda expuesta como un mito.',
      },
      {
        kind: 'image',
        src: ASSET('p19_colegio.png'),
        alt: 'Escuela pública',
        maxHeight: 86,
      },
    ],
  },

  // =========================================================================
  // HOJA 19 (Página 18) — PROYECTOS STEAM, NO PROYECTOS FRANKENSTEIN
  // =========================================================================
  {
    sheet: 19,
    pageNum: 18,
    type: 'article',
    left: [
      { kind: 'h1', text: 'Proyectos STEAM, no\nproyectos Frankenstein' },
      {
        kind: 'p',
        text: 'Muchas veces, para desarrollar y entender qué son los proyectos STEAM, lo suyo es llevarlo al extremo más radical de lo absurdo.',
      },
      {
        kind: 'p',
        text: 'Plantearnos proyectos STEAM desde la nada puede ser una actividad considerada de deporte de riesgo.',
      },
      {
        kind: 'ul',
        items: [
          { text: '¿Qué hago?' },
          { text: '¿Qué aprenden mis alumnos?' },
          { text: '¿Cuál será mi hilo conductor?' },
          { text: 'Y mil preguntas más.' },
        ],
      },
      {
        kind: 'p',
        text: 'Por ello, en esta sesión descubrimos que llevar al extremo de lo absurdo nos puede ayudar a romper el hielo para crear proyectos con más profesionales.',
      },
      {
        kind: 'image',
        src: ASSET('p20_astronauta.png'),
        alt: 'Imaginación y creatividad STEAM',
        maxHeight: 112,
      },
      {
        kind: 'p',
        parts: [
          'A primera vista, el juego parece una simple lluvia de ideas que tendrías con tus amigos un día cualquiera. Sin embargo, esta lluvia de ideas tiene una finalidad muy importante: ',
          { b: 'volar la imaginación y conectar elementos que parecen aislados.' },
        ],
      },
      {
        kind: 'p',
        text: 'En la lluvia de ideas, todas las opiniones son válidas, no hay una superior a otra u otra que sea imposible. Con la participación conjunta y debate de ideas, todas las ideas pueden conectarse, permitiendo el desarrollo de proyectos innovadores y entretenidos para el alumnado.',
      },
      {
        kind: 'p',
        text: 'Lo más importante de esta actividad es transferir lo creado al aula. A pesar de ser ideas completamente locas, muchas de ellas pueden llevarse al aula, siempre y cuando apoyemos los pies en el suelo.',
      },
    ],
    right: [
      {
        kind: 'p',
        parts: [
          'Si pudiésemos resumir esta actividad en una idea clave, sería: ',
          { bi: 'no juntamos cosas, conectamos ideas.' },
        ],
      },
      { kind: 'h2', text: 'Frankenstein no,\nengranajes sí' },
      {
        kind: 'p',
        text: 'Bien, ahora mismo tenemos cientos de ideas en mente para desarrollar nuestros proyectos STEAM, tenemos que conectarlas. ¿Cómo lo hacemos sin crear un Frankenstein?',
      },
      {
        kind: 'image',
        src: ASSET('p20_frankenstein.png'),
        alt: 'Proyecto Frankenstein',
        maxHeight: 146,
      },
      {
        kind: 'p',
        text: 'Muchos proyectos STEAM que vemos en redes sociales, colegios e incluso en la universidad siguen la forma de la criatura de Mary Shelley: un poquito de Matemáticas por aquí, tablets para que hagan cosas de tecnología y pintar, claramente tienen que pintar algo para que sea STEAM.',
      },
      {
        kind: 'p',
        text: 'Si les damos un proyecto así a nuestros profesores del máster, lo primero que harían es vomitar, y lo segundo es expulsarnos del propio máster. Esto no es un proyecto STEAM, es un proyecto de purpurina y colores que solo es llamativo para redes sociales. Un proyecto STEAM es aquel donde todos los elementos deben estar conectados entre sí, de modo que si falla uno, falla el proyecto, como un reloj suizo.',
      },
      {
        kind: 'image',
        src: ASSET('p20_engranajes.png'),
        alt: 'Engranajes conectados como un reloj suizo',
        maxHeight: 92,
      },
    ],
  },

  // =========================================================================
  // HOJA 20 (Página 19) — PROYECTOS «STEAM» VS PROYECTOS STEAM
  // =========================================================================
  {
    sheet: 20,
    pageNum: 19,
    type: 'article',
    left: [
      {
        kind: 'p',
        text: 'Esta es la estructura que deben seguir los proyectos STEAM, fomentando no solo la transdisciplinariedad, sino la conexión constante y la transferencia directa al día a día.',
      },
      {
        kind: 'p',
        text: 'Por ello, como cuasiprofesionales de proyectos STEAM, debemos analizar aquellas iniciativas que observemos, buscando todos los aspectos negativos, que lo más probable es que sean muchos.',
      },
      {
        kind: 'p',
        text: 'Criticar los proyectos y buscar puntos de mejora debe ser nuestra labor principal, buscando transformar los proyectos de purpurina y colores en proyectos puramente STEAM y formadores para el alumnado.',
      },
      {
        kind: 'versus-pair',
        top: { image: ASSET('p21_no_purpurina.png'), label: 'Proyectos\n“STEAM”' },
        bottom: { image: ASSET('p21_puzzle.png'), label: 'Proyectos\nSTEAM' },
      },
    ],
    right: [],
  },

  // =========================================================================
  // HOJA 21 (Página 20) — HABLEMOS DE LA A DE STEAM · VIVIR SIN ARTE
  // =========================================================================
  {
    sheet: 21,
    pageNum: 20,
    type: 'article',
    left: [
      { kind: 'h1', text: 'Hablemos de la\nA de STEAM' },
      {
        kind: 'p',
        text: 'Hoy hablaremos un poco de la A de STEAM. Sin embargo, vamos a realizar un análisis completamente diferente a lo que estamos acostumbrados en este máster.',
      },
      {
        kind: 'p',
        text: 'Como ya sabemos, la letra A hace referencia a los aspectos artísticos. Dentro de los proyectos STEAM, esta letra no solo hace referencia al momento de pintar, dibujar o crear, sino a impulsar las capacidades emocionales y expresivas de los estudiantes.',
      },
      {
        kind: 'p',
        text: 'El arte es una faceta que nos diferencia claramente del comportamiento animal, incluso de las crecientes inteligencias artificiales. Los seres humanos somos capaces de expresar ideas a través del arte, empleando diversos recursos como medio para transmitir la información.',
      },
      {
        kind: 'image',
        src: ASSET('p22_manualidades.png'),
        alt: 'Estudiantes creando a través del arte',
        maxHeight: 122,
      },
      {
        kind: 'p',
        parts: [
          'Crear algo a partir de la nada no es un proceso fácil. Los humanos, al crear algo, transmitimos todas nuestras emociones al producto. Este aspecto es algo que nos diferencia claramente de lo artificial: ',
          { b: 'la capacidad de transferir las emociones al arte.' },
          ' Si elaboramos o intentamos crear algo a través de nuestras emociones, observamos que estas se manifiestan, transformando y dando nuevas visiones a lo creado. En cambio, las inteligencias artificiales son incapaces de realizar algo similar, imitando nuestra forma, pero nunca llegando a lograrlo.',
        ],
      },
      {
        kind: 'p',
        text: 'Es por ello que el arte debe ser algo que siempre tiene que estar presente en el aula,',
      },
    ],
    right: [
      {
        kind: 'p',
        text: 'desde la creación de una obra hasta la búsqueda de soluciones innovadoras.',
      },
      { kind: 'h2', text: 'Vivir sin arte' },
      {
        kind: 'p',
        text: 'Por desgracia, en la sociedad que vivimos actualmente, las facetas relacionadas con las artes son rechazadas o son ignoradas. Esto mismo puede observarse cuando los estudiantes de Bachillerato deciden cursar estudios artísticos:',
      },
      {
        kind: 'p',
        parts: [{ bi: '“Pero si Bellas Artes no sirve para nada”.' }],
      },
      {
        kind: 'p',
        text: '¿Cuántas veces hemos escuchado esta frase? Miles de veces, incluso de compañeros de profesión.',
      },
      {
        kind: 'p',
        text: 'Imaginemos un mundo donde el arte no exista. Imaginemos una distopía donde el arte sea ignorado o repudiado. Obras como “Un mundo feliz” de Aldous Huxley o “Fahrenheit 451” de Ray Bradbury muestran sociedades donde la tecnología prima sobre el arte.',
      },
      {
        kind: 'image',
        src: ASSET('p22_libros.png'),
        alt: 'Literatura y libros',
        maxHeight: 112,
      },
      {
        kind: 'p',
        text: 'A través del arte somos capaces de transmitir emociones, ideas, pensamientos e incluso nuestra historia. Es por ello que un mundo donde el arte sea ignorado es un mundo donde las emociones quedarían en segundo plano.',
      },
      {
        kind: 'p',
        parts: [
          'Siguiendo la metáfora literaria, las narraciones también son arte. A través de ellas transmitimos historias, aventuras, emociones y deseos ocultos. Fijémonos en nuestra obra culmen, ',
          { bi: '“Don Quijote de la Mancha”.' },
          ' Miguel de Cervantes en esta obra quiso hacer una crítica a las novelas de caballería, dándonos a nuestro caballero loco. A través de este libro, Cervantes demostró que el arte y la literatura son herramientas para cuestionar la sociedad.',
        ],
      },
    ],
  },

  // =========================================================================
  // HOJA 22 (Página 21) — LAS ABEJAS HACEN CÁLCULOS MATEMÁTICOS
  // =========================================================================
  {
    sheet: 22,
    pageNum: 21,
    type: 'article',
    left: [
      { kind: 'h1', text: 'Las abejas hacen\ncálculos matemáticos' },
      {
        kind: 'p',
        text: '¿Cuántas veces hemos escuchado que si se extinguen las abejas la humanidad desaparecería? Si preguntamos en la calle quién dijo dicha expresión, muchas personas dirían que fue Albert Einstein... Pues no es verdad, dicha expresión nunca fue verbalizada.',
      },
      {
        kind: 'p',
        text: 'Sin embargo, ya que estamos hablando de las abejas, debemos destacar que, en la actualidad, muchas especies de abejas están en peligro de extinción. Por ello, tomando como base social la situación de las abejas, es una oportunidad excelente para realizar un proyecto STEAM sobre ellas.',
      },
      {
        kind: 'image',
        src: ASSET('p22_abeja.png'),
        alt: 'Abeja ilustrada',
        maxHeight: 112,
      },
      {
        kind: 'p',
        parts: [
          'El proyecto ',
          { bi: 'Abejas zumbadoras' },
          ' es uno de los proyectos más interesantes que hemos analizado hasta ahora. Concienciar sobre las abejas, trabajar sus panales, conocer sus bailes y conocer cómo viven las abejas toca todas las letras de STEAM, sin meterlas a presión.',
        ],
      },
      {
        kind: 'p',
        text: 'A pesar de ser un proyecto que toca todas las letras, su vinculación de 6 a 9 años de edad, es decir, primer ciclo y parte del segundo ciclo de Educación Primaria, presenta una vinculación con la edad un poco errónea. Para mejorar y dar una enseñanza más adecuada, este proyecto podría vincularse mejor con el último curso del segundo ciclo y el tercer ciclo, puesto que los estudiantes son más maduros y competentes a nivel matemático y escolar.',
      },
    ],
    right: [
      {
        kind: 'p',
        text: 'Uno de los elementos más interesantes de este proyecto es conocer la forma en la que las abejas crean panales. En concreto, destacamos la forma hexagonal, siendo uno de los elementos geométricos más estables y seguros.',
      },
      {
        kind: 'p',
        text: 'Añadido a esto, conocer qué significan los bailes de las abejas permite la vinculación con otra área del currículo, una que permite la exteriorización de las emociones con el cuerpo, pero... ¿y su presencia?',
      },
      { kind: 'h2', text: 'Expresión corporal y\nlas abejas' },
      {
        kind: 'p',
        text: 'El mismo proyecto tiene una sesión centrada en el conocimiento de los bailes de las abejas. Esta sesión, más allá de conocerla sobre el papel, sería fundamental que los estudiantes la viviesen con su propio cuerpo. Por ello, me gustaría destacar la importancia de mi área, la Educación Física.',
      },
      {
        kind: 'p',
        text: 'Arteaga Checa (2003) define la expresión corporal como medio para transmitir mensajes a través de los movimientos del cuerpo. Esta definición, junto a lo que hacen las abejas, es igual al 100 %.',
      },
      {
        kind: 'p',
        text: 'Con la Educación Física, los estudiantes podrán poner en práctica la transmisión de mensajes empleando los movimientos de las abejas, permitiéndoles interiorizar lo que hacen las abejas y divertirse con uno de los contenidos que más se suelen odiar, la expresión corporal.',
      },
      {
        kind: 'image',
        src: ASSET('p22_abejas_baile.png'),
        alt: 'Abejas bailando — expresión corporal',
        maxHeight: 138,
      },
    ],
  },

  // =========================================================================
  // HOJA 23 (Página 22) — NIÑOS CONTRA LA CONTAMINACIÓN
  // =========================================================================
  {
    sheet: 23,
    pageNum: 22,
    type: 'article',
    left: [
      { kind: 'h1', text: 'Niños\ncontra\nla contaminación' },
      {
        kind: 'p',
        text: 'La contaminación es un fenómeno nocivo que rodea y que afecta a los estudiantes diariamente, causando daños graves en su salud. Por ello, es fundamental desde la perspectiva STEAM plantear proyectos que hagan que los estudiantes sean conscientes de los peligros de la contaminación.',
      },
      {
        kind: 'image',
        src: ASSET('p23_planeta.png'),
        alt: 'Planeta y contaminación',
        maxHeight: 124,
      },
      {
        kind: 'p',
        text: 'A partir de esta idea, surgen muchos proyectos STEAM que persiguen reducir la huella de carbono de la sociedad, buscando contribuir progresivamente en el tiempo. La temática de la contaminación y los proyectos STEAM presentan una conexión directa: aplicación real con el alumnado y conexión transdisciplinar.',
      },
      {
        kind: 'p',
        parts: [
          'Es por ello que nuestro proyecto analizado sigue esta temática: ',
          { bi: 'reducir la huella de carbono de los estudiantes.' },
        ],
      },
      {
        kind: 'p',
        text: 'De primera mano, el proyecto analizado presenta numerosos aspectos positivos para los estudiantes. En concreto, su desarrollo permite conocer las consecuencias de la contaminación, medidas para reducirla y formas para concienciar a la población. Sin embargo, si analizamos en profundidad, podemos observar que este proyecto presenta aspectos a mejorar, siendo lo normal.',
      },
      {
        kind: 'p',
        parts: [
          'Si hacemos una mirada crítica por todos los elementos del proyecto, podemos llegar a la siguiente conclusión: ',
          { b: 'todo el proyecto se elaboró a partir del producto final.' },
        ],
      },
    ],
    right: [
      {
        kind: 'image',
        src: ASSET('p23_pulmones.png'),
        alt: 'Efectos de la contaminación en los pulmones',
        maxHeight: 132,
      },
      {
        kind: 'p',
        text: 'En concreto, el proyecto partió de una de las actividades finales (tal y como nos comentó Vanessa durante su análisis). Esta falsa progresión provoca que varias de las actividades planteadas no presenten una correcta progresión para motivar al alumnado, puesto que se observan las consecuencias al finalizar.',
      },
      {
        kind: 'p',
        text: 'Añadido a esto, el proyecto hace hincapié en el desarrollo de la competencia lingüística del alumnado. Sin embargo, tal y como se presenta en el proyecto, dicho aspecto queda reducido a una única sesión. Si se quiere concienciar a la población y se quiere reducir la contaminación, el activismo no puede quedar reducido a un momento puntual.',
      },
      {
        kind: 'image',
        src: ASSET('p23_dialogo.png'),
        alt: 'Diálogo y comunicación lingüística',
        maxHeight: 100,
      },
      { kind: 'h2', text: '¿Cómo podemos\nsolucionarlo?' },
      {
        kind: 'p',
        text: 'Para solucionar este proyecto, no es necesario proponer nuevas actividades o realizar un cambio considerable, sino introducir pequeñas adaptaciones que generen interés y un verdadero aprendizaje en el alumnado.',
      },
    ],
  },

  // =========================================================================
  // HOJA 24 (Página 23) — ¿Y LA EDUCACIÓN FÍSICA?
  // =========================================================================
  {
    sheet: 24,
    pageNum: 23,
    type: 'article',
    left: [
      {
        kind: 'p',
        parts: [
          'En relación con la progresión de las actividades, si trabajamos tal y como se presenta este proyecto, las consecuencias para la salud serían lo último que ven los alumnos. Pero, si queremos dejar huella e impactar a nuestros estudiantes, lo primordial sería mostrar inicialmente qué le ocurre a nuestro cuerpo debido a la contaminación, o incluso mostrar qué ha pasado con los ecosistemas destruidos por la contaminación. De esta manera, los estudiantes tendrán un objetivo claro: ',
          { b: 'qué puede ocurrir si no reducen la contaminación.' },
        ],
      },
      {
        kind: 'p',
        text: 'Por otro lado, en relación con la competencia lingüística, este aspecto presenta una conexión clara con el activismo. Este proyecto reduce el activismo a una única sesión, donde los estudiantes realizarán una charla con el director. Sin embargo, si se quiere fomentar el cambio de actitudes y concienciar a las demás personas, el activismo debería hacerse periódicamente, no quedando aislado a un día puntual. Por ello, para impulsar este aspecto, y trabajar constantemente la competencia lingüística del alumnado, se puede impulsar el desarrollo de podcasts, permitiendo a los estudiantes expresar los datos analizados y aportar información sobre qué se puede hacer.',
      },
      {
        kind: 'image',
        src: ASSET('p24_podcast.png'),
        alt: 'Estudiantes grabando un podcast',
        maxHeight: 118,
      },
      {
        kind: 'p',
        text: 'Sin embargo, este proyecto posee otra laguna que nadie había pensado hasta ahora. Este año hemos analizado infinidades de proyectos, yendo desde Educación Infantil hasta por las diferentes áreas de Educación Primaria y Educación Secundaria. Sin embargo, nunca hemos analizado un área que puede conectar con el resto...',
      },
    ],
    right: [
      {
        kind: 'image',
        src: ASSET('p24_corredores.png'),
        alt: 'Actividad física y movimiento',
        maxHeight: 82,
      },
      { kind: 'h2', text: '¿Y la Educación\nFísica?' },
      {
        kind: 'p',
        text: 'Siempre hemos indicado la importancia de la interdisciplinariedad de los proyectos STEAM, buscando que todas las áreas estén relacionadas y conectadas. Sin embargo, la Educación Física nunca ha aparecido.',
      },
      {
        kind: 'p',
        parts: [
          'Por ello, este proyecto que persigue reducir la huella de carbono puede presentar una conexión directa con Educación Física, buscando aumentar la actividad física de los estudiantes. En concreto, este mismo proyecto puede buscar que los estudiantes aumenten progresivamente su tiempo de actividad física, generando un beneficio doble: ',
          { b: 'reducir la huella de carbono y aumentar la actividad física.' },
        ],
      },
      {
        kind: 'p',
        parts: [
          'Si aportamos una mirada crítica a los proyectos STEAM desde la perspectiva de la Educación Física, resulta evidente que esta área ha quedado aislada. Dejar de lado la Educación Física no se debe a una falta de relación entre áreas, sino al desconocimiento del profesorado para conectar las áreas. ',
          { b: 'María Montessori' },
          ' afirmaba que el desarrollo mental estaba relacionado con el movimiento del cuerpo. Por ello, no podemos olvidar la unión de cuerpo y mente en el proceso educativo.',
        ],
      },
      {
        kind: 'image',
        src: ASSET('p24_pizarra.jpg'),
        alt: 'Pizarra de trabajo ODS 3 Salud y bienestar',
        maxHeight: 140,
        framed: true,
      },
    ],
  },

  // =========================================================================
  // HOJA 25 (Página 24) — ¿UN PROYECTO DE DISFRAZ SIN DISFRAZ?
  // =========================================================================
  {
    sheet: 25,
    pageNum: 24,
    type: 'article',
    left: [
      { kind: 'h1', text: '¿Un proyecto de\ndisfraz sin disfraz?' },
      {
        kind: 'p',
        text: 'A estas alturas del curso, prácticamente podríamos decir que somos profesionales en identificar malos proyectos STEAM. Un proyecto STEAM destaca de forma negativa cuando tú lo analizas y ves muchos huecos vacíos y falta de conexión para el alumnado.',
      },
      {
        kind: 'p',
        text: 'El proyecto que analizamos en el día de hoy es el claro ejemplo de qué es lo que no hay que hacer. Bajo el título y el reto inicial, el proyecto muestra todas las de ganar, un verdadero proyecto que moviliza todas las letras. Sin embargo, cuando analizas en profundidad, te das cuenta de que algo falla.',
      },
      {
        kind: 'image',
        src: ASSET('p25_lupa.png'),
        alt: 'Análisis crítico con lupa',
        maxHeight: 124,
      },
      {
        kind: 'p',
        text: 'De primera mano, el proyecto tiene todas las áreas STEAM: mediciones del cuerpo, comprender el crecimiento humano, reflexión sobre las diversidades corporales y la propia creación del disfraz. Estos aspectos, junto a su vinculación con carnaval, permitirán a los estudiantes que se sientan motivados en la creación de su disfraz, dándoles un contexto real y una aplicación directa.',
      },
      {
        kind: 'p',
        text: 'Sin embargo, al leer con detenimiento los elementos curriculares y la progresión de las actividades, te das cuenta de que estás ante un proyecto completamente desmotivador para el alumnado durante su desarrollo.',
      },
      {
        kind: 'p',
        text: '¿Crear un disfraz en la última sesión? ¿Que la creación sea algo opcional? Estos dos aspectos que se exponen como producto final provocan que este proyecto sea una forma de maquillar la programación dándole',
      },
    ],
    right: [
      {
        kind: 'p',
        text: 'un falso enfoque STEAM.',
      },
      {
        kind: 'image',
        src: ASSET('p25_disfraz.png'),
        alt: 'Niños con disfraces',
        maxHeight: 126,
      },
      { kind: 'h2', text: '¿Cómo podemos\nsolucionarlo?' },
      {
        kind: 'p',
        parts: [
          'La primera pregunta que se nos puede venir a la cabeza es: ¿cómo podemos mejorar este proyecto para que tenga todas las características STEAM? La respuesta es muy sencilla: ',
          { b: 'hacer lo que el proyecto no quiere hacer.' },
        ],
      },
      {
        kind: 'p',
        text: 'Un proyecto STEAM debe mantener al alumnado motivado constantemente. En este proyecto, la motivación de los estudiantes es la creación de su propio disfraz. Si desde un inicio planteas que los alumnos crearán un disfraz, luego no puede presentarse como algo opcional.',
      },
      {
        kind: 'p',
        text: 'Por otro lado, los extensos debates que se plantean a lo largo de las actividades provocan que los alumnos se sientan desmotivados, puesto que pierden una oportunidad esencial para avanzar con su trabajo. Para solucionar este aspecto, se puede plantear un debate inicial, buscando que los alumnos sean críticos con los diferentes tipos de cuerpos.',
      },
      {
        kind: 'p',
        text: 'De igual manera, una de las actividades presenta una transferencia o aplicación pedagógica nula. En concreto, se solicita que los estudiantes comparen su cuerpo con el de un animal. ¿Esto les ayudará a crear su disfraz? Lo dudamos mucho, porque se persigue el estudio del cuerpo humano, no del cuerpo o estructura animal.',
      },
      {
        kind: 'p',
        text: 'Es por ello que para solucionar todos estos',
      },
    ],
  },

  // =========================================================================
  // HOJA 26 (Página 25) — ESTRUCTURA Y ¿Y LOS OTROS PROYECTOS?
  // =========================================================================
  {
    sheet: 26,
    pageNum: 25,
    type: 'article',
    left: [
      {
        kind: 'p',
        text: 'vacíos y lagunas, proponemos que el proyecto siga la siguiente estructura:',
      },
      {
        kind: 'ul',
        items: [
          {
            lead: 'Actividades conectadas con el producto final:',
            text: 'si el objetivo principal es crear un disfraz, es fundamental que los estudiantes avancen progresivamente en cada una de las sesiones. En concreto, se pueden plantear las sesiones/actividades de forma que los alumnos desarrollen su disfraz con los contenidos que se están trabajando.',
          },
          {
            lead: 'Producto final real:',
            text: 'un proyecto STEAM debe tener una aplicación real, puesto que permite a los estudiantes dirigir su mirada al futuro.',
          },
          {
            lead: 'Debates estratégicos:',
            text: 'se deben sustituir los cuatro debates que se desarrollan a lo largo de todo el proyecto por dos debates clave: al inicio, mostrando las tipologías corporales, y al finalizar, reflexionando sobre lo aprendido.',
          },
          {
            lead: 'Eliminación de actividades de relleno:',
            text: 'se pueden sustituir aquellas actividades que no estén dirigidas al producto final, puesto que restan tiempo (siendo escaso ya de por sí).',
          },
        ],
      },
      {
        kind: 'image',
        src: ASSET('p26_checklist.png'),
        alt: 'Lista de verificación del proyecto',
        maxHeight: 96,
      },
      {
        kind: 'p',
        text: 'Con todos estos elementos, podemos transformar un proyecto que no es STEAM en un verdadero proyecto STEAM.',
      },
      {
        kind: 'p',
        text: 'No obstante, sobre el papel, todos los proyectos son perfectos. Sin embargo, sin una aplicación directa no sabríamos identificar qué elementos sobran y qué elementos son necesarios.',
      },
      {
        kind: 'p',
        parts: [
          'Con el análisis del proyecto, todos llegamos a la misma conclusión: ',
          { b: 'es un gran proyecto' },
        ],
      },
    ],
    right: [
      {
        kind: 'p',
        parts: [
          { b: 'si este se aplica correctamente.' },
          ' La oportunidad de crear un disfraz, conectarlo con matemáticas, el cuerpo humano e incluso la posibilidad de expresar mensajes con él convierten este proyecto en una experiencia inolvidable para el alumnado.',
        ],
      },
      {
        kind: 'p',
        text: 'Si tuviera la oportunidad de aplicar un solo proyecto de todos los que hemos analizado hasta ahora, sin dudarlo me quedaría con este tras las modificaciones que se realizaron.',
      },
      {
        kind: 'p',
        text: 'Y como dijo una célebre diseñadora:',
      },
      {
        kind: 'quote-center',
        text: '“¡Nada de capas!”',
      },
      {
        kind: 'image',
        src: ASSET('p26_pizarra.jpg'),
        alt: 'Pizarra con rediseño del proyecto',
        maxHeight: 162,
        framed: true,
      },
      { kind: 'h2', text: '¿Y los otros proyectos?' },
      {
        kind: 'p',
        text: 'Analizar un proyecto es importante, pero es más importante analizar y cuestionar el resto de proyectos que se han expuesto en la sesión del día. Cuestionar no significa rechazar o criticar lo que han comentado el resto de compañeros, sino aportar informaciones que los demás no han podido detectar, complementando el trabajo de los compañeros gracias a la formación de las demás personas.',
      },
      {
        kind: 'p',
        text: 'Una de las grandes ventajas que tiene este máster STEAM es la gran diversidad de formación que hay entre los estudiantes. En concreto, analizar proyectos desde diversas perspectivas (formaciones) permite incorporar aportaciones enriquecedoras de forma global.',
      },
    ],
  },

  // =========================================================================
  // HOJA 27 (Página 26) — LA EDUCACIÓN FÍSICA IGNORADA + HIPERVÍNCULO REAL
  // =========================================================================
  {
    sheet: 27,
    pageNum: 26,
    type: 'article',
    left: [
      {
        kind: 'p',
        text: 'Por ello, cada uno de los proyectos STEAM analizados tiene elementos que todavía están por descubrir y explotar, por lo que es necesario analizar cada uno de ellos desde diferentes ámbitos y formaciones.',
      },
      {
        kind: 'p',
        parts: [
          'En mi caso personal, a la mayoría de proyectos siempre les intento buscar una perspectiva motriz, buscando aumentar la actividad física desde los proyectos. En concreto, desde la perspectiva de EF, el proyecto que me gustaría analizar y dar más aportaciones es el de ',
          { bi: 'Nuestra carrera solidaria.' },
        ],
      },
      {
        kind: 'image',
        src: ASSET('p27_carrera.png'),
        alt: 'Carrera solidaria escolar',
        maxHeight: 82,
      },
      {
        kind: 'p',
        text: 'Si analizamos en profundidad el proyecto, claramente moviliza todas las áreas de las letras STEAM:',
      },
      {
        kind: 'ul',
        italicBold: true,
        items: [
          { text: 'Ciencias' },
          { text: 'Tecnología/ingeniería' },
          { text: 'Artes' },
          { text: 'Matemáticas' },
        ],
      },
      {
        kind: 'p',
        parts: [
          'Sin embargo, de todos los bloques de contenidos y áreas de conocimientos echo en falta el más importante, siendo el área principal de la temática: ',
          { bi: 'Educación Física.' },
        ],
      },
      {
        kind: 'p',
        text: 'Si el objetivo principal es fomentar la elaboración de una carrera solidaria, la Educación Física debe ser uno de los pilares. En concreto, a través de la Educación Física los estudiantes son conscientes de sus capacidades físicas y permite la correcta orientación en el espacio.',
      },
      {
        kind: 'p',
        parts: [
          'Me gustaría destacar que esta temática de proyecto fue una de las unidades de programación didáctica que elaboré en mi programación didáctica de la oposición del 2026 (Anexo). En esta unidad, los estudiantes creaban su propia carrera, participando con la asociación ',
          { bi: 'Unoentrecienmil.' },
        ],
      },
    ],
    right: [
      { kind: 'h1', text: 'La Educación\nFísica ignorada' },
      {
        kind: 'p',
        text: 'Si se analizan todas las actividades del proyecto, podemos observar que en la gran mayoría de actividades cabe perfectamente el área de Educación Física. Añadido a esto, si buscamos en el documento la palabra “deporte”, esta aparece en 8 ocasiones, mientras que Educación Física no aparece.',
      },
      {
        kind: 'p',
        text: 'Por ello, me gustaría complementar las aportaciones de mis compañeros desde la perspectiva motriz. Plantear actividades que involucren actividad física de los estudiantes debe incorporar al menos alguna aportación de la Educación Física, puesto que esta área presenta la ventaja de que es fácilmente conectable con el resto de áreas.',
      },
      {
        kind: 'p',
        parts: [
          'Con el currículo en la mano, podemos observar que en el ',
          { b: 'criterio de evaluación 2.1.' },
          ' se busca el desarrollo de proyectos motrices, siendo la base de la carrera. Por otro lado, en los bloques de contenidos se impulsa la práctica de actividades deportivas que impulsen la salud.',
        ],
      },
      {
        kind: 'p',
        text: 'Por ello, desde una perspectiva crítica y constructiva, veo fundamental que este proyecto tenga en cuenta la formación del profesorado de Educación Física, permitiendo aportar su visión deportiva para el correcto desarrollo del proyecto.',
      },
      {
        kind: 'image',
        src: ASSET('p27_click_here.png'),
        alt: 'CLICK HERE — La Vuelta al Cole (Unoentrecienmil)',
        maxHeight: 130,
        href: 'https://lavueltaalcole.com/',
        linkLabel: 'lavueltaalcole.com',
      },
    ],
  },

  // =========================================================================
  // HOJA 28 (Página 27) — LA IMAGEN DEL STEAM · STEAM Y GÉNERO
  // =========================================================================
  {
    sheet: 28,
    pageNum: 27,
    type: 'article',
    left: [
      { kind: 'h1', text: 'La imagen del\nSTEAM' },
      {
        kind: 'p',
        text: 'En la conferencia que tuvimos a través de Perusall, la ponente Digna Couso estuvo hablando sobre los proyectos STEAM desde su propia perspectiva. En concreto, se observaba cómo aportaba una visión más relacionada con las ciencias experimentales debido a su formación y vinculación con las enseñanzas en los diferentes niveles académicos.',
      },
      {
        kind: 'p',
        text: 'Con la visualización de esta charla, se pudo demostrar que la imagen STEAM y su significado son completamente diferentes de una persona a otra. En concreto, algunos pueden dar mucha más importancia a una letra determinada, o incluso eliminar una de ellas, siendo la más común la A de artes, debido a que esta se suele meter a calzador, buscando su presencia para maquillar el proyecto expuesto.',
      },
      {
        kind: 'image',
        src: ASSET('p28_pintura_ninos.png'),
        alt: 'Niños pintando en un caballete',
        maxHeight: 120,
      },
      {
        kind: 'p',
        text: 'Desde esta perspectiva, si reflexionamos personalmente qué orientación le damos a los proyectos STEAM, podemos observar claras menciones. En nuestro caso, en nuestra aula podemos observar claras diferencias en función de la especialidad escogida:',
      },
      {
        kind: 'ul',
        items: [
          {
            text: 'Ciencias experimentales: clara prioridad a la letra S, con altas conexiones a la T y E.',
          },
          {
            text: 'Matemáticas: uso prioritario de la letra M, como forma de tratar los proyectos.',
          },
          {
            text: 'Sociales: una gran importancia a la letra A e incluso la incorporación de otra nueva, C de causas sociales.',
          },
        ],
      },
    ],
    right: [
      {
        kind: 'p',
        text: 'Estas diferencias que observamos de una mención a otra no son erróneas o menos válidas, sino que son diferentes formas de afrontar un mismo proyecto desde otra perspectiva. Por ello, la multiformación que hay en este máster enriquecerá las experiencias educativas de todos, destacando en el laboratorio STEAM.',
      },
      { kind: 'h2', text: 'STEAM y género' },
      {
        kind: 'p',
        text: 'Uno de los elementos que más llamó la atención durante la conferencia y durante el desarrollo del debate en clase fue la perspectiva de género entre niños y niñas y el papel del docente.',
      },
      {
        kind: 'p',
        text: 'En concreto, se estuvo debatiendo sobre la autodeterminación de niños y niñas en relación con las ciencias y las áreas STEAM. Este aspecto, por desgracia, ocurre mucho más de lo que creemos, puesto que los docentes indirectamente premiamos más a los alumnos que a las alumnas.',
      },
      {
        kind: 'p',
        text: 'Un aspecto que llamó la atención es el porcentaje de hombres o mujeres que cursan determinados estudios universitarios. En concreto, se observa un mayor porcentaje de hombres en carreras relacionadas con las tecnologías, siendo un dato en el que los docentes influyen indirectamente en las primeras etapas educativas.',
      },
      {
        kind: 'image',
        src: ASSET('p28_mujer_ciencia.png'),
        alt: 'Infografía: La mujer en la ciencia (educaweb)',
        maxHeight: 226,
        framed: true,
        href: 'https://www.educaweb.com/noticia/2025/02/11/estudios-stem-avanzan-mujeres-21754/',
        linkLabel: 'educaweb.com',
        zoomable: true,
      },
    ],
  },

  // =========================================================================
  // HOJA 29 (Página 28) — CRUCIGRAMA, SOPA DE LETRAS Y SUDOKU STEAM (INTERACTIVOS)
  // =========================================================================
  {
    sheet: 29,
    pageNum: 28,
    type: 'activities',
    verticales: [
      '3. Metodología que introduce las ciencias, la tecnología, la ingeniería, el artes y las matemáticas',
      '4. Documento donde identificamos qué elementos deben aprender los estudiantes',
    ],
    horizontales: [
      '1. Letra que normalmente no se emplea en la metodología STEAM',
      '2. Forma de trabajo que se basa en pequeños objetivos en pequeños intervalos de tiempo',
      '3. Precedente del trabajo STEM en el siglo XXI',
    ],
    words: [
      'STEAM',
      'SPUTNIK',
      'CURRÍCULO',
      'LOMLOE',
      'ARTES',
      'MATEMÁTICAS',
      'CIENCIAS',
      'TECNOLOGÍA',
      'INGENIERÍA',
      'SCRUM',
      'SPRINTS',
      'ODS',
      'STEM',
      'COOPERACIÓ',
    ],
  },

  // =========================================================================
  // HOJA 30 (Página 29) — TEST «¿QUÉ LETRA STEAM ERES?» (INTERACTIVO)
  // =========================================================================
  {
    sheet: 30,
    pageNum: 29,
    type: 'quiz',
    title: '¿Qué letra STEAM eres?',
    questions: [
      {
        stem: '1. Imagínate que te dan una tarde libre en un centro cultural o tecnológico. ¿A qué planta o sala te vas de cabeza?',
        options: [
          { letter: 'a)', text: 'Al taller de robótica.', ptsLabel: '2pts', pts: 2 },
          { letter: 'b)', text: 'Al laboratorio.', ptsLabel: '4pts', pts: 4 },
          { letter: 'c)', text: 'A la sala de acertijos.', ptsLabel: '6pts', pts: 6 },
          { letter: 'd)', text: 'A la sala de realidad aumentada.', ptsLabel: '7pts', pts: 7 },
          { letter: 'e)', text: 'A la galería de arte contemporáneo.', ptsLabel: '9pts', pts: 9 },
        ],
      },
      {
        stem: '2. ¿Cuál de estas situaciones te genera más satisfacción personal al terminar el día?',
        options: [
          { letter: 'a)', text: 'Haber arreglado un mecanismo con tus propias manos.', ptsLabel: '2pts', pts: 2 },
          { letter: 'b)', text: 'Haber descubierto una nueva forma de vida.', ptsLabel: '4pts', pts: 4 },
          { letter: 'c)', text: 'Haber optimizado y descubierto un patrón.', ptsLabel: '6pts', pts: 6 },
          { letter: 'd)', text: 'Haber dominado los recursos digitales.', ptsLabel: '7pts', pts: 7 },
          { letter: 'e)', text: 'Haber creado algo que emociona y transmite un mensaje.', ptsLabel: '8pts', pts: 8 },
        ],
      },
      {
        stem: '3. Si tuvieras que enfrentarte a un problema que te supera, ¿cuál suele ser tu escudo o método de defensa?',
        options: [
          { letter: 'a)', text: 'Probar soluciones a partir de ensayo y error.', ptsLabel: '2pts.', pts: 2 },
          { letter: 'b)', text: 'Formular hipótesis y experimentar con cosas.', ptsLabel: '4pts.', pts: 4 },
          { letter: 'c)', text: 'Reduciendo el problema en pasos y patrones identificables.', ptsLabel: '6pts', pts: 6 },
          { letter: 'd)', text: 'Buscando recursos digitales que puedan ayudar.', ptsLabel: '7pts.', pts: 7 },
          { letter: 'e)', text: 'Buscando un enfoque creativo alejándote de la norma.', ptsLabel: '8pts', pts: 8 },
        ],
      },
      {
        stem: '4. ¿Qué etiqueta o definición te haría más gracia si te la dijera un amigo?',
        options: [
          { letter: 'a)', text: 'Te encantaría tener a Doraemon contigo cada día.', ptsLabel: '2 pts', pts: 2 },
          { letter: 'b)', text: 'Los alienígenas y tú sois uno para el otro.', ptsLabel: '4pts', pts: 4 },
          { letter: 'c)', text: 'Haces cálculos matemáticos hasta leyendo Don Quijote de la Mancha.', ptsLabel: '6pts.', pts: 6 },
          { letter: 'd)', text: 'Tienes instaladas todas las aplicaciones de inteligencia artificial.', ptsLabel: '7pts', pts: 7 },
          { letter: 'e)', text: 'Eres capaz de convertir lo aburrido en una obra de arte colorida.', ptsLabel: '8pts', pts: 8 },
        ],
      },
    ],
    results: [
      'De 10 a 14 puntos — ¡Eres la "E" de Engineering (Ingeniería)! Lo tuyo es la practicidad en estado puro. Te encanta coger ideas abstractas, entender cómo encajan las piezas en el mundo real y construir soluciones tangibles y funcionales que resistan cualquier prueba.',
      'De 15 a 19 puntos — ¡Eres la "S" de Science (Ciencia)! La curiosidad es tu motor principal. No te conformas con la superficie; necesitas diseccionar la realidad, hacerte preguntas incómodas y descubrir las leyes invisibles que rigen el universo.',
      'De 20 a 24 puntos — ¡Eres la "M" de Mathematics (Matemáticas)! Ves el orden oculto tras el caos. Dominas el lenguaje de la lógica, el cálculo y los patrones, encontrando siempre la precisión exacta donde los demás ven números desordenados.',
      'De 25 a 29 puntos — ¡Eres la "T" de Technology (Tecnología)! Vives con un pie en el futuro. Te fascinan las herramientas digitales, los sistemas interactivos y la eficiencia de automatizarlo todo para hacer el mundo más rápido y conectado.',
      'De 30 a 34 puntos — ¡Eres la "A" de Arts (Arte)! Aportas el alma, la estética y la sensibilidad al conjunto. Tienes el don de transformar cualquier concepto técnico en una experiencia visual o emocional que conecta de verdad con las personas',
    ],
  },

  // =========================================================================
  // HOJA 31 — CONTRAPORTADA DEL AUTOR + CÓDIGO QR ESCANEABLE
  // =========================================================================
  {
    sheet: 31,
    pageNum: null,
    type: 'back-cover',
    src: ASSET('page_29_contraportada.jpg'),
    alt: 'Contraportada — ¡Suscríbete ya! Escanea aquí para el futuro',
    searchText: 'Contraportada ¡SUSCRÍBETE YA! ESCANEA AQUÍ PARA EL FUTURO',
  },
];

/**
 * Extrae el texto plano de cada página para alimentar el buscador instantáneo.
 */
function extractBlockText(blocks = []) {
  const out = [];
  for (const b of blocks) {
    if (b.text) out.push(b.text);
    if (b.author) out.push(b.author);
    if (b.parts) {
      out.push(
        b.parts
          .map((p) => (typeof p === 'string' ? p : p.b || p.i || p.bi || ''))
          .join(''),
      );
    }
    if (b.lines) out.push(b.lines.join(' '));
    if (b.items) {
      for (const it of b.items) {
        if (it.lead) out.push(it.lead);
        if (it.text) out.push(it.text);
        if (it.label) out.push(it.label);
      }
    }
    if (b.top) out.push(b.top.label);
    if (b.bottom) out.push(b.bottom.label);
  }
  return out.join(' ');
}

export function getPagePlainText(page) {
  if (!page) return '';
  if (page.searchText) return page.searchText;
  if (page.type === 'profesorado') {
    const names = page.teachers.map((t) => t.name).join(' ');
    return `${page.titleLines.join(' ')} ${names}`;
  }
  if (page.type === 'article') {
    return `${extractBlockText(page.left)} ${extractBlockText(page.right)}`.trim();
  }
  if (page.type === 'activities') {
    return `VERTICALES ${page.verticales.join(' ')} HORIZONTALES ${page.horizontales.join(' ')} ${page.words.join(' ')} Sudoku STEAM`;
  }
  if (page.type === 'quiz') {
    const qs = page.questions
      .map((q) => `${q.stem} ${q.options.map((o) => `${o.letter} ${o.text}`).join(' ')}`)
      .join(' ');
    return `${page.title} ${qs} RESULTADOS ${page.results.join(' ')}`;
  }
  return '';
}
