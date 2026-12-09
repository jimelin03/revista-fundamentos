import { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Images,
} from 'lucide-react';
import { PAGE_TITLES } from '../data/magazineIndex';

export function BottomBar({
  currentPage,
  activePages,
  numPages,
  canPrev,
  canNext,
  onFirst,
  onPrev,
  onNext,
  onLast,
  onGoToPage,
  showThumbnails,
  onToggleThumbnails,
  darkDesk,
  isPdfMagazine = false,
  magazineTitle = '',
}) {
  const [editingPage, setEditingPage] = useState(false);
  const [inputValue, setInputValue] = useState(String(currentPage));

  useEffect(() => {
    setInputValue(String(currentPage));
  }, [currentPage]);

  const surface = darkDesk
    ? 'bg-stone-900/90 border-stone-800/90 text-stone-100'
    : 'bg-[#f8f5ee]/92 border-stone-300/80 text-stone-800';

  const subtleBtn = darkDesk
    ? 'text-stone-300 hover:text-white hover:bg-stone-800'
    : 'text-stone-600 hover:text-stone-950 hover:bg-stone-200/80';

  const activeBtn = darkDesk
    ? 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-500/40'
    : 'bg-amber-700/12 text-amber-900 ring-1 ring-amber-700/30';

  const mutedText = darkDesk ? 'text-stone-400' : 'text-stone-500';

  const sliderTrackBg = darkDesk
    ? `linear-gradient(to right, #d97706 0%, #d97706 ${((currentPage - 1) / Math.max(1, numPages - 1)) * 100}%, #44403c ${((currentPage - 1) / Math.max(1, numPages - 1)) * 100}%, #44403c 100%)`
    : `linear-gradient(to right, #b45309 0%, #b45309 ${((currentPage - 1) / Math.max(1, numPages - 1)) * 100}%, #d6d0c4 ${((currentPage - 1) / Math.max(1, numPages - 1)) * 100}%, #d6d0c4 100%)`;

  const handleSubmitPage = (e) => {
    e.preventDefault();
    const parsed = parseInt(inputValue, 10);
    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= numPages) {
      onGoToPage(parsed);
    } else {
      setInputValue(String(currentPage));
    }
    setEditingPage(false);
  };

  const pageLabel =
    activePages.length === 2
      ? `Página ${activePages[0]}–${activePages[1]} de ${numPages}`
      : `Página ${currentPage} de ${numPages}`;

  const currentSectionTitle = isPdfMagazine
    ? magazineTitle
    : PAGE_TITLES[activePages[0]] || PAGE_TITLES[currentPage] || '';

  return (
    <footer
      className={`relative z-30 flex items-center justify-between gap-3 px-3 sm:px-5 h-14 border-t backdrop-blur-md transition-colors duration-200 ${surface}`}
    >
      {/* Izquierda: Controles de navegación rápidos */}
      <div className="flex items-center gap-0.5 shrink-0">
        <button
          type="button"
          onClick={onFirst}
          disabled={!canPrev}
          title="Primera página (Inicio)"
          aria-label="Primera página"
          className={`p-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed hidden sm:inline-flex ${subtleBtn}`}
        >
          <ChevronsLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onPrev}
          disabled={!canPrev}
          title="Página anterior (←)"
          aria-label="Página anterior"
          className={`p-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${subtleBtn}`}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {editingPage ? (
          <form onSubmit={handleSubmitPage} className="inline-flex items-center mx-1">
            <input
              type="number"
              min={1}
              max={numPages}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onBlur={handleSubmitPage}
              autoFocus
              className={`w-14 px-2 py-1 text-xs font-semibold text-center rounded-md border outline-none tabular-nums ${
                darkDesk
                  ? 'bg-stone-950 border-amber-500/60 text-white'
                  : 'bg-white border-amber-700/60 text-stone-900'
              }`}
            />
            <span className={`ml-1.5 text-xs tabular-nums ${mutedText}`}>
              de {numPages}
            </span>
          </form>
        ) : (
          <button
            type="button"
            onClick={() => setEditingPage(true)}
            title="Haz clic para saltar a un número de página"
            className={`px-2.5 py-1 mx-0.5 rounded-lg text-xs sm:text-[13px] font-medium tabular-nums transition-colors cursor-pointer whitespace-nowrap ${subtleBtn}`}
          >
            {pageLabel}
          </button>
        )}

        <button
          type="button"
          onClick={onNext}
          disabled={!canNext}
          title="Página siguiente (→)"
          aria-label="Página siguiente"
          className={`p-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${subtleBtn}`}
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onLast}
          disabled={!canNext}
          title="Última página (Fin)"
          aria-label="Última página"
          className={`p-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed hidden sm:inline-flex ${subtleBtn}`}
        >
          <ChevronsRight className="w-4 h-4" />
        </button>
      </div>

      {/* Centro: Deslizador de progreso + título de la página actual */}
      <div className="flex-1 max-w-xl flex flex-col justify-center gap-1 min-w-0">
        <input
          type="range"
          min={1}
          max={Math.max(1, numPages)}
          value={currentPage}
          onChange={(e) => onGoToPage(Number(e.target.value))}
          aria-label="Deslizador de páginas"
          className="editorial-slider w-full cursor-pointer"
          style={{ background: sliderTrackBg }}
        />
        {currentSectionTitle && (
          <span
            className={`hidden md:block text-[11px] text-center truncate leading-none ${mutedText}`}
          >
            {currentSectionTitle}
          </span>
        )}
      </div>

      {/* Derecha: Botón de tira de miniaturas */}
      <div className="flex items-center shrink-0">
        <button
          type="button"
          onClick={onToggleThumbnails}
          title="Mostrar u ocultar barra de miniaturas"
          aria-expanded={showThumbnails}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
            showThumbnails ? activeBtn : subtleBtn
          }`}
        >
          <Images className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Miniaturas</span>
        </button>
      </div>
    </footer>
  );
}
