import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MagazinePage, LOGICAL_WIDTH, LOGICAL_HEIGHT } from './components/MagazinePage';
import { PageFlipOverlay } from './components/PageFlipOverlay';
import { SearchPopover } from './components/SearchPopover';
import { LaserPointerOverlay } from './components/LaserPointerOverlay';
import { ImageLightbox } from './components/ImageLightbox';
import { TopBar } from './components/TopBar';
import { BottomBar } from './components/BottomBar';
import { SidebarIndex } from './components/SidebarIndex';
import { ThumbnailBar } from './components/ThumbnailBar';
import { MAGAZINE_PAGES } from './data/magazinePages';
import { playPaperTurnSound } from './utils/paperSound';

const PDF_URL = `${import.meta.env.BASE_URL}${encodeURIComponent('Revista fundamentos.pdf')}`;
const TOTAL_PAGES = MAGAZINE_PAGES.length;
const ASPECT_RATIO = LOGICAL_WIDTH / LOGICAL_HEIGHT;
const MIN_ZOOM = 0.6;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.2;

/**
 * Recopila las URLs de imágenes usadas en una página para precargarlas en caché del navegador.
 */
function collectPageImages(page) {
  if (!page) return [];
  const urls = [];
  if (page.src) urls.push(page.src);
  if (page.teachers) {
    page.teachers.forEach((t) => t.image && urls.push(t.image));
  }
  const scanBlocks = (blocks = []) => {
    for (const b of blocks) {
      if (b.src) urls.push(b.src);
      if (b.items) {
        b.items.forEach((it) => {
          if (it.src) urls.push(it.src);
          if (it.icon) urls.push(it.icon);
        });
      }
      if (b.top?.image) urls.push(b.top.image);
      if (b.bottom?.image) urls.push(b.bottom.image);
    }
  };
  scanBlocks(page.left);
  scanBlocks(page.right);
  return urls;
}

function collectZoomableImages(page) {
  if (!page) return [];
  const label = page.pageNum ? String(page.pageNum) : '';
  const list = [];
  if (page.type === 'profesorado' && page.teachers) {
    page.teachers.forEach((t) => {
      if (t.image) list.push({ src: t.image, alt: t.name, pageLabel: label });
    });
  }
  const scanBlocks = (blocks = []) => {
    for (const b of blocks) {
      if (b.kind === 'image' && b.src && !b.href) {
        list.push({ src: b.src, alt: b.alt || 'Imagen de la revista', pageLabel: label });
      } else if (b.kind === 'icon-list' && b.items) {
        b.items.forEach((it) => {
          if (it.icon) list.push({ src: it.icon, alt: it.text || 'Icono', pageLabel: label });
        });
      } else if (b.kind === 'art-gallery' && b.items) {
        b.items.forEach((it) => {
          if (it.src) list.push({ src: it.src, alt: it.label || 'Arte', pageLabel: label });
        });
      } else if (b.kind === 'versus-pair') {
        if (b.top?.image) {
          list.push({ src: b.top.image, alt: b.top.label.replace('\n', ' '), pageLabel: label });
        }
        if (b.bottom?.image) {
          list.push({ src: b.bottom.image, alt: b.bottom.label.replace('\n', ' '), pageLabel: label });
        }
      }
    }
  };
  scanBlocks(page.left);
  scanBlocks(page.right);
  return list;
}

const preloadedImages = new Set();

function preloadPagesAssets(pageNumbers) {
  for (const p of pageNumbers) {
    const page = MAGAZINE_PAGES[p - 1];
    for (const src of collectPageImages(page)) {
      if (preloadedImages.has(src)) continue;
      preloadedImages.add(src);
      const img = new Image();
      img.src = src;
    }
  }
}

/**
 * Calcula qué páginas se muestran en pantalla según el modo de lectura y la página actual.
 * En Vista Revista (doble página): portada (1) y contraportada (última hoja) se muestran
 * centradas solas; las páginas interiores van en pliegos enfrentados ([2,3]..[26,27]),
 * y si sobra una última página interior (28), se muestra sola antes de cerrar con la contraportada (29).
 */
function getVisiblePages(currentPage, viewMode, numPages) {
  if (!numPages) return [];
  const clamped = Math.min(Math.max(1, currentPage), numPages);
  const lastPageIsBackCover = MAGAZINE_PAGES[numPages - 1]?.type === 'back-cover';

  if (
    viewMode === 'single' ||
    clamped === 1 ||
    (lastPageIsBackCover && clamped === numPages)
  ) {
    return [clamped];
  }

  const leftPage = clamped % 2 === 0 ? clamped : clamped - 1;
  const rightPage = leftPage + 1;

  if (lastPageIsBackCover && rightPage === numPages) {
    return [leftPage];
  }

  return rightPage <= numPages ? [leftPage, rightPage] : [leftPage];
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [jumpKey, setJumpKey] = useState(0);
  const [flipState, setFlipState] = useState(null);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 820 : false,
  );
  const [viewMode, setViewMode] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 820 ? 'single' : 'spread',
  );

  const [zoom, setZoom] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showThumbnails, setShowThumbnails] = useState(false);
  const [darkDesk, setDarkDesk] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [laserActive, setLaserActive] = useState(false);
  const [isPreparingPrint, setIsPreparingPrint] = useState(false);
  const [lightbox, setLightbox] = useState({ items: [], index: null });

  const appRef = useRef(null);
  const stageRef = useRef(null);
  const [stageSize, setStageSize] = useState({ width: 1024, height: 700 });
  const touchStartRef = useRef(null);

  // 1. Adaptación a pantallas estrechas
  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 820;
      setIsMobile(mobile);
      if (mobile) {
        setViewMode('single');
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // 2. Medir escenario disponible para ajustar la revista con precisión
  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;

    const updateSize = () => {
      setStageSize({
        width: node.clientWidth,
        height: node.clientHeight,
      });
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(node);
    return () => ro.disconnect();
  }, [sidebarOpen, showThumbnails]);

  // 3. Sincronizar pantalla completa
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Limpiar modo impresión al terminar
  useEffect(() => {
    const onAfterPrint = () => setIsPreparingPrint(false);
    window.addEventListener('afterprint', onAfterPrint);
    return () => window.removeEventListener('afterprint', onAfterPrint);
  }, []);

  const effectiveMode = isMobile ? 'single' : viewMode;
  const visiblePages = useMemo(
    () => getVisiblePages(currentPage, effectiveMode, TOTAL_PAGES),
    [currentPage, effectiveMode],
  );

  // 4. Precarga instantánea en segundo plano de las imágenes de los pliegos contiguos
  useEffect(() => {
    const minP = visiblePages[0] || 1;
    const maxP = visiblePages[visiblePages.length - 1] || 1;
    const neighbors = [
      ...visiblePages,
      maxP + 1,
      maxP + 2,
      maxP + 3,
      maxP + 4,
      minP - 1,
      minP - 2,
    ].filter((p) => p >= 1 && p <= TOTAL_PAGES);

    preloadPagesAssets(neighbors);
  }, [visiblePages]);

  const isSpreadOpen = visiblePages.length === 2;
  const { pageWidth, pageHeight } = useMemo(() => {
    const horizontalPadding = isMobile ? 32 : 128;
    const verticalPadding = isMobile ? 28 : 44;

    const availW = Math.max(240, stageSize.width - horizontalPadding);
    const availH = Math.max(280, stageSize.height - verticalPadding);

    const pagesCount = isSpreadOpen ? 2 : 1;
    const maxSingleW = availW / pagesCount;

    let baseW = availH * ASPECT_RATIO;
    let baseH = availH;

    if (baseW > maxSingleW) {
      baseW = maxSingleW;
      baseH = baseW / ASPECT_RATIO;
    }

    return {
      pageWidth: Math.round(baseW * zoom),
      pageHeight: Math.round(baseH * zoom),
    };
  }, [stageSize, isSpreadOpen, zoom, isMobile]);

  const canPrev = visiblePages.length > 0 && visiblePages[0] > 1;
  const canNext =
    visiblePages.length > 0 && visiblePages[visiblePages.length - 1] < TOTAL_PAGES;

  const navigateTo = useCallback(
    (targetPage, direction = 'jump') => {
      const clamped = Math.min(Math.max(1, targetPage), TOTAL_PAGES);
      const nextVisible = getVisiblePages(clamped, effectiveMode, TOTAL_PAGES);

      if (
        nextVisible.length === visiblePages.length &&
        nextVisible.every((p, i) => p === visiblePages[i])
      ) {
        return;
      }

      if (soundEnabled && (direction === 'next' || direction === 'prev')) {
        playPaperTurnSound(direction);
      }

      if (direction === 'next' && visiblePages.length === 2 && nextVisible.length === 2) {
        setFlipState({
          id: Date.now(),
          mode: 'spread',
          direction: 'next',
          frontPage: visiblePages[1],
          backPage: nextVisible[0],
          underLeftPage: visiblePages[0],
        });
      } else if (direction === 'prev' && visiblePages.length === 2 && nextVisible.length === 2) {
        setFlipState({
          id: Date.now(),
          mode: 'spread',
          direction: 'prev',
          frontPage: visiblePages[0],
          backPage: nextVisible[1],
          underRightPage: visiblePages[1],
        });
      } else if (
        (direction === 'next' || direction === 'prev') &&
        visiblePages.length === 1 &&
        nextVisible.length === 1
      ) {
        setFlipState({
          id: Date.now(),
          mode: 'single',
          direction,
          frontPage: visiblePages[0],
          backPage: nextVisible[0],
        });
      } else {
        setFlipState(null);
        setJumpKey((k) => k + 1);
      }

      setCurrentPage(clamped);
      if (stageRef.current) {
        stageRef.current.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      }
    },
    [effectiveMode, visiblePages, soundEnabled],
  );

  const handleNext = useCallback(() => {
    if (!canNext) return;
    const lastVisible = visiblePages[visiblePages.length - 1];
    navigateTo(lastVisible + 1, 'next');
  }, [canNext, visiblePages, navigateTo]);

  const handlePrev = useCallback(() => {
    if (!canPrev) return;
    const firstVisible = visiblePages[0];
    if (effectiveMode === 'spread') {
      if (firstVisible <= 2) {
        navigateTo(1, 'prev');
      } else if (
        firstVisible === TOTAL_PAGES &&
        MAGAZINE_PAGES[TOTAL_PAGES - 1]?.type === 'back-cover'
      ) {
        navigateTo(TOTAL_PAGES - 1, 'prev');
      } else {
        navigateTo(firstVisible - 2, 'prev');
      }
    } else {
      navigateTo(firstVisible - 1, 'prev');
    }
  }, [canPrev, visiblePages, effectiveMode, navigateTo]);

  const handleFirst = useCallback(() => {
    if (canPrev) navigateTo(1, 'jump');
  }, [canPrev, navigateTo]);

  const handleLast = useCallback(() => {
    if (canNext) navigateTo(TOTAL_PAGES, 'jump');
  }, [canNext, navigateTo]);

  const handleZoomIn = useCallback(() => {
    setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
  }, []);

  const handleResetZoom = useCallback(() => {
    setZoom(1);
    if (stageRef.current) {
      stageRef.current.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
  }, []);

  const handleToggleFullscreen = useCallback(() => {
    const el = appRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const handleOpenImage = useCallback(
    (clicked) => {
      if (!clicked?.src) return;
      const spreadImages = visiblePages.flatMap((p) =>
        collectZoomableImages(MAGAZINE_PAGES[p - 1]),
      );
      const foundIdx = spreadImages.findIndex(
        (it) => it.src === clicked.src && (!clicked.alt || it.alt === clicked.alt),
      );
      if (foundIdx !== -1) {
        setLightbox({ items: spreadImages, index: foundIdx });
      } else {
        const bySrc = spreadImages.findIndex((it) => it.src === clicked.src);
        if (bySrc !== -1) {
          setLightbox({ items: spreadImages, index: bySrc });
        } else {
          setLightbox({ items: [clicked], index: 0 });
        }
      }
    },
    [visiblePages],
  );

  const handleCloseLightbox = useCallback(() => {
    setLightbox({ items: [], index: null });
  }, []);

  const handlePrintPdf = useCallback(() => {
    preloadPagesAssets(Array.from({ length: TOTAL_PAGES }, (_, i) => i + 1));
    setIsPreparingPrint(true);
    setTimeout(() => {
      window.print();
    }, 180);
  }, []);

  // Atajos de teclado
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && (e.key.toLowerCase() === 'f' || e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        setSearchOpen(true);
        return;
      }

      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        handleFirst();
      } else if (e.key === 'End') {
        e.preventDefault();
        handleLast();
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        handleZoomIn();
      } else if (e.key === '-') {
        e.preventDefault();
        handleZoomOut();
      } else if (e.key === '0') {
        e.preventDefault();
        handleResetZoom();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        handleToggleFullscreen();
      } else if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        setLaserActive((v) => !v);
      } else if (e.key === 'Escape') {
        if (laserActive) setLaserActive(false);
        else if (searchOpen) setSearchOpen(false);
        else if (sidebarOpen && !document.fullscreenElement) setSidebarOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    handleNext,
    handlePrev,
    handleFirst,
    handleLast,
    handleZoomIn,
    handleZoomOut,
    handleResetZoom,
    handleToggleFullscreen,
    sidebarOpen,
    searchOpen,
    laserActive,
  ]);

  // Zoom con Ctrl/Cmd + rueda del ratón
  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const onWheel = (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        if (e.deltaY < 0) handleZoomIn();
        else handleZoomOut();
      }
    };
    node.addEventListener('wheel', onWheel, { passive: false });
    return () => node.removeEventListener('wheel', onWheel);
  }, [handleZoomIn, handleZoomOut]);

  // Swipe horizontal táctil
  const onTouchStart = (e) => {
    if (zoom > 1 || laserActive || e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const onTouchEnd = (e) => {
    if (!touchStartRef.current || zoom > 1 || laserActive) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const navArrowStyle = darkDesk
    ? 'bg-stone-900/80 hover:bg-stone-800 text-stone-100 border-stone-700/80 shadow-lg'
    : 'bg-[#fcfaf5]/90 hover:bg-white text-stone-800 border-stone-300/85 shadow-md';

  const leftStackLayers = isSpreadOpen
    ? Math.min(4, Math.max(1, Math.round((visiblePages[0] / TOTAL_PAGES) * 4)))
    : 0;
  const rightStackLayers = isSpreadOpen
    ? Math.min(4, Math.max(1, Math.round(((TOTAL_PAGES - visiblePages[1]) / TOTAL_PAGES) * 4)))
    : 0;

  const displayLeftPage =
    isSpreadOpen && flipState?.mode === 'spread' && flipState.direction === 'next'
      ? flipState.underLeftPage
      : visiblePages[0];

  const displayRightPage =
    isSpreadOpen && flipState?.mode === 'spread' && flipState.direction === 'prev'
      ? flipState.underRightPage
      : visiblePages[1];

  const allowCornerClick = zoom <= 1 && !laserActive;

  return (
    <>
      <div
        ref={appRef}
        className={`screen-viewer-root h-screen w-screen flex flex-col overflow-hidden transition-colors duration-300 ${
          darkDesk ? 'desk-dark text-stone-100' : 'desk-warm text-stone-900'
        }`}
      >
        <TopBar
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen((v) => !v)}
          viewMode={effectiveMode}
          onChangeViewMode={(mode) => {
            setFlipState(null);
            setViewMode(mode);
            setJumpKey((k) => k + 1);
          }}
          zoom={zoom}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onResetZoom={handleResetZoom}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
          darkDesk={darkDesk}
          onToggleDeskTheme={() => setDarkDesk((v) => !v)}
          isMobile={isMobile}
          searchOpen={searchOpen}
          onToggleSearch={() => setSearchOpen((v) => !v)}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((v) => !v)}
          laserActive={laserActive}
          onToggleLaser={() => setLaserActive((v) => !v)}
          onPrintPdf={handlePrintPdf}
          pdfUrl={PDF_URL}
        />

        <SearchPopover
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          query={searchQuery}
          onChangeQuery={setSearchQuery}
          onSelectPage={(page) => navigateTo(page, 'jump')}
          darkDesk={darkDesk}
        />

        <div className="relative flex-1 flex min-h-0 overflow-hidden">
          <SidebarIndex
            open={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            numPages={TOTAL_PAGES}
            activePages={visiblePages}
            onSelectPage={(page) => navigateTo(page, 'jump')}
            darkDesk={darkDesk}
          />

          <main className="relative flex-1 flex flex-col min-w-0 min-h-0">
            {canPrev && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Página anterior"
                title="Página anterior (←)"
                className={`absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full border backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer ${navArrowStyle}`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            {canNext && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Página siguiente"
                title="Página siguiente (→)"
                className={`absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full border backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer ${navArrowStyle}`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}

            <LaserPointerOverlay
              active={laserActive}
              onClose={() => setLaserActive(false)}
              clearTrigger={currentPage}
              darkDesk={darkDesk}
            />

            <div
              ref={stageRef}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
              className="flex-1 overflow-auto thin-scroll flex"
            >
              <div className="m-auto px-4 sm:px-14 py-4 sm:py-5 flex items-center justify-center">
                <div
                  key={`${jumpKey}-${effectiveMode}`}
                  className="relative flex items-stretch anim-turn-jump"
                >
                  {isSpreadOpen && leftStackLayers > 0 && (
                    <div
                      aria-hidden="true"
                      className="hidden sm:block my-[2px] rounded-l-[2px] border-y border-l border-stone-400/45 bg-gradient-to-r from-[#dcd5c5] via-[#ede8dc] to-[#e4decf]"
                      style={{ width: `${leftStackLayers * 2}px` }}
                    />
                  )}

                  <div
                    className={`relative flex ${
                      isSpreadOpen
                        ? 'rounded-[3px]'
                        : visiblePages[0] === 1
                          ? 'rounded-r-[6px] rounded-l-[2px]'
                          : visiblePages[0] === TOTAL_PAGES
                            ? 'rounded-l-[6px] rounded-r-[2px]'
                            : 'rounded-[3px]'
                    } ${darkDesk ? 'magazine-shadow-dark' : 'magazine-shadow-warm'}`}
                  >
                    {isSpreadOpen ? (
                      <>
                        <div className="relative spine-left overflow-hidden rounded-l-[3px]">
                          <MagazinePage
                            pageNumber={displayLeftPage}
                            width={pageWidth}
                            height={pageHeight}
                            searchQuery={searchQuery}
                            interactive={!laserActive}
                            onOpenImage={handleOpenImage}
                          />
                        </div>

                        <div
                          aria-hidden="true"
                          className="w-px bg-stone-900/20 shrink-0 z-10"
                        />

                        <div className="relative spine-right overflow-hidden rounded-r-[3px]">
                          <MagazinePage
                            pageNumber={displayRightPage}
                            width={pageWidth}
                            height={pageHeight}
                            searchQuery={searchQuery}
                            interactive={!laserActive}
                            onOpenImage={handleOpenImage}
                          />
                        </div>
                      </>
                    ) : (
                      <div
                        className={`relative overflow-hidden ${
                          visiblePages[0] === 1
                            ? 'cover-spine rounded-r-[6px] rounded-l-[2px]'
                            : visiblePages[0] === TOTAL_PAGES
                              ? 'back-cover-spine rounded-l-[6px] rounded-r-[2px]'
                              : 'rounded-[3px]'
                        }`}
                      >
                        <MagazinePage
                          pageNumber={visiblePages[0]}
                          width={pageWidth}
                          height={pageHeight}
                          searchQuery={searchQuery}
                          interactive={!laserActive}
                          onOpenImage={handleOpenImage}
                        />
                      </div>
                    )}

                    {/* Esquina inferior izquierda clicable */}
                    {allowCornerClick && canPrev && (
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Pasar a la página anterior"
                        title="Haz clic en la esquina para volver atrás"
                        className="group absolute bottom-0 left-0 z-15 w-14 h-14 cursor-pointer focus:outline-none"
                      >
                        <span className="block absolute bottom-0 left-0 w-0 h-0 group-hover:w-11 group-hover:h-11 transition-all duration-200 ease-out corner-peel-left rounded-tr-[4px]" />
                      </button>
                    )}

                    {/* Esquina inferior derecha clicable */}
                    {allowCornerClick && canNext && (
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Pasar a la página siguiente"
                        title="Haz clic en la esquina para pasar página"
                        className="group absolute bottom-0 right-0 z-15 w-14 h-14 cursor-pointer focus:outline-none"
                      >
                        <span className="block absolute bottom-0 right-0 w-0 h-0 group-hover:w-11 group-hover:h-11 transition-all duration-200 ease-out corner-peel-right rounded-tl-[4px]" />
                      </button>
                    )}

                    <PageFlipOverlay
                      key={flipState?.id || 'idle'}
                      flipState={flipState}
                      width={pageWidth}
                      height={pageHeight}
                      onComplete={() => setFlipState(null)}
                    />
                  </div>

                  {isSpreadOpen && rightStackLayers > 0 && (
                    <div
                      aria-hidden="true"
                      className="hidden sm:block my-[2px] rounded-r-[2px] border-y border-r border-stone-400/45 bg-gradient-to-l from-[#dcd5c5] via-[#ede8dc] to-[#e4decf]"
                      style={{ width: `${rightStackLayers * 2}px` }}
                    />
                  )}
                </div>
              </div>
            </div>

            <ThumbnailBar
              open={showThumbnails}
              numPages={TOTAL_PAGES}
              activePages={visiblePages}
              onSelectPage={(page) => navigateTo(page, 'jump')}
              darkDesk={darkDesk}
            />
          </main>
        </div>

        <BottomBar
          currentPage={visiblePages[0] || currentPage}
          activePages={visiblePages}
          numPages={TOTAL_PAGES}
          canPrev={canPrev}
          canNext={canNext}
          onFirst={handleFirst}
          onPrev={handlePrev}
          onNext={handleNext}
          onLast={handleLast}
          onGoToPage={(page) => navigateTo(page, 'jump')}
          showThumbnails={showThumbnails}
          onToggleThumbnails={() => setShowThumbnails((v) => !v)}
          darkDesk={darkDesk}
        />
      </div>

      {/* Visor ampliado de imágenes (Lightbox) */}
      <ImageLightbox
        items={lightbox.items}
        activeIndex={lightbox.index}
        onChangeIndex={(idx) => setLightbox((prev) => ({ ...prev, index: idx }))}
        onClose={handleCloseLightbox}
      />

      {/* Pliego limpio para imprimir / guardar como PDF A4 (solo se monta al imprimir) */}
      {isPreparingPrint && (
        <div className="print-only-sheet">
          {MAGAZINE_PAGES.map((pg) => (
            <div key={pg.sheet} className="print-page-slot">
              <MagazinePage
                pageNumber={pg.sheet}
                width={794}
                height={1123}
                interactive={false}
              />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
