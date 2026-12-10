import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  FileUp,
  HelpCircle,
  Library,
  Moon,
  PlusCircle,
  RotateCcw,
  Share2,
  Sparkles,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import { MAGAZINE_PAGES } from '../data/magazinePages';
import { playPaperTurnSound } from '../utils/paperSound';
import { LibraryBackdrop } from './LibraryBackdrop';
import { AutoPdfThumb } from './UniversalPdfSheet';

function formatProgressPage(mag, sheet) {
  if (!sheet || sheet <= 1) return null;
  if (mag.kind === 'native') {
    const meta = MAGAZINE_PAGES[sheet - 1];
    if (meta?.pageNum) return `pág. ${meta.pageNum}`;
    if (sheet === MAGAZINE_PAGES.length) return 'contraportada';
  }
  return `pág. ${sheet}`;
}

/**
 * Lector visual de portadas en 3D (estilo Cover Flow) para deslizar entre
 * las revistas del repositorio y abrir la pestaña animada "Leer / No leer".
 */
export function LibraryView({
  catalog,
  activeMagazineId,
  progressMap = {},
  onOpenMagazine,
  onImportLocalPdf,
  onRemoveLocalPdf,
  localPdfError,
  onClearLocalPdfError,
  onOpenShareLibrary,
  onOpenHelp,
  modalOpen = false,
  darkDesk,
  onToggleDeskTheme,
}) {
  const initialIdx = Math.max(
    0,
    catalog.findIndex((m) => m.id === activeMagazineId),
  );

  const [activeIndex, setActiveIndex] = useState(initialIdx);
  const [selectedMag, setSelectedMag] = useState(null); // Revista abierta en la pestaña Leer / No leer
  const [isOpeningReader, setIsOpeningReader] = useState(false);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [isLoadingFile, setIsLoadingFile] = useState(false);

  // Estado de arrastre horizontal táctil / ratón
  const [dragOffset, setDragOffset] = useState(0);
  const dragRef = useRef({
    active: false,
    startX: 0,
    moved: false,
  });
  const dragDepthRef = useRef(0);
  const fileInputRef = useRef(null);
  const wheelLockRef = useRef(0);

  const total = catalog.length;
  const safeIndex = Math.min(activeIndex, Math.max(0, total - 1));
  const currentMag = catalog[safeIndex];

  useEffect(() => {
    if (activeIndex > total - 1) {
      setActiveIndex(Math.max(0, total - 1));
    }
  }, [activeIndex, total]);

  const handlePickedPdfFile = useCallback(
    async (file) => {
      if (!file || !onImportLocalPdf) return;
      setIsLoadingFile(true);
      try {
        const added = await onImportLocalPdf(file);
        if (added) {
          setSelectedMag(null);
        }
      } finally {
        setIsLoadingFile(false);
      }
    },
    [onImportLocalPdf],
  );

  const triggerFilePicker = useCallback(() => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  }, []);

  const goToIndex = useCallback(
    (nextIdx) => {
      const clamped = Math.max(0, Math.min(total - 1, nextIdx));
      if (clamped !== safeIndex) {
        setActiveIndex(clamped);
        playPaperTurnSound(clamped > safeIndex ? 'next' : 'prev');
      }
    },
    [safeIndex, total],
  );

  const goNext = useCallback(() => goToIndex(safeIndex + 1), [safeIndex, goToIndex]);
  const goPrev = useCallback(() => goToIndex(safeIndex - 1), [safeIndex, goToIndex]);

  const handleConfirmRead = useCallback(
    (mag, startFromCover = false) => {
      if (!mag || mag.status !== 'published' || isOpeningReader) return;
      playPaperTurnSound('next');
      setIsOpeningReader(true);
      const savedPage = progressMap[mag.id]?.lastPage || 1;
      const targetPage = startFromCover ? 1 : savedPage;
      setTimeout(() => {
        setIsOpeningReader(false);
        setSelectedMag(null);
        onOpenMagazine(mag.id, targetPage);
      }, 300);
    },
    [isOpeningReader, onOpenMagazine, progressMap],
  );

  // Navegación con teclado (← / → para deslizar, Enter para abrir pestaña, Esc para cerrar)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (modalOpen) return;
      if (selectedMag) {
        if (e.key === 'Escape') {
          e.preventDefault();
          setSelectedMag(null);
        } else if (e.key === 'Enter' && selectedMag.status === 'published') {
          e.preventDefault();
          handleConfirmRead(selectedMag);
        }
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Enter' && currentMag) {
        e.preventDefault();
        setSelectedMag(currentMag);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen, selectedMag, currentMag, goNext, goPrev, handleConfirmRead]);

  // Arrastre horizontal fluido (ratón o dedo) para deslizar portadas
  const handlePointerDown = (e) => {
    if (selectedMag) return;
    if (e.button !== undefined && e.button !== 0) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 8) {
      dragRef.current.moved = true;
    }
    setDragOffset(dx);
  };

  const handlePointerEnd = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    const dx = dragOffset;
    setDragOffset(0);

    if (dx < -55) {
      goNext();
    } else if (dx > 55) {
      goPrev();
    }
  };

  // Deslizamiento con rueda / trackpad
  const handleWheel = (e) => {
    if (selectedMag) return;
    const now = performance.now();
    if (now - wheelLockRef.current < 260) return;

    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (delta > 28) {
      wheelLockRef.current = now;
      goNext();
    } else if (delta < -28) {
      wheelLockRef.current = now;
      goPrev();
    }
  };

  const handleCoverClick = (mag, idx) => {
    if (dragRef.current.moved) return;
    if (idx !== safeIndex) {
      goToIndex(idx);
    } else {
      setSelectedMag(mag);
    }
  };

  // Arrastrar y soltar un archivo PDF desde el ordenador
  const handleStageDragEnter = (e) => {
    if (e.dataTransfer?.types?.includes('Files')) {
      e.preventDefault();
      dragDepthRef.current += 1;
      setIsDraggingFile(true);
    }
  };

  const handleStageDragOver = (e) => {
    if (e.dataTransfer?.types?.includes('Files')) {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
    }
  };

  const handleStageDragLeave = (e) => {
    if (e.dataTransfer?.types?.includes('Files')) {
      e.preventDefault();
      dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
      if (dragDepthRef.current === 0) {
        setIsDraggingFile(false);
      }
    }
  };

  const handleStageDrop = (e) => {
    if (e.dataTransfer?.files?.length) {
      e.preventDefault();
      dragDepthRef.current = 0;
      setIsDraggingFile(false);
      handlePickedPdfFile(e.dataTransfer.files[0]);
    }
  };

  const headerBg = darkDesk
    ? 'bg-stone-950/70 border-stone-800/80 text-stone-100'
    : 'bg-[#2a1f16]/62 border-amber-100/15 text-[#faf4e8]';

  const subtleBtn = darkDesk
    ? 'text-stone-300 hover:text-white hover:bg-stone-800/80'
    : 'text-amber-100/85 hover:text-white hover:bg-white/12';

  const navBtnStyle = darkDesk
    ? 'bg-stone-950/75 hover:bg-stone-900 text-stone-100 border-stone-700/80 shadow-xl'
    : 'bg-[#2a1f16]/72 hover:bg-[#2a1f16]/90 text-amber-50 border-amber-100/25 shadow-xl';

  const muted = darkDesk ? 'text-stone-400' : 'text-amber-100/75';
  const modalMuted = darkDesk ? 'text-stone-400' : 'text-stone-500';
  const modalSubtleBtn = darkDesk
    ? 'text-stone-300 hover:text-white hover:bg-stone-800'
    : 'text-stone-600 hover:text-stone-950 hover:bg-stone-200/75';

  return (
    <div
      onDragEnter={handleStageDragEnter}
      onDragOver={handleStageDragOver}
      onDragLeave={handleStageDragLeave}
      onDrop={handleStageDrop}
      className={`relative h-screen w-screen flex flex-col overflow-hidden transition-colors duration-300 select-none ${
        darkDesk ? 'desk-dark text-stone-100' : 'desk-warm text-[#faf4e8]'
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handlePickedPdfFile(f);
        }}
      />

      <LibraryBackdrop darkDesk={darkDesk} mode="library" />

      {/* Zona visual al arrastrar un PDF desde el ordenador */}
      {isDraggingFile && (
        <div className="fixed inset-4 z-50 rounded-3xl border-2 border-dashed border-amber-300/90 bg-stone-950/72 backdrop-blur-md flex flex-col items-center justify-center gap-3 text-center p-6 pointer-events-none anim-cover-backdrop">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-300/40 flex items-center justify-center text-amber-200">
            <FileUp className="w-8 h-8" />
          </div>
          <p className="font-editorial text-2xl font-semibold text-amber-50">
            Suelta tu PDF aquí
          </p>
          <p className="text-xs sm:text-sm text-amber-100/80 max-w-sm">
            Se abrirá al instante en el visor 3D (vista previa local en tu navegador)
          </p>
        </div>
      )}

      {/* Cabecera minimalista de la librería */}
      <header
        className={`relative z-30 flex items-center justify-between gap-2 sm:gap-3 px-4 sm:px-6 h-14 border-b backdrop-blur-md shrink-0 ${headerBg}`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-amber-300/20 text-amber-200 ring-1 ring-amber-200/30">
            <Library className="w-4 h-4" />
          </div>
          <div className="min-w-0 leading-tight">
            <h1 className="font-editorial font-semibold text-base sm:text-[17px] truncate">
              Biblioteca STEAM
            </h1>
            <p className={`text-[11px] truncate hidden sm:block ${muted}`}>
              Desliza para explorar los proyectos del grupo
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border bg-black/25 border-amber-100/20 text-amber-100/90">
            {safeIndex + 1} / {total} proyectos
          </span>

          <button
            type="button"
            onClick={triggerFilePicker}
            disabled={isLoadingFile}
            title="Probar un archivo PDF desde tu dispositivo"
            aria-label="Probar PDF local"
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-300/18 hover:bg-amber-300/28 text-amber-100 border border-amber-200/25 transition-colors cursor-pointer disabled:opacity-50"
          >
            <FileUp className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">{isLoadingFile ? 'Cargando…' : 'Probar PDF'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenShareLibrary}
            title="Compartir Biblioteca y código QR"
            aria-label="Compartir Biblioteca y código QR"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${subtleBtn}`}
          >
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">Compartir</span>
          </button>

          <button
            type="button"
            onClick={onToggleDeskTheme}
            title={darkDesk ? 'Cambiar a biblioteca de tarde' : 'Cambiar a biblioteca nocturna'}
            aria-label="Cambiar ambiente de biblioteca"
            className={`p-2 rounded-lg transition-colors cursor-pointer ${subtleBtn}`}
          >
            {darkDesk ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenHelp}
            title="Ayuda, trucos y atajos (?)"
            aria-label="Ayuda, trucos y atajos"
            className={`p-2 rounded-lg transition-colors cursor-pointer ${subtleBtn}`}
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Aviso temporal si un archivo seleccionado no es PDF válido */}
      {localPdfError && (
        <div className="relative z-40 mx-auto mt-3 px-4">
          <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-red-950/90 border border-red-400/40 text-red-100 text-xs shadow-xl backdrop-blur-md">
            <span>{localPdfError}</span>
            <button
              type="button"
              onClick={onClearLocalPdfError}
              className="p-1 rounded hover:bg-white/10 cursor-pointer"
              aria-label="Cerrar aviso"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Escenario principal 3D: Lector de portadas deslizable */}
      <main
        className="relative z-10 flex-1 flex flex-col items-center justify-between overflow-hidden py-5 sm:py-7 px-4"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onPointerLeave={handlePointerEnd}
        onWheel={handleWheel}
        style={{ touchAction: 'pan-y' }}
      >
        {/* Halo luminoso editorial detrás de la portada central */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full blur-3xl transition-opacity duration-500 ${
            darkDesk ? 'bg-amber-500/10' : 'bg-amber-200/45'
          }`}
        />

        {/* Botones laterales flotantes */}
        <button
          type="button"
          onClick={goPrev}
          disabled={safeIndex === 0}
          aria-label="Proyecto anterior"
          title="Proyecto anterior (←)"
          className={`absolute left-3 sm:left-7 top-[46%] -translate-y-1/2 z-30 w-11 h-11 rounded-full border backdrop-blur-md flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer disabled:opacity-25 disabled:cursor-not-allowed ${navBtnStyle}`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={goNext}
          disabled={safeIndex === total - 1}
          aria-label="Proyecto siguiente"
          title="Proyecto siguiente (→)"
          className={`absolute right-3 sm:right-7 top-[46%] -translate-y-1/2 z-30 w-11 h-11 rounded-full border backdrop-blur-md flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer disabled:opacity-25 disabled:cursor-not-allowed ${navBtnStyle}`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Pista 3D Cover Flow */}
        <div
          className="relative flex-1 w-full max-w-6xl flex items-center justify-center cursor-grab active:cursor-grabbing"
          style={{ perspective: '1600px' }}
        >
          {catalog.map((mag, idx) => {
            const diff = idx - safeIndex;
            const absDiff = Math.abs(diff);
            if (absDiff > 3) return null;

            const isCenter = diff === 0;
            const isPublished = mag.status === 'published';
            const magProgress = progressMap[mag.id] || {};
            const resumeLabel = isPublished ? formatProgressPage(mag, magProgress.lastPage) : null;
            const savedCount = isPublished ? magProgress.bookmarks?.length || 0 : 0;

            // Geometría 3D Cover Flow reactiva al arrastre
            const dragFraction = Math.max(-1, Math.min(1, dragOffset / 240));
            const effectiveDiff = diff + dragFraction;
            const effectiveAbs = Math.abs(effectiveDiff);

            const spacing = 245;
            const translateX =
              effectiveDiff === 0
                ? 0
                : Math.sign(effectiveDiff) *
                  (Math.min(1, effectiveAbs) * spacing +
                    Math.max(0, effectiveAbs - 1) * 145);

            const translateZ = -effectiveAbs * 115;
            const rotateY = Math.max(-44, Math.min(44, -effectiveDiff * 34));
            const scale = isCenter
              ? 1.04 - Math.abs(dragFraction) * 0.1
              : Math.max(0.66, 0.86 - Math.max(0, effectiveAbs - 1) * 0.12);
            const opacity = Math.max(0.28, 1 - effectiveAbs * 0.28);
            const zIndex = 20 - absDiff;

            return (
              <div
                key={mag.id}
                onClick={() => handleCoverClick(mag, idx)}
                role="button"
                tabIndex={isCenter ? 0 : -1}
                aria-label={`${mag.title} — ${isCenter ? 'Pulsa para abrir opciones de lectura' : 'Centrar portada'}`}
                className="absolute flex flex-col items-center cursor-pointer focus:outline-none"
                style={{
                  zIndex,
                  opacity,
                  transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  transition: dragRef.current.active
                    ? 'none'
                    : 'transform 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease',
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Contenedor de portada física A4 */}
                <div className="group flex flex-col items-center w-[215px] sm:w-[255px] md:w-[285px]">
                  {/* Envoltorio ceñido exclusivamente a la portada (evita que el borde sobresalga abajo) */}
                  <div className="relative w-full aspect-[596/842]">
                    {/* Grosor lateral de hojas perfectamente alineado con la portada */}
                    <div
                      aria-hidden="true"
                      className="absolute top-[4px] bottom-[4px] -right-[5px] w-[5px] rounded-r-[3px] border-y border-r border-stone-500/45 bg-gradient-to-l from-[#d6cfc0] via-[#ede8dc] to-[#dfd8c8]"
                    />

                    <div
                      className={`relative w-full h-full rounded-r-[8px] rounded-l-[3px] overflow-hidden cover-spine transition-shadow duration-300 ${
                        darkDesk ? 'magazine-shadow-dark' : 'magazine-shadow-warm'
                      } ${
                        isCenter
                          ? darkDesk
                            ? 'ring-2 ring-amber-400/55'
                            : 'ring-2 ring-amber-200/75'
                          : ''
                      }`}
                    >
                      {mag.cover ? (
                        <img
                          src={mag.cover}
                          alt={`Portada de ${mag.title}`}
                          draggable={false}
                          className="w-full h-full object-cover block"
                        />
                      ) : isPublished && mag.kind === 'pdf' && mag.pdfUrl ? (
                        <AutoPdfThumb
                          pdfUrl={mag.pdfUrl}
                          pageNumber={1}
                          alt={`Portada de ${mag.title}`}
                        />
                      ) : (
                        <div
                          className={`w-full h-full bg-gradient-to-br ${mag.accent} p-6 flex flex-col justify-between text-white/95`}
                        >
                          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75">
                            <span>Revista STEAM</span>
                            <span>{mag.year}</span>
                          </div>
                          <div className="my-auto text-center space-y-3">
                            <div className="w-14 h-14 mx-auto rounded-full border border-dashed border-white/45 bg-white/10 flex items-center justify-center">
                              <PlusCircle className="w-6 h-6 text-white/85" />
                            </div>
                            <p className="font-editorial text-xl font-semibold leading-snug">
                              {mag.title}
                            </p>
                            <p className="text-xs text-white/75 leading-relaxed">
                              Espacio reservado para el portafolio de un compañero o compañera
                            </p>
                          </div>
                          <div className="pt-3 border-t border-white/20 text-[10px] text-center uppercase tracking-widest text-white/70">
                            Próximamente
                          </div>
                        </div>
                      )}

                      {/* Etiqueta superior izquierda: progreso de lectura / marcapáginas */}
                      {(resumeLabel || savedCount > 0) && (
                        <div className="absolute top-3 left-3 z-10 flex flex-col items-start gap-1">
                          {resumeLabel && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-600/95 text-white text-[10px] font-semibold shadow-md backdrop-blur-sm">
                              Seguir · {resumeLabel}
                            </span>
                          )}
                          {savedCount > 0 && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stone-900/78 text-amber-200 text-[10px] font-semibold shadow backdrop-blur-sm">
                              <Bookmark className="w-2.5 h-2.5 fill-current" />
                              {savedCount}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Etiqueta superior de disponibilidad */}
                      <div className="absolute top-3 right-3 z-10">
                        {mag.isLocalPreview ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-600/92 text-white text-[10.5px] font-semibold shadow-md backdrop-blur-sm">
                            Vista previa
                          </span>
                        ) : isPublished ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-600/92 text-white text-[10.5px] font-semibold shadow-md backdrop-blur-sm">
                            Disponible
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-stone-900/72 text-stone-200 text-[10.5px] font-medium backdrop-blur-sm">
                            Próximamente
                          </span>
                        )}
                      </div>

                      {/* Indicación sutil al pasar sobre la portada centrada */}
                      {isCenter && (
                        <div className="absolute inset-x-0 bottom-0 z-10 p-3 bg-gradient-to-t from-black/75 via-black/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#fbf8f2] text-stone-900 text-xs font-semibold shadow-lg">
                            <BookOpen className="w-3.5 h-3.5 text-amber-700" />
                            Pulsa para abrir
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Sombra suave proyectada sobre la estantería */}
                  <div
                    aria-hidden="true"
                    className={`mx-auto mt-2.5 h-2.5 rounded-full blur-md transition-all duration-300 ${
                      isCenter ? 'w-[86%] opacity-65' : 'w-[70%] opacity-30'
                    } bg-stone-950/70`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Balda de madera cálida sutil debajo de las portadas */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-10 w-[min(92vw,960px)] h-3 -mt-3 mb-3 rounded-full bg-gradient-to-b from-[#a77e56]/85 via-[#6e4e32]/90 to-[#3d2918]/95 shadow-[0_14px_26px_rgba(0,0,0,0.45)] ring-1 ring-amber-200/20"
        />

        {/* Información animada de la portada seleccionada + indicador de puntos */}
        <div className="relative z-20 flex flex-col items-center text-center gap-2.5 w-full max-w-lg px-5 py-3 rounded-2xl bg-[#241a12]/55 border border-amber-100/15 backdrop-blur-md shadow-xl">
          <div key={currentMag.id} className="anim-caption-up space-y-0.5">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold leading-tight text-[#fff9ef]">
              {currentMag.title}
            </h2>
            <p className="text-xs sm:text-sm text-amber-100/80">
              {currentMag.author}
              {currentMag.pagesCount ? ` · ${currentMag.pagesCount} páginas` : ` · ${currentMag.course}`}
            </p>
          </div>

          {/* Puntos clicables para saltar rápidamente entre portadas */}
          <div className="flex items-center gap-2 pt-0.5" role="tablist" aria-label="Proyectos disponibles">
            {catalog.map((mag, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={mag.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={mag.title}
                  onClick={() => goToIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    active
                      ? 'w-7 bg-amber-300'
                      : 'w-2 bg-amber-100/35 hover:bg-amber-100/70'
                  }`}
                />
              );
            })}
          </div>

          <p className="text-[11px] hidden sm:block text-amber-100/65">
            Desliza con el ratón o flechas ← → · Pulsa la portada central para decidir si leerla
          </p>
        </div>
      </main>

      {/* =====================================================================
          PESTAÑA ANIMADA AL HACER CLIC EN LA PORTADA: «LEER» / «NO LEER»
         ===================================================================== */}
      {selectedMag && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-950/72 backdrop-blur-md anim-cover-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Opciones para ${selectedMag.title}`}
          onClick={() => !isOpeningReader && setSelectedMag(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-2xl rounded-3xl border overflow-hidden shadow-2xl anim-cover-sheet ${
              darkDesk
                ? 'bg-stone-900/96 border-stone-700/90 text-stone-100'
                : 'bg-[#fbf8f2]/98 border-stone-300 text-stone-900'
            }`}
          >
            {/* Botón cerrar discreto */}
            <button
              type="button"
              onClick={() => setSelectedMag(null)}
              aria-label="Cerrar pestaña"
              className={`absolute top-4 right-4 z-20 p-2 rounded-full transition-colors cursor-pointer ${modalSubtleBtn}`}
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-[230px_1fr] gap-6 p-6 sm:p-8 items-center">
              {/* Miniatura 3D de la portada entreabriéndose con animación */}
              <div className="flex items-center justify-center" style={{ perspective: '1400px' }}>
                <div className="relative w-[175px] sm:w-[205px] aspect-[596/842]">
                  {/* Primera hoja interior asomando al entreabrir la portada */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-r-[7px] rounded-l-[2px] bg-[#f3f0e5] border border-stone-300 shadow-inner flex flex-col justify-between p-4"
                  >
                    <div className="h-1.5 w-12 rounded bg-stone-300" />
                    <div className="space-y-2 opacity-40">
                      <div className="h-2 w-full rounded bg-stone-400" />
                      <div className="h-2 w-5/6 rounded bg-stone-400" />
                      <div className="h-2 w-4/6 rounded bg-stone-400" />
                    </div>
                    <div className="h-1.5 w-16 ml-auto rounded bg-stone-300" />
                  </div>

                  {/* Tapa frontal girando suavemente sobre el lomo izquierdo */}
                  <div
                    className={`relative w-full h-full rounded-r-[7px] rounded-l-[2px] overflow-hidden cover-spine shadow-2xl ${
                      isOpeningReader ? 'anim-cover-entering' : 'anim-cover-crack'
                    }`}
                    style={{ transformOrigin: 'left center' }}
                  >
                    {selectedMag.cover ? (
                      <img
                        src={selectedMag.cover}
                        alt={selectedMag.title}
                        draggable={false}
                        className="w-full h-full object-cover block"
                      />
                    ) : selectedMag.status === 'published' &&
                      selectedMag.kind === 'pdf' &&
                      selectedMag.pdfUrl ? (
                      <AutoPdfThumb
                        pdfUrl={selectedMag.pdfUrl}
                        pageNumber={1}
                        alt={selectedMag.title}
                      />
                    ) : (
                      <div
                        className={`w-full h-full bg-gradient-to-br ${selectedMag.accent} p-5 flex flex-col justify-center items-center text-center text-white`}
                      >
                        <PlusCircle className="w-8 h-8 mb-2 opacity-85" />
                        <span className="font-editorial text-base font-semibold">
                          {selectedMag.title}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Contenido de la pestaña + Selector Leer / No leer */}
              <div className="flex flex-col justify-between gap-5 text-center sm:text-left">
                <div className="space-y-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                      selectedMag.isLocalPreview
                        ? darkDesk
                          ? 'bg-indigo-500/20 text-indigo-300'
                          : 'bg-indigo-700/12 text-indigo-800'
                        : selectedMag.status === 'published'
                          ? darkDesk
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-emerald-700/12 text-emerald-800'
                          : darkDesk
                            ? 'bg-stone-800 text-stone-300'
                            : 'bg-stone-200 text-stone-600'
                    }`}
                  >
                    <Sparkles className="w-3 h-3" />
                    {selectedMag.isLocalPreview
                      ? `${selectedMag.pagesCount} páginas · Vista previa local`
                      : selectedMag.status === 'published'
                        ? `${selectedMag.pagesCount} páginas · Edición interactiva`
                        : 'Espacio disponible próximamente'}
                  </span>

                  <h3 className="font-editorial text-2xl sm:text-[26px] font-semibold leading-tight">
                    {selectedMag.title}
                  </h3>
                  <p className={`text-xs font-medium uppercase tracking-wider ${modalMuted}`}>
                    {selectedMag.author} · {selectedMag.course}
                  </p>
                  <p className={`text-sm leading-relaxed pt-1 ${modalMuted}`}>
                    {selectedMag.description}
                  </p>
                </div>

                {/* Pestaña / Botonera destacada: LEER — NO LEER */}
                {(() => {
                  const selProgress = progressMap[selectedMag.id] || {};
                  const selResume =
                    selectedMag.status === 'published'
                      ? formatProgressPage(selectedMag, selProgress.lastPage)
                      : null;

                  return (
                    <div className="space-y-2.5 pt-1">
                      <p className={`text-[11px] font-semibold uppercase tracking-widest ${modalMuted}`}>
                        {selResume
                          ? `Lo dejaste en ${selResume} · ¿Continuar?`
                          : '¿Quieres abrir esta revista?'}
                      </p>

                      {selectedMag.status === 'published' ? (
                        <div
                          className={`grid grid-cols-2 gap-2.5 p-1.5 rounded-2xl border ${
                            darkDesk
                              ? 'bg-stone-950/75 border-stone-800'
                              : 'bg-stone-200/65 border-stone-300/80'
                          }`}
                        >
                          <button
                            type="button"
                            disabled={isOpeningReader}
                            onClick={() => handleConfirmRead(selectedMag, false)}
                            className={`inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                              darkDesk
                                ? 'bg-amber-500 text-stone-950 hover:bg-amber-400 shadow-lg hover:scale-[1.02] active:scale-[0.98]'
                                : 'bg-stone-900 text-amber-50 hover:bg-stone-800 shadow-md hover:scale-[1.02] active:scale-[0.98]'
                            }`}
                          >
                            <BookOpen className="w-4 h-4" />
                            <span>{selResume ? 'Seguir leyendo' : 'Leer'}</span>
                          </button>

                          <button
                            type="button"
                            disabled={isOpeningReader}
                            onClick={() => setSelectedMag(null)}
                            className={`inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                              darkDesk
                                ? 'bg-stone-800 text-stone-200 hover:bg-stone-700 active:scale-[0.98]'
                                : 'bg-white text-stone-700 hover:bg-stone-100 shadow-sm active:scale-[0.98]'
                            }`}
                          >
                            <X className="w-4 h-4" />
                            <span>No leer</span>
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-col sm:flex-row gap-2.5">
                          <button
                            type="button"
                            onClick={triggerFilePicker}
                            className={`flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                              darkDesk
                                ? 'bg-amber-500 text-stone-950 hover:bg-amber-400 shadow-lg'
                                : 'bg-stone-900 text-amber-50 hover:bg-stone-800 shadow-md'
                            }`}
                          >
                            <FileUp className="w-4 h-4" />
                            <span>Probar un PDF aquí</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedMag(null)}
                            className={`inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer border ${
                              darkDesk
                                ? 'bg-stone-800 border-stone-700 text-stone-200 hover:bg-stone-700'
                                : 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100'
                            }`}
                          >
                            <X className="w-4 h-4" />
                            <span>Cerrar</span>
                          </button>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
                        {selResume && (
                          <button
                            type="button"
                            onClick={() => handleConfirmRead(selectedMag, true)}
                            className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer ${modalMuted} hover:text-amber-700`}
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Empezar desde la portada</span>
                          </button>
                        )}
                        {selectedMag.isLocalPreview && (
                          <button
                            type="button"
                            onClick={() => {
                              const idToDrop = selectedMag.id;
                              setSelectedMag(null);
                              onRemoveLocalPdf?.(idToDrop);
                            }}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-red-500 hover:text-red-400 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Quitar de la estantería</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
