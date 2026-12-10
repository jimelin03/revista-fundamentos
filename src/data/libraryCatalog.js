/**
 * Catálogo público de revistas / portafolios STEAM de la biblioteca compartida.
 *
 * CÓMO AÑADIR EL PORTAFOLIO DE UN COMPAÑERO EN 10 SEGUNDOS:
 * 1. Copia su PDF en `public/revistas/su-nombre.pdf`
 * 2. Añade un objeto como este al array LIBRARY_CATALOG:
 *    {
 *      id: 'portafolio-laura',
 *      kind: 'pdf',
 *      pdfUrl: `${import.meta.env.BASE_URL}revistas/laura.pdf`,
 *      title: 'Título de su revista',
 *      subtitle: 'Subtítulo o edición',
 *      author: 'Nombre y Apellidos',
 *      course: 'Máster STEAM · UCM',
 *      year: '2025 / 2026',
 *      pagesCount: null, // Se detecta automáticamente al abrir el PDF
 *      cover: null,      // Si es null, renderiza automáticamente la página 1 del PDF como portada
 *      status: 'published',
 *      description: 'Breve descripción del portafolio.',
 *    }
 */

const ASSET = (name) => `${import.meta.env.BASE_URL}assets/revista/${name}`;

export const LIBRARY_CATALOG = [
  {
    id: 'la-gaceta-educativa',
    kind: 'native',
    pdfUrl: `${import.meta.env.BASE_URL}${encodeURIComponent('Revista fundamentos.pdf')}`,
    title: 'La Gaceta Educativa',
    subtitle: 'Edición Especial: El STEAM es el futuro',
    author: 'Adrián Jiménez Maíllo',
    course: 'Máster STEAM · UCM',
    year: '2025 / 2026',
    pagesCount: 31,
    cover: ASSET('page_01_portada.jpg'),
    status: 'published',
    interactive: true,
    description:
      'Recorrido crítico y didáctico por la cultura STEAM, el currículo, el árbol de problemas, la Educación Física y pasatiempos interactivos.',
  },
  {
    id: 'proximo-portafolio-2',
    kind: 'pdf',
    pdfUrl: null,
    title: 'Portafolio STEAM · Edición #02',
    subtitle: 'Próxima publicación del grupo',
    author: 'Espacio para compañero/a',
    course: 'Máster STEAM · UCM',
    year: '2025 / 2026',
    pagesCount: null,
    cover: null,
    accent: 'from-[#1f4e5f] via-[#2b6777] to-[#52ab98]',
    status: 'upcoming',
    interactive: false,
    description:
      'Espacio preparado para añadir el PDF de un compañero o compañera con portada automática, enlace directo y lector 3D.',
  },
  {
    id: 'proximo-portafolio-3',
    kind: 'pdf',
    pdfUrl: null,
    title: 'Portafolio STEAM · Edición #03',
    subtitle: 'Próxima publicación del grupo',
    author: 'Espacio para compañero/a',
    course: 'Máster STEAM · UCM',
    year: '2025 / 2026',
    pagesCount: null,
    cover: null,
    accent: 'from-[#4a2c40] via-[#7c3f58] to-[#b86b77]',
    status: 'upcoming',
    interactive: false,
    description:
      'Espacio preparado para añadir el PDF de un compañero o compañera con portada automática, enlace directo y lector 3D.',
  },
  {
    id: 'proximo-portafolio-4',
    kind: 'pdf',
    pdfUrl: null,
    title: 'Portafolio STEAM · Edición #04',
    subtitle: 'Próxima publicación del grupo',
    author: 'Espacio para compañero/a',
    course: 'Máster STEAM · UCM',
    year: '2025 / 2026',
    pagesCount: null,
    cover: null,
    accent: 'from-[#283655] via-[#4d648d] to-[#7c94b8]',
    status: 'upcoming',
    interactive: false,
    description:
      'Espacio preparado para añadir el PDF de un compañero o compañera con portada automática, enlace directo y lector 3D.',
  },
];

export function getMagazineById(id) {
  return (
    LIBRARY_CATALOG.find((m) => m.id === id && m.status === 'published') ||
    LIBRARY_CATALOG[0]
  );
}
