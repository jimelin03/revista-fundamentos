import { useEffect } from 'react';
import { MagazinePage } from './MagazinePage';

/**
 * Capa animada 3D de paso de hoja física sobre el lomo central.
 * Renderiza la cara saliente y la cara entrante directamente con la maquetación vectorial nativa.
 */
export function PageFlipOverlay({ flipState, width, height, onComplete }) {
  useEffect(() => {
    if (!flipState) return;
    const timer = setTimeout(() => {
      onComplete?.();
    }, 470);
    return () => clearTimeout(timer);
  }, [flipState, onComplete]);

  if (!flipState) return null;

  const { mode, direction, frontPage, backPage } = flipState;

  if (mode === 'spread') {
    const isNext = direction === 'next';
    return (
      <div
        className="pointer-events-none absolute inset-0 z-20"
        style={{ perspective: '2200px' }}
        aria-hidden="true"
      >
        {/* Sombra proyectada sobre la página opuesta mientras gira la hoja */}
        <div
          className={`absolute top-0 bottom-0 w-1/2 ${
            isNext ? 'left-0 flip-cast-shadow-left' : 'right-0 flip-cast-shadow-right'
          }`}
        />

        {/* Hoja física 3D girando sobre el lomo */}
        <div
          className={`absolute top-0 bottom-0 ${
            isNext ? 'right-0 flip-leaf-next' : 'left-0 flip-leaf-prev'
          }`}
          style={{
            width: `${width}px`,
            height: `${height}px`,
            transformOrigin: isNext ? 'left center' : 'right center',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Cara frontal (página que se levanta) */}
          <div
            className={`absolute inset-0 overflow-hidden bg-[#f3f0e5] ${
              isNext ? 'spine-right' : 'spine-left'
            }`}
            style={{ backfaceVisibility: 'hidden' }}
          >
            <MagazinePage
              pageNumber={frontPage}
              width={width}
              height={height}
              interactive={false}
            />
            <div className="flip-sheen-front absolute inset-0" />
          </div>

          {/* Cara trasera (página que aterriza en el lado opuesto) */}
          <div
            className={`absolute inset-0 overflow-hidden bg-[#f3f0e5] ${
              isNext ? 'spine-left' : 'spine-right'
            }`}
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <MagazinePage
              pageNumber={backPage}
              width={width}
              height={height}
              interactive={false}
            />
            <div className="flip-sheen-back absolute inset-0" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="pointer-events-none absolute inset-0 z-20"
      style={{ perspective: '2000px' }}
      aria-hidden="true"
    >
      <div
        className={`absolute inset-0 overflow-hidden bg-[#f3f0e5] shadow-2xl ${
          direction === 'next' ? 'flip-single-next' : 'flip-single-prev'
        }`}
        style={{
          width: `${width}px`,
          height: `${height}px`,
          transformOrigin: direction === 'next' ? 'left center' : 'right center',
          backfaceVisibility: 'hidden',
        }}
      >
        <MagazinePage
          pageNumber={frontPage}
          width={width}
          height={height}
          interactive={false}
        />
        <div className="flip-sheen-front absolute inset-0" />
      </div>
    </div>
  );
}
