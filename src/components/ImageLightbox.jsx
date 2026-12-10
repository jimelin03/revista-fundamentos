import { useEffect, useState } from 'react';
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';

/**
 * Visor ampliado (Lightbox) para inspeccionar en grande cualquier imagen,
 * fotografía, pizarra o diagrama de la revista con zoom y navegación.
 */
export function ImageLightbox({
  items,
  activeIndex,
  onChangeIndex,
  onClose,
}) {
  const [scale, setScale] = useState(1);
  const [naturalSize, setNaturalSize] = useState(null);

  const isOpen = activeIndex !== null && items && items[activeIndex];
  const current = isOpen ? items[activeIndex] : null;
  const hasMultiple = items && items.length > 1;

  // Reiniciar zoom y dimensiones medidas al cambiar de imagen o cerrar
  useEffect(() => {
    setScale(1);
    setNaturalSize(null);
  }, [activeIndex]);

  // Atajos de teclado dentro del visor ampliado
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowRight' && hasMultiple) {
        e.preventDefault();
        e.stopPropagation();
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft' && hasMultiple) {
        e.preventDefault();
        e.stopPropagation();
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        e.stopPropagation();
        setScale((s) => Math.min(3, Number((s + 0.5).toFixed(2))));
      } else if (e.key === '-') {
        e.preventDefault();
        e.stopPropagation();
        setScale((s) => Math.max(1, Number((s - 0.5).toFixed(2))));
      } else if (e.key === '0') {
        e.preventDefault();
        e.stopPropagation();
        setScale(1);
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isOpen, hasMultiple, activeIndex, items, onChangeIndex, onClose]);

  if (!current) return null;

  const toggleQuickZoom = () => {
    setScale((s) => (s > 1 ? 1 : 2));
  };

  // Ajuste proporcional ceñido al recuadro (sin bandas vacías y sin pixelar iconos pequeños)
  const computeDisplayStyle = () => {
    const heightRatio = current.href ? 0.67 : 0.74;
    if (!naturalSize) {
      return {
        maxWidth: 'min(82vw, 1020px)',
        maxHeight: `${Math.round(heightRatio * 100)}vh`,
        width: 'auto',
        height: 'auto',
      };
    }
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    const maxW = Math.min(vw * 0.82, 1040);
    const maxH = vh * heightRatio;
    const fitScale = Math.min(maxW / naturalSize.w, maxH / naturalSize.h, 2.2);
    const baseW = Math.round(naturalSize.w * fitScale);
    const baseH = Math.round(naturalSize.h * fitScale);
    return {
      width: `${Math.round(baseW * scale)}px`,
      height: `${Math.round(baseH * scale)}px`,
      maxWidth: 'none',
      maxHeight: 'none',
    };
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-stone-950/88 backdrop-blur-md text-stone-100 anim-lightbox-in"
      role="dialog"
      aria-modal="true"
      aria-label={current.alt || 'Imagen ampliada'}
      onClick={onClose}
    >
      {/* Barra superior del lightbox */}
      <div
        className="flex items-center justify-between gap-3 px-4 sm:px-6 h-14 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0 flex items-center gap-2.5">
          {current.pageLabel && (
            <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-xs font-semibold shrink-0">
              {current.pageLabel}
            </span>
          )}
          <span className="text-xs sm:text-sm font-medium text-stone-200 truncate">
            {current.alt || 'Imagen de la revista'}
          </span>
          {hasMultiple && (
            <span className="text-xs text-stone-400 tabular-nums shrink-0">
              ({activeIndex + 1}/{items.length})
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <div className="flex items-center rounded-xl bg-stone-900/90 border border-stone-700/80 px-1 py-0.5">
            <button
              type="button"
              onClick={() => setScale((s) => Math.max(1, Number((s - 0.5).toFixed(2))))}
              disabled={scale <= 1}
              title="Alejar (-)"
              aria-label="Alejar imagen"
              className="p-1.5 rounded-lg text-stone-300 hover:text-white hover:bg-stone-800 disabled:opacity-35 cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs font-semibold tabular-nums text-stone-200">
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setScale((s) => Math.min(3, Number((s + 0.5).toFixed(2))))}
              disabled={scale >= 3}
              title="Acercar (+)"
              aria-label="Acercar imagen"
              className="p-1.5 rounded-lg text-stone-300 hover:text-white hover:bg-stone-800 disabled:opacity-35 cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            {scale > 1 && (
              <button
                type="button"
                onClick={() => setScale(1)}
                title="Restablecer zoom (0)"
                aria-label="Restablecer zoom"
                className="p-1.5 rounded-lg text-stone-300 hover:text-white hover:bg-stone-800 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            title="Cerrar (Esc)"
            aria-label="Cerrar imagen ampliada"
            className="p-2 rounded-xl bg-stone-900/90 border border-stone-700/80 text-stone-200 hover:text-white hover:bg-stone-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Área central de la imagen */}
      <div
        className={`relative flex-1 min-h-0 flex items-center justify-center overflow-auto thin-scroll px-6 sm:px-16 ${
          current.href ? 'pb-3' : 'pb-6'
        }`}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex - 1 + items.length) % items.length);
            }}
            title="Imagen anterior (←)"
            aria-label="Imagen anterior"
            className="fixed left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-stone-900/85 hover:bg-stone-800 border border-stone-700/80 flex items-center justify-center text-white shadow-xl cursor-pointer transition-transform hover:scale-105"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div
          className="m-auto rounded-xl bg-[#f3f0e5] p-3 sm:p-4 shadow-2xl ring-1 ring-white/15"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={current.src}
            alt={current.alt || 'Imagen ampliada'}
            draggable={false}
            onLoad={(e) => {
              const { naturalWidth, naturalHeight } = e.currentTarget;
              if (naturalWidth && naturalHeight) {
                setNaturalSize({ w: naturalWidth, h: naturalHeight });
              }
            }}
            onClick={toggleQuickZoom}
            title={scale > 1 ? 'Clic para ajustar' : 'Clic para ampliar 200%'}
            className={`block rounded-md object-contain transition-all duration-200 ${
              scale > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
            }`}
            style={computeDisplayStyle()}
          />
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex + 1) % items.length);
            }}
            title="Siguiente imagen (→)"
            aria-label="Siguiente imagen"
            className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-stone-900/85 hover:bg-stone-800 border border-stone-700/80 flex items-center justify-center text-white shadow-xl cursor-pointer transition-transform hover:scale-105"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Botón verde «Abrir enlace» cuando la imagen lleva un enlace asociado */}
      {current.href && (
        <div
          className="flex items-center justify-center pt-1 pb-2.5 shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          <a
            href={current.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-b from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 active:scale-[0.98] text-white text-sm font-semibold tracking-wide shadow-[0_12px_30px_-6px_rgba(16,185,129,0.6)] ring-1 ring-emerald-300/45 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Abrir enlace</span>
            <ExternalLink className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      )}

      {/* Pie discreto con ayuda rápida */}
      <div
        className="text-center pb-3 text-[11px] text-stone-400 select-none shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        Clic sobre la imagen para ampliar/ajustar · {hasMultiple ? '← / → para cambiar de imagen · ' : ''}Esc o clic fuera para cerrar
      </div>
    </div>
  );
}
