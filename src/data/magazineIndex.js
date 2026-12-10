/**
 * Índice lateral de navegación siguiendo exactamente el orden real de las 31 páginas
 * de la maqueta final.
 */
export const MAGAZINE_SECTIONS = [
  {
    id: 'inicio',
    label: 'Inicio',
    items: [
      { page: 1, title: 'Portada — La Gaceta Educativa' },
      { page: 2, title: 'Página 1' },
      { page: 3, title: 'Nuestro profesorado' },
    ],
  },
  {
    id: 'cultura-steam',
    label: 'Cultura y fundamentos STEAM',
    items: [
      { page: 4, title: 'La evolución del STEM al STEAM' },
      { page: 5, title: '¿Cómo introduzco el arte?' },
    ],
  },
  {
    id: 'curriculo',
    label: 'Currículo y aprendizaje STEAM',
    items: [
      { page: 6, title: 'El currículo STEAM que no es STEAM' },
      { page: 7, title: 'Áreas STEAM y ¿Qué podemos hacer?' },
      { page: 8, title: '¿Cómo aprenden los niños en STEAM?' },
      { page: 9, title: 'Agrupaciones, evaluación y Pensamientos STEAM' },
    ],
  },
  {
    id: 'analisis-proyectos',
    label: 'Brújula y análisis de proyectos',
    items: [
      { page: 10, title: 'La plantilla que es una brújula' },
      { page: 11, title: 'Del daltonismo a la alimentación' },
    ],
  },
  {
    id: 'ciencias',
    label: 'Ciencias experimentales y sociales',
    items: [
      { page: 12, title: 'STEAM y ciencias, ciencias y STEAM' },
      { page: 13, title: 'Minerva y Sarasvati · Epidemics' },
      { page: 14, title: 'Las ciencias sociales son ciencias' },
      { page: 15, title: 'El árbol curricular' },
    ],
  },
  {
    id: 'critica-steam',
    label: 'Mirada crítica STEAM',
    items: [
      { page: 16, title: 'La purpurina del STEAM' },
      { page: 17, title: 'Transformar la purpurina' },
      { page: 18, title: 'Los docentes en huelga' },
      { page: 19, title: 'Proyectos STEAM, no proyectos Frankenstein' },
      { page: 20, title: 'Proyectos «STEAM» vs Proyectos STEAM' },
    ],
  },
  {
    id: 'arte-ef',
    label: 'Arte, sostenibilidad, Educación Física y género',
    items: [
      { page: 21, title: 'Hablemos de la A de STEAM · Vivir sin arte' },
      { page: 22, title: 'Las abejas hacen cálculos matemáticos' },
      { page: 23, title: 'Niños contra la contaminación' },
      { page: 24, title: '¿Y la Educación Física?' },
      { page: 25, title: '¿Un proyecto de disfraz sin disfraz?' },
      { page: 26, title: '¿Y los otros proyectos?' },
      { page: 27, title: 'La Educación Física ignorada' },
      { page: 28, title: 'La imagen del STEAM · STEAM y género' },
    ],
  },
  {
    id: 'actividades',
    label: 'Juegos interactivos y cierre',
    items: [
      { page: 29, title: 'Crucigrama, Sopa de letras y Sudoku STEAM' },
      { page: 30, title: '¿Qué letra STEAM eres?' },
      { page: 31, title: 'Contraportada' },
    ],
  },
];

export const PAGE_TITLES = MAGAZINE_SECTIONS.reduce((acc, section) => {
  for (const item of section.items) {
    acc[item.page] = item.title;
  }
  return acc;
}, {});
