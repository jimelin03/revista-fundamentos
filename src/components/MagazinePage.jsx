import { Fragment, memo, useEffect, useState } from 'react';
import { ExternalLink, ZoomIn } from 'lucide-react';
import QRCode from 'qrcode';
import { AUTHOR_NAME, MAGAZINE_PAGES } from '../data/magazinePages';
import { normalizeSpanish } from './SearchPopover';
import {
  InteractiveActivitiesPage,
  InteractiveQuizPage,
} from './InteractiveOriginalGames';

export const LOGICAL_WIDTH = 596;
export const LOGICAL_HEIGHT = 842;

/**
 * Resalta coincidencias de búsqueda (insensible a tildes y mayúsculas) dentro de texto nativo.
 */
function HighlightText({ text, query }) {
  if (!text) return null;
  const q = normalizeSpanish((query || '').trim());
  if (q.length < 2) return text;

  const normText = normalizeSpanish(text);
  if (!normText.includes(q)) return text;

  const parts = [];
  let cursor = 0;
  let idx = normText.indexOf(q, cursor);
  let key = 0;

  while (idx !== -1) {
    if (idx > cursor) {
      parts.push(<Fragment key={key++}>{text.slice(cursor, idx)}</Fragment>);
    }
    parts.push(
      <mark
        key={key++}
        className="bg-amber-300/80 text-stone-950 rounded-[2px] px-[1px] ring-1 ring-amber-600/40"
      >
        {text.slice(idx, idx + q.length)}
      </mark>,
    );
    cursor = idx + q.length;
    idx = normText.indexOf(q, cursor);
  }

  if (cursor < text.length) {
    parts.push(<Fragment key={key++}>{text.slice(cursor)}</Fragment>);
  }
  return parts;
}

function RichParts({ parts, query }) {
  return parts.map((part, idx) => {
    if (typeof part === 'string') {
      return <HighlightText key={idx} text={part} query={query} />;
    }
    if (part.b) {
      return (
        <strong key={idx} className="font-bold text-stone-950">
          <HighlightText text={part.b} query={query} />
        </strong>
      );
    }
    if (part.i) {
      return (
        <em key={idx} className="italic">
          <HighlightText text={part.i} query={query} />
        </em>
      );
    }
    if (part.bi) {
      return (
        <strong key={idx} className="font-bold italic text-stone-950">
          <HighlightText text={part.bi} query={query} />
        </strong>
      );
    }
    return null;
  });
}

function MultilineText({ text, query }) {
  const lines = text.split('\n');
  return lines.map((line, i) => (
    <Fragment key={i}>
      <HighlightText text={line} query={query} />
      {i < lines.length - 1 && <br />}
    </Fragment>
  ));
}

/**
 * Cabecera y pie limpios sin decorados ni bandas de colores:
 * Solo el número de página limpio, la línea fina editorial y la firma del autor al pie.
 */
function EditorialFrame({ pageNum, bgColor = '#f3f0e5', children }) {
  return (
    <div
      className="relative w-[596px] h-[842px] text-[#1c1917] overflow-hidden flex flex-col"
      style={{ backgroundColor: bgColor }}
    >
      {/* Cabecera limpia: solo número y línea */}
      <header className="px-[42px] pt-[24px] pb-[8px] shrink-0">
        <div className="flex items-center gap-[14px]">
          <span className="font-editorial text-[10.5px] text-stone-800 tabular-nums whitespace-nowrap w-[28px] shrink-0">
            {pageNum}
          </span>
          <div className="flex-1 h-[0.85px] bg-stone-800/80" />
        </div>
      </header>

      {/* Área de contenido editorial con altura uniforme y centrada */}
      <div className="flex-1 px-[42px] py-[10px] min-h-0 overflow-hidden">
        {children}
      </div>

      {/* Pie limpio: solo número, línea y autor */}
      <footer className="px-[42px] pt-[6px] pb-[18px] shrink-0">
        <div className="flex items-center gap-[14px]">
          <span className="font-editorial text-[10.5px] text-stone-800 tabular-nums whitespace-nowrap w-[28px] shrink-0">
            {pageNum}
          </span>
          <div className="flex-1 h-[0.85px] bg-stone-800/80" />
        </div>
        <div className="text-right mt-[3px]">
          <span className="font-editorial font-semibold text-[9.5px] tracking-[0.06em] uppercase text-stone-900">
            {AUTHOR_NAME}
          </span>
        </div>
      </footer>
    </div>
  );
}

/**
 * Envuelve cualquier imagen para abrirla ampliada en el Lightbox al hacer clic,
 * con un icono de lupa discreto al pasar el ratón (oculto al imprimir).
 */
function ZoomableImage({
  src,
  alt,
  pageLabel,
  lightboxHref,
  interactive,
  onOpenImage,
  className = '',
  imgClassName = '',
  imgStyle,
  small = false,
}) {
  const imgEl = (
    <img
      src={src}
      alt={alt || ''}
      draggable={false}
      className={imgClassName}
      style={imgStyle}
    />
  );

  if (!interactive || !onOpenImage) {
    return imgEl;
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onOpenImage({
          src,
          alt: alt || 'Imagen de la revista',
          pageLabel,
          href: lightboxHref || undefined,
        });
      }}
      title="Haz clic para ver en grande"
      aria-label={`Ampliar imagen: ${alt || 'Imagen de la revista'}`}
      className={`group relative inline-flex items-center justify-center cursor-zoom-in rounded-[4px] transition-all duration-150 hover:ring-2 hover:ring-amber-700/40 hover:brightness-[1.02] focus:outline-none focus:ring-2 focus:ring-amber-700/60 ${className}`}
    >
      {imgEl}
      {!small && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[4px] right-[4px] w-[18px] h-[18px] rounded-full bg-stone-900/72 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 shadow print:hidden"
        >
          <ZoomIn className="w-[10px] h-[10px]" />
        </span>
      )}
    </button>
  );
}

/**
 * Renderizador de bloques de columna: títulos centrados, espaciado uniforme antes y después
 * de cada imagen y párrafos a la misma altura.
 */
function ColumnBlocks({ blocks, query, pageLabel, interactive, onOpenImage }) {
  return (
    <div className="flex flex-col">
      {blocks.map((block, idx) => {
        const isFirst = idx === 0;

        if (block.kind === 'h1') {
          return (
            <h1
              key={idx}
              className={`text-center font-extrabold text-[18.5px] leading-[1.16] tracking-[-0.015em] text-stone-950 ${
                isFirst ? 'mt-0' : 'mt-[9px]'
              } mb-[9px]`}
            >
              <MultilineText text={block.text} query={query} />
            </h1>
          );
        }

        if (block.kind === 'h2') {
          return (
            <h2
              key={idx}
              className={`text-center font-extrabold text-[16.8px] leading-[1.18] tracking-[-0.01em] text-stone-950 ${
                isFirst ? 'mt-0' : 'mt-[10px]'
              } mb-[8px]`}
            >
              <MultilineText text={block.text} query={query} />
            </h2>
          );
        }

        if (block.kind === 'h3') {
          return (
            <h3
              key={idx}
              className={`font-bold text-[10.8px] leading-[1.28] text-stone-950 ${
                isFirst ? 'mt-0' : 'mt-[7px]'
              } mb-[3.5px]`}
            >
              <HighlightText text={block.text} query={query} />
            </h3>
          );
        }

        if (block.kind === 'lead') {
          return (
            <p
              key={idx}
              className="text-[10.15px] leading-[1.39] text-stone-800 text-justify mb-[8px]"
            >
              <HighlightText text={block.text} query={query} />
            </p>
          );
        }

        if (block.kind === 'p') {
          return (
            <p
              key={idx}
              className="text-[10.05px] leading-[1.40] text-stone-900 text-justify mb-[8px] last:mb-0"
            >
              {block.parts ? (
                <RichParts parts={block.parts} query={query} />
              ) : (
                <HighlightText text={block.text} query={query} />
              )}
            </p>
          );
        }

        if (block.kind === 'callout') {
          return (
            <p
              key={idx}
              className="text-[10.2px] leading-[1.35] font-extrabold uppercase tracking-[0.02em] text-stone-950 text-center my-[6px]"
            >
              <HighlightText text={block.text} query={query} />
            </p>
          );
        }

        if (block.kind === 'quote') {
          return (
            <p key={idx} className="text-[10.05px] leading-[1.40] text-stone-900 mb-[8px]">
              <strong className="font-bold italic text-stone-950">
                <HighlightText text={block.text} query={query} />
              </strong>{' '}
              <span>
                <HighlightText text={block.author} query={query} />
              </span>
            </p>
          );
        }

        if (block.kind === 'quote-center') {
          return (
            <p
              key={idx}
              className="text-center font-bold italic text-[11px] text-stone-950 mt-[2px] mb-[8px]"
            >
              <HighlightText text={block.text} query={query} />
            </p>
          );
        }

        if (block.kind === 'bold-lines') {
          return (
            <div key={idx} className="space-y-[5px] mb-[10px]">
              {block.lines.map((line, i) => (
                <p key={i} className="text-[10.5px] font-bold text-stone-950 leading-[1.35]">
                  <HighlightText text={line} query={query} />
                </p>
              ))}
            </div>
          );
        }

        if (block.kind === 'ul') {
          return (
            <ul
              key={idx}
              className="list-disc pl-[15px] space-y-[3.5px] mb-[7.5px] text-[9.8px] leading-[1.36] text-stone-900 text-justify"
            >
              {block.items.map((item, i) => (
                <li key={i} className={block.italicBold ? 'font-bold italic' : ''}>
                  {item.lead && (
                    <strong
                      className={`font-bold text-stone-950 ${item.italicLead ? 'italic' : ''}`}
                    >
                      <HighlightText text={item.lead} query={query} />{' '}
                    </strong>
                  )}
                  <HighlightText text={item.text} query={query} />
                </li>
              ))}
            </ul>
          );
        }

        if (block.kind === 'image') {
          const baseImgClass = `max-w-full w-auto object-contain ${
            block.framed ? 'rounded-[3px] shadow-[0_1px_5px_rgba(0,0,0,0.14)]' : ''
          }`;

          return (
            <figure
              key={idx}
              className={`flex flex-col items-center justify-center ${
                isFirst ? 'mt-0 mb-[11px]' : 'my-[11px]'
              }`}
            >
              {block.href ? (
                <div className="inline-flex flex-col items-center gap-[4px]">
                  <a
                    href={block.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    title={`Abrir enlace externo: ${block.href}`}
                    className="group inline-flex flex-col items-center rounded-[6px] focus:outline-none focus:ring-2 focus:ring-indigo-600/60 cursor-pointer"
                  >
                    <img
                      src={block.src}
                      alt={block.alt}
                      draggable={false}
                      className={`${baseImgClass} transition-transform duration-200 group-hover:scale-[1.02]`}
                      style={{ maxHeight: `${block.maxHeight || 120}px` }}
                    />
                  </a>
                  {(block.linkLabel || (block.zoomable && interactive && onOpenImage)) && (
                    <div className="inline-flex items-center gap-[8px]">
                      {block.linkLabel && (
                        <a
                          href={block.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          title={`Abrir enlace externo: ${block.href}`}
                          className="inline-flex items-center gap-[3px] text-[8.3px] font-semibold text-indigo-800 underline underline-offset-2 hover:text-indigo-950 cursor-pointer"
                        >
                          {block.linkLabel}
                          <ExternalLink className="w-[8.5px] h-[8.5px]" />
                        </a>
                      )}
                      {block.zoomable && interactive && onOpenImage && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenImage({
                              src: block.src,
                              alt: block.alt || 'Imagen de la revista',
                              pageLabel,
                            });
                          }}
                          title="Ampliar infografía"
                          className="inline-flex items-center gap-[2.5px] text-[8.2px] font-medium text-stone-600 hover:text-stone-950 cursor-pointer print:hidden"
                        >
                          <ZoomIn className="w-[8.5px] h-[8.5px]" />
                          Ampliar
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <ZoomableImage
                  src={block.src}
                  alt={block.alt}
                  pageLabel={pageLabel}
                  lightboxHref={block.lightboxHref}
                  interactive={interactive}
                  onOpenImage={onOpenImage}
                  imgClassName={baseImgClass}
                  imgStyle={{ maxHeight: `${block.maxHeight || 120}px` }}
                />
              )}
            </figure>
          );
        }

        if (block.kind === 'icon-list') {
          return (
            <div key={idx} className="space-y-[8px] my-[10px]">
              {block.items.map((item, i) => (
                <div key={i} className="flex items-center gap-[10px]">
                  <div className="w-[34px] h-[34px] shrink-0 flex items-center justify-center">
                    <ZoomableImage
                      src={item.icon}
                      alt={item.text}
                      pageLabel={pageLabel}
                      interactive={interactive}
                      onOpenImage={onOpenImage}
                      small
                      className="w-full h-full"
                      imgClassName="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <p className="text-[10.1px] leading-[1.34] text-stone-900">
                    <HighlightText text={item.text} query={query} />
                  </p>
                </div>
              ))}
            </div>
          );
        }

        if (block.kind === 'art-gallery') {
          const topRow = block.items.slice(0, 3);
          const bottomRow = block.items.slice(3, 5);
          return (
            <div key={idx} className="my-[10px] space-y-[8px]">
              <div className="grid grid-cols-3 gap-[8px] items-end">
                {topRow.map((art, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="h-[66px] w-full flex items-center justify-center">
                      <ZoomableImage
                        src={art.src}
                        alt={art.label}
                        pageLabel={pageLabel}
                        interactive={interactive}
                        onOpenImage={onOpenImage}
                        small
                        className="max-h-full max-w-full"
                        imgClassName="max-h-[66px] max-w-full object-contain"
                      />
                    </div>
                    <span className="mt-[4px] font-extrabold text-[11px] text-stone-950 text-center leading-tight">
                      <HighlightText text={art.label} query={query} />
                    </span>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-[12px] px-[22px] items-end">
                {bottomRow.map((art, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="h-[62px] w-full flex items-center justify-center">
                      <ZoomableImage
                        src={art.src}
                        alt={art.label}
                        pageLabel={pageLabel}
                        interactive={interactive}
                        onOpenImage={onOpenImage}
                        small
                        className="max-h-full max-w-full"
                        imgClassName="max-h-[62px] max-w-full object-contain"
                      />
                    </div>
                    <span className="mt-[4px] font-extrabold text-[11px] text-stone-950 text-center leading-tight">
                      <HighlightText text={art.label} query={query} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        if (block.kind === 'versus-pair') {
          return (
            <div key={idx} className="my-[16px] space-y-[18px]">
              <div className="flex items-center justify-between gap-[14px]">
                <ZoomableImage
                  src={block.top.image}
                  alt={block.top.label.replace('\n', ' ')}
                  pageLabel={pageLabel}
                  interactive={interactive}
                  onOpenImage={onOpenImage}
                  imgClassName="h-[92px] w-auto object-contain"
                />
                <p className="flex-1 text-center font-extrabold text-[15px] leading-[1.2] text-stone-950">
                  <MultilineText text={block.top.label} query={query} />
                </p>
              </div>
              <div className="flex items-center justify-between gap-[14px]">
                <p className="flex-1 text-center font-extrabold text-[15px] leading-[1.2] text-stone-950">
                  <MultilineText text={block.bottom.label} query={query} />
                </p>
                <ZoomableImage
                  src={block.bottom.image}
                  alt={block.bottom.label.replace('\n', ' ')}
                  pageLabel={pageLabel}
                  interactive={interactive}
                  onOpenImage={onOpenImage}
                  imgClassName="h-[108px] w-auto object-contain"
                />
              </div>
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}

/**
 * Plantilla de "Nuestro profesorado" (Hoja 3 / Página 2):
 * Rejilla 2x3 perfectamente alineada y centrada con las 6 imágenes y nombres.
 */
function ProfesoradoLayout({ page, query, interactive, onOpenImage }) {
  return (
    <EditorialFrame pageNum={page.pageNum}>
      <div className="h-full flex flex-col justify-center gap-[28px]">
        <h1 className="text-[36px] font-normal leading-[1.06] tracking-[-0.02em] text-stone-950">
          {page.titleLines.map((line, i) => (
            <span key={i} className="block">
              <HighlightText text={line} query={query} />
            </span>
          ))}
        </h1>

        <div className="grid grid-cols-3 gap-x-[20px] gap-y-[28px]">
          {page.teachers.map((teacher, idx) => (
            <figure key={idx} className="flex flex-col items-center">
              <div className="w-full h-[182px] overflow-hidden bg-white rounded-[2px] shadow-[0_1px_5px_rgba(0,0,0,0.12)]">
                <ZoomableImage
                  src={teacher.image}
                  alt={teacher.name}
                  pageLabel={String(page.pageNum)}
                  interactive={interactive}
                  onOpenImage={onOpenImage}
                  className="w-full h-full !rounded-[2px]"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
              <figcaption className="font-editorial text-[19px] text-stone-950 text-center mt-[9px] leading-tight">
                <HighlightText text={teacher.name} query={query} />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </EditorialFrame>
  );
}

const PUBLIC_MAGAZINE_URL =
  'https://jimelin03.github.io/revista-fundamentos/#revista/la-gaceta-educativa';

/**
 * Contraportada original del PDF (Hoja 31) con código QR real escaneable
 * sobre el mensaje "¡SUSCRÍBETE YA! ESCANEA AQUÍ PARA EL FUTURO".
 */
function UserBackCover({ page }) {
  const [qrUrl, setQrUrl] = useState(null);

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(PUBLIC_MAGAZINE_URL, {
      width: 320,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#0f2735',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (!cancelled) setQrUrl(url);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="relative w-[596px] h-[842px] overflow-hidden">
      <img
        src={page.src}
        alt={page.alt}
        draggable={false}
        className="w-full h-full object-cover block"
      />
      {qrUrl && (
        <a
          href={PUBLIC_MAGAZINE_URL}
          target="_blank"
          rel="noopener noreferrer"
          title="Abrir revista digital"
          className="absolute left-1/2 -translate-x-1/2 bottom-[108px] p-[10px] rounded-[12px] bg-white shadow-[0_14px_38px_rgba(0,0,0,0.48)] ring-2 ring-white/60 transition-transform duration-200 hover:scale-[1.03]"
        >
          <img
            src={qrUrl}
            alt="Código QR para abrir La Gaceta Educativa"
            draggable={false}
            className="w-[128px] h-[128px] block rounded-[4px]"
          />
        </a>
      )}
    </div>
  );
}

/**
 * Renderiza cualquiera de las 31 páginas nativas escalada con precisión geométrica
 * al tamaño exacto de pantalla o miniatura, manteniendo nitidez vectorial infinita.
 */
export const MagazinePage = memo(function MagazinePage({
  pageNumber,
  width,
  height,
  searchQuery = '',
  interactive = true,
  onOpenImage,
  className = '',
}) {
  const page = MAGAZINE_PAGES[pageNumber - 1];
  if (!page) return null;

  const scale = width / LOGICAL_WIDTH;
  const pageLabel = page.pageNum ? String(page.pageNum) : '';

  return (
    <div
      className={`relative overflow-hidden bg-[#f3f0e5] ${
        interactive ? 'select-text' : 'select-none pointer-events-none'
      } ${className}`}
      style={{
        width: `${width}px`,
        height: `${height}px`,
      }}
      aria-label={`Hoja ${pageNumber} de la revista`}
    >
      <div
        style={{
          width: `${LOGICAL_WIDTH}px`,
          height: `${LOGICAL_HEIGHT}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        {page.type === 'full-art' ? (
          <img
            src={page.src}
            alt={page.alt}
            draggable={false}
            className="w-full h-full object-cover block"
          />
        ) : page.type === 'back-cover' ? (
          <UserBackCover page={page} />
        ) : page.type === 'blank' ? (
          <EditorialFrame pageNum={page.pageNum} bgColor={page.bgColor || '#f3f4f3'}>
            <div className="h-full" />
          </EditorialFrame>
        ) : page.type === 'profesorado' ? (
          <ProfesoradoLayout
            page={page}
            query={searchQuery}
            interactive={interactive}
            onOpenImage={onOpenImage}
          />
        ) : page.type === 'activities' ? (
          <EditorialFrame pageNum={page.pageNum}>
            <InteractiveActivitiesPage page={page} interactive={interactive} />
          </EditorialFrame>
        ) : page.type === 'quiz' ? (
          <EditorialFrame pageNum={page.pageNum}>
            <InteractiveQuizPage page={page} interactive={interactive} />
          </EditorialFrame>
        ) : (
          <EditorialFrame pageNum={page.pageNum}>
            <div
              className={`h-full flex flex-col ${
                (page.left?.length || 0) > 0 && (page.right?.length || 0) > 0
                  ? 'justify-center'
                  : 'justify-start'
              }`}
            >
              <div className="grid grid-cols-2 gap-[24px] items-start">
                <ColumnBlocks
                  blocks={page.left || []}
                  query={searchQuery}
                  pageLabel={pageLabel}
                  interactive={interactive}
                  onOpenImage={onOpenImage}
                />
                <ColumnBlocks
                  blocks={page.right || []}
                  query={searchQuery}
                  pageLabel={pageLabel}
                  interactive={interactive}
                  onOpenImage={onOpenImage}
                />
              </div>
            </div>
          </EditorialFrame>
        )}
      </div>
    </div>
  );
});
