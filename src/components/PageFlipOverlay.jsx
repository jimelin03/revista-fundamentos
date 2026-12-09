import { useEffect } from 'react';
import { MagazinePage } from './MagazinePage';
import { UniversalPdfSheet } from './UniversalPdfSheet';

/**
 * Capa animada 3D de paso de hoja física sobre el lomo central.
 * Compatible tanto con revistas nativas como con portafolios PDF de compañeros.
 */
export function PageFlipOverlay({ magazine, flipState, width, height, zoom = 1, onComplete }) {
  useEffect(() => {
    if (!flipState) return;
    const timer = setTimeout(() => {
      onComplete?.();
    }, 470);
    return () => clearTimeout(timer);
  }, [flipState, onComplete]);

  if (!flipState) return null;

  const { mode, direction, frontPage, backPage } = flipState;
  const isPdf = magazine?.kind === 'pdf';

  const renderFace = (pageNumber) =>
    isPdf ? (
      <UniversalPdfSheet
        pdfUrl={magazine.pdfUrl}
        pageNumber={pageNumber}
        width={width}
        height={height}
        zoom={zoom}
      />
    ) : (
      <MagazinePage
        pageNumber={pageNumber}
        width={width}
        height={height}
        interactive={false}
      />
    );

  if (mode === 'spread') {
    const isNext = direction === 'next';
    return (
      <div
        className="pointer-events-none absolute inset-0 z-20"
        style={{ perspective: '2200px' }}
        aria-hidden="true"
      >
        <div
          className={`absolute top-0 bottom-0 w-1/2 ${
            isNext ? 'left-0 flip-cast-shadow-left' : 'right-0 flip-cast-shadow-right'
          }`}
        />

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
          <div
            className={`absolute inset-0 overflow-hidden bg-[#f3f0e5] ${
              isNext ? 'spine-right' : 'spine-left'
            }`}
            style={{ backfaceVisibility: 'hidden' }}
          >
            {renderFace(frontPage)}
            <div className="flip-sheen-front absolute inset-0" />
          </div>

          <div
            className={`absolute inset-0 overflow-hidden bg-[#f3f0e5] ${
              isNext ? 'spine-left' : 'spine-right'
            }`}
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            {renderFace(backPage)}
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
        {renderFace(frontPage)}
        <div className="flip-sheen-front absolute inset-0" />
      </div>
    </div>
  );
}
