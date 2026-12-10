import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Bookmark } from 'lucide-react';
import { MagazinePage, LOGICAL_WIDTH, LOGICAL_HEIGHT } from './components/MagazinePage';
import {
  UniversalPdfSheet,
  loadPdfMagazine,
  releasePdfUrl,
} from './components/UniversalPdfSheet';
import { PageFlipOverlay } from './components/PageFlipOverlay';
import { SearchPopover } from './components/SearchPopover';
import { LaserPointerOverlay } from './components/LaserPointerOverlay';
import { ImageLightbox } from './components/ImageLightbox';
import { LibraryView } from './components/LibraryView';
import { LibraryBackdrop } from './components/LibraryBackdrop';
import { ShareModal } from './components/ShareModal';
import { HelpModal } from './components/HelpModal';
import { TopBar } from './components/TopBar';
import { BottomBar } from './components/BottomBar';
import { SidebarIndex } from './components/SidebarIndex';
import { ThumbnailBar } from './components/ThumbnailBar';
import { MAGAZINE_PAGES } from './data/magazinePages';
import { LIBRARY_CATALOG, getMagazineById } from './data/libraryCatalog';
import {
  useLibraryProgress,
  parseLocationHash,
  buildHash,
} from './hooks/useLibraryProgress';
import { playPaperTurnSound } from './utils/paperSound';

function formatLocalPdfTitle(fileName = '') {
  const base = fileName.replace(/\.pdf$/i, '').replace(/[_-]+/g, ' ').trim();
  return base || 'Portafolio PDF';
}

const DEFAULT_ASPECT = LOGICAL_WIDTH / LOGICAL_HEIGHT;
const MIN_ZOOM = 0.6;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.2;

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
      if (b.kind === 'image' && b.src && (!b.href || b.zoomable)) {
        list.push({
          src: b.src,
          alt: b.alt || 'Imagen de la revista',
          pageLabel: label,
          href: b.lightboxHref || undefined,
        });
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
 * Calcula las páginas visibles en pantalla según modo de lectura.
 * Portada (1) y contraportada (última si aplica) van centradas solas;
 * el resto en pliegos enfrentados.
 */
function getVisiblePages(currentPage, viewMode, numPages, hasDedicatedBackCover) {
  if (!numPages) return [];
  const clamped = Math.min(Math.max(1, currentPage), numPages);

  if (
    viewMode === 'single' ||
    clamped === 1 ||
    (hasDedicatedBackCover && clamped === numPages)
  ) {
    return [clamped];
  }

  const leftPage = clamped % 2 === 0 ? clamped : clamped - 1;
  const rightPage = leftPage + 1;

  if (hasDedicatedBackCover && rightPage === numPages) {
    return [leftPage];
  }

  return rightPage <= numPages ? [leftPage, rightPage] : [leftPage];
}

/**
 * Cinta visual de marcapáginas en la esquina superior derecha de una página guardada.
 */
function BookmarkRibbon({ active, onClick }) {
  if (!active) return null;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
      title="Página guardada en marcapáginas (clic para quitar)"
      aria-label="Quitar marcapáginas"
      className="absolute top-0 right-4 z-15 w-6 h-9 bg-amber-600/95 hover:bg-amber-700 text-amber-50 flex items-start justify-center pt-1.5 shadow-md transition-transform hover:translate-y-0.5 cursor-pointer print:hidden"
      style={{
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)',
      }}
    >
      <Bookmark className="w-3 h-3 fill-current" />
    </button>
  );
}

export default function App() {
  const { progressMap, setLastPage, toggleBookmark, getMagazineProgress } =
    useLibraryProgress();

  const [localPdfs, setLocalPdfs] = useState([]);
  const [localPdfError, setLocalPdfError] = useState('');
  const [helpOpen, setHelpOpen] = useState(false);

  const localPdfsRef = useRef([]);
  useEffect(() => {
    localPdfsRef.current = localPdfs;
  }, [localPdfs]);

  useEffect(() => {
    return () => {
      localPdfsRef.current.forEach((m) => releasePdfUrl(m.pdfUrl));
    };
  }, []);

  const fullCatalog = useMemo(() => {
    const published = LIBRARY_CATALOG.filter((m) => m.status === 'published');
    const upcoming = LIBRARY_CATALOG.filter((m) => m.status !== 'published');
    return [...published, ...localPdfs, ...upcoming];
  }, [localPdfs]);

  const resolveMagazineById = useCallback(
    (id) =>
      fullCatalog.find((m) => m.id === id && m.status === 'published') ||
      getMagazineById(id),
    [fullCatalog],
  );

  // Estado inicial sincronizado con el hash de URL (#revista/<id>/p/<n> o librería en raíz)
  const initialRoute = useMemo(() => parseLocationHash('la-gaceta-educativa'), []);
  const [activeView, setActiveView] = useState(initialRoute.view);
  const [activeMagazineId, setActiveMagazineId] = useState(
    () => getMagazineById(initialRoute.magazineId).id,
  );
  const [currentPage, setCurrentPage] = useState(() => {
    if (initialRoute.page) return initialRoute.page;
    const saved = getMagazineProgress(getMagazineById(initialRoute.magazineId).id);
    return saved?.lastPage || 1;
  });

  const activeMagazine = useMemo(
    () => resolveMagazineById(activeMagazineId),
    [resolveMagazineById, activeMagazineId],
  );
  const isPdfMagazine = activeMagazine.kind === 'pdf';

  // Metadatos dinámicos para revistas universales en PDF de compañeros
  const [pdfMeta, setPdfMeta] = useState({ numPages: 0, aspectRatio: DEFAULT_ASPECT });

  useEffect(() => {
    if (!isPdfMagazine || !activeMagazine.pdfUrl) {
      setPdfMeta({ numPages: MAGAZINE_PAGES.length, aspectRatio: DEFAULT_ASPECT });
      return;
    }
    let cancelled = false;
    loadPdfMagazine(activeMagazine.pdfUrl)
      .then(async (doc) => {
        if (cancelled || !doc) return;
        const first = await doc.getPage(1);
        if (cancelled) return;
        const vp = first.getViewport({ scale: 1 });
        setPdfMeta({
          numPages: doc.numPages,
          aspectRatio: vp.width / vp.height,
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [isPdfMagazine, activeMagazine.pdfUrl]);

  const totalPages = isPdfMagazine
    ? pdfMeta.numPages || activeMagazine.pagesCount || 1
    : MAGAZINE_PAGES.length;
  const aspectRatio = isPdfMagazine ? pdfMeta.aspectRatio : DEFAULT_ASPECT;
  const hasDedicatedBackCover =
    !isPdfMagazine && MAGAZINE_PAGES[totalPages - 1]?.type === 'back-cover';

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
  const [shareModal, setShareModal] = useState({ open: false, defaultTarget: 'page' });

  const appRef = useRef(null);
  const stageRef = useRef(null);
  const [stageSize, setStageSize] = useState({ width: 1024, height: 700 });
  const touchStartRef = useRef(null);

  const magProgress = getMagazineProgress(activeMagazine.id);
  const bookmarks = magProgress.bookmarks || [];

  // Guardar progreso de lectura automáticamente al navegar
  useEffect(() => {
    if (activeView === 'reader' && totalPages > 0) {
      const clamped = Math.min(Math.max(1, currentPage), totalPages);
      setLastPage(activeMagazine.id, clamped, totalPages);
    }
  }, [activeView, activeMagazine.id, currentPage, totalPages, setLastPage]);

  // Sincronizar URL con la vista actual (raíz = Biblioteca, #revista/<id> = Lector)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (activeView === 'library') {
      if (window.location.hash !== '') {
        window.history.replaceState(
          null,
          '',
          window.location.pathname + window.location.search,
        );
      }
      return;
    }
    const targetHash = activeMagazine.isLocalPreview
      ? '#vista-previa'
      : buildHash({
          view: 'reader',
          magazineId: activeMagazine.id,
          page: currentPage,
        });
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, [activeView, activeMagazine.id, activeMagazine.isLocalPreview, currentPage]);

  // Soportar botón Atrás / Adelante del navegador y cambios manuales de hash
  useEffect(() => {
    const syncFromUrl = () => {
      const parsed = parseLocationHash('la-gaceta-educativa');
      setActiveView(parsed.view);
      if (parsed.view === 'reader') {
        const mag = resolveMagazineById(parsed.magazineId);
        setActiveMagazineId(mag.id);
        setCurrentPage(parsed.page || 1);
      }
    };
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, [resolveMagazineById]);

  const handleGoHome = useCallback(() => {
    setLaserActive(false);
    setSearchOpen(false);
    setSidebarOpen(false);
    setLightbox({ items: [], index: null });
    setActiveView('library');
    if (typeof window !== 'undefined' && window.location.hash !== '') {
      window.history.pushState(
        null,
        '',
        window.location.pathname + window.location.search,
      );
    }
  }, []);

  const handleOpenMagazine = useCallback(
    (magOrId, targetPage) => {
      const mag =
        typeof magOrId === 'string' ? resolveMagazineById(magOrId) : magOrId;
      const saved = getMagazineProgress(mag.id);
      const nextPage = targetPage || saved?.lastPage || 1;
      setActiveMagazineId(mag.id);
      setCurrentPage(nextPage);
      setFlipState(null);
      setJumpKey((k) => k + 1);
      setZoom(1);
      setSearchOpen(false);
      setSearchQuery('');
      setActiveView('reader');
      if (typeof window !== 'undefined') {
        const nextHash = mag.isLocalPreview
          ? '#vista-previa'
          : buildHash({
              view: 'reader',
              magazineId: mag.id,
              page: nextPage,
            });
        window.history.pushState(null, '', nextHash);
      }
    },
    [resolveMagazineById, getMagazineProgress],
  );

  const handleImportLocalPdf = useCallback(
    async (file) => {
      setLocalPdfError('');
      const isPdf =
        file &&
        (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf'));
      if (!isPdf) {
        setLocalPdfError('Por favor, selecciona un archivo en formato PDF (.pdf).');
        return false;
      }

      const objectUrl = URL.createObjectURL(file);
      try {
        const doc = await loadPdfMagazine(objectUrl);
        if (!doc || !doc.numPages) {
          throw new Error('PDF sin páginas');
        }
        const newMag = {
          id: `local-${Date.now().toString(36)}`,
          kind: 'pdf',
          pdfUrl: objectUrl,
          title: formatLocalPdfTitle(file.name),
          subtitle: 'Vista previa temporal en tu navegador',
          author: 'Archivo PDF local',
          course: `${file.name}`,
          year: '2025 / 2026',
          pagesCount: doc.numPages,
          cover: null,
          status: 'published',
          interactive: false,
          isLocalPreview: true,
          description:
            'Portafolio cargado temporalmente desde tu dispositivo para hojearlo en 3D sin subirlo a internet.',
        };
        setLocalPdfs((prev) => [newMag, ...prev]);
        handleOpenMagazine(newMag, 1);
        return true;
      } catch {
        releasePdfUrl(objectUrl);
        setLocalPdfError(
          'No se pudo leer este PDF. Comprueba que no esté dañado o protegido con contraseña.',
        );
        return false;
      }
    },
    [handleOpenMagazine],
  );

  const handleRemoveLocalPdf = useCallback(
    (magId) => {
      setLocalPdfs((prev) => {
        const target = prev.find((m) => m.id === magId);
        if (target?.pdfUrl) releasePdfUrl(target.pdfUrl);
        return prev.filter((m) => m.id !== magId);
      });
      if (activeMagazineId === magId) {
        setActiveMagazineId('la-gaceta-educativa');
        setCurrentPage(1);
      }
    },
    [activeMagazineId],
  );

  // Adaptación a pantallas estrechas
  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 820;
      setIsMobile(mobile);
      if (mobile) setViewMode('single');
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Medir escenario disponible
  useEffect(() => {
    if (activeView !== 'reader') return;
    const node = stageRef.current;
    if (!node) return;
    const updateSize = () => {
      setStageSize({ width: node.clientWidth, height: node.clientHeight });
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(node);
    return () => ro.disconnect();
  }, [sidebarOpen, showThumbnails, activeView]);

  // Pantalla completa
  useEffect(() => {
    const handleFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Limpiar modo impresión
  useEffect(() => {
    const onAfterPrint = () => setIsPreparingPrint(false);
    window.addEventListener('afterprint', onAfterPrint);
    return () => window.removeEventListener('afterprint', onAfterPrint);
  }, []);

  const effectiveMode = isMobile ? 'single' : viewMode;
  const visiblePages = useMemo(
    () => getVisiblePages(currentPage, effectiveMode, totalPages, hasDedicatedBackCover),
    [currentPage, effectiveMode, totalPages, hasDedicatedBackCover],
  );

  // Precarga de imágenes contiguas en revista nativa
  useEffect(() => {
    if (isPdfMagazine || activeView !== 'reader') return;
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
    ].filter((p) => p >= 1 && p <= totalPages);

    preloadPagesAssets(neighbors);
  }, [visiblePages, isPdfMagazine, activeView, totalPages]);

  const isSpreadOpen = visiblePages.length === 2;
  const { pageWidth, pageHeight } = useMemo(() => {
    const horizontalPadding = isMobile ? 32 : 128;
    const verticalPadding = isMobile ? 28 : 44;

    const availW = Math.max(240, stageSize.width - horizontalPadding);
    const availH = Math.max(280, stageSize.height - verticalPadding);

    const pagesCount = isSpreadOpen ? 2 : 1;
    const maxSingleW = availW / pagesCount;

    let baseW = availH * aspectRatio;
    let baseH = availH;

    if (baseW > maxSingleW) {
      baseW = maxSingleW;
      baseH = baseW / aspectRatio;
    }

    return {
      pageWidth: Math.round(baseW * zoom),
      pageHeight: Math.round(baseH * zoom),
    };
  }, [stageSize, isSpreadOpen, zoom, isMobile, aspectRatio]);

  const canPrev = visiblePages.length > 0 && visiblePages[0] > 1;
  const canNext =
    visiblePages.length > 0 && visiblePages[visiblePages.length - 1] < totalPages;

  const navigateTo = useCallback(
    (targetPage, direction = 'jump') => {
      const clamped = Math.min(Math.max(1, targetPage), totalPages);
      const nextVisible = getVisiblePages(
        clamped,
        effectiveMode,
        totalPages,
        hasDedicatedBackCover,
      );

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
    [effectiveMode, visiblePages, soundEnabled, totalPages, hasDedicatedBackCover],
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
      } else if (firstVisible === totalPages && hasDedicatedBackCover) {
        navigateTo(totalPages - 1, 'prev');
      } else {
        navigateTo(firstVisible - 2, 'prev');
      }
    } else {
      navigateTo(firstVisible - 1, 'prev');
    }
  }, [canPrev, visiblePages, effectiveMode, navigateTo, totalPages, hasDedicatedBackCover]);

  const handleFirst = useCallback(() => {
    if (canPrev) navigateTo(1, 'jump');
  }, [canPrev, navigateTo]);

  const handleLast = useCallback(() => {
    if (canNext) navigateTo(totalPages, 'jump');
  }, [canNext, navigateTo, totalPages]);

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
    if (isPdfMagazine) return;
    preloadPagesAssets(Array.from({ length: totalPages }, (_, i) => i + 1));
    setIsPreparingPrint(true);
    setTimeout(() => {
      window.print();
    }, 180);
  }, [isPdfMagazine, totalPages]);

  const primaryVisiblePage = visiblePages[0] || currentPage;
  const isSpreadBookmarked = visiblePages.some((p) => bookmarks.includes(p));

  const handleToggleCurrentBookmark = useCallback(() => {
    // Si ya hay alguna página del pliego guardada, la quitamos; si no, guardamos la primera visible
    const already = visiblePages.find((p) => bookmarks.includes(p));
    toggleBookmark(activeMagazine.id, already || primaryVisiblePage);
  }, [visiblePages, bookmarks, toggleBookmark, activeMagazine.id, primaryVisiblePage]);

  // Atajo global '?' para abrir la guía rápida y atajos
  useEffect(() => {
    const onHelpKey = (e) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === '?' && lightbox.index === null) {
        e.preventDefault();
        setHelpOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onHelpKey);
    return () => window.removeEventListener('keydown', onHelpKey);
  }, [lightbox.index]);

  // Atajos de teclado dentro del lector
  useEffect(() => {
    if (activeView !== 'reader' || shareModal.open || helpOpen) return;
    const onKeyDown = (e) => {
      if (
        !isPdfMagazine &&
        (e.metaKey || e.ctrlKey) &&
        (e.key.toLowerCase() === 'f' || e.key.toLowerCase() === 'k')
      ) {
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
      } else if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        handleToggleCurrentBookmark();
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
    handleToggleCurrentBookmark,
    sidebarOpen,
    searchOpen,
    laserActive,
    activeView,
    shareModal.open,
    helpOpen,
    isPdfMagazine,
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
  }, [handleZoomIn, handleZoomOut, activeView]);

  const onTouchStart = (e) => {
    if (zoom > 1 || laserActive || e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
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
    ? Math.min(4, Math.max(1, Math.round((visiblePages[0] / totalPages) * 4)))
    : 0;
  const rightStackLayers = isSpreadOpen
    ? Math.min(4, Math.max(1, Math.round(((totalPages - visiblePages[1]) / totalPages) * 4)))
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

  const displayPageLabelForShare = useMemo(() => {
    if (isPdfMagazine) return String(primaryVisiblePage);
    const meta = MAGAZINE_PAGES[primaryVisiblePage - 1];
    return meta?.pageNum ? String(meta.pageNum) : null;
  }, [isPdfMagazine, primaryVisiblePage]);

  const renderPageContent = (pageNumber) =>
    isPdfMagazine ? (
      <UniversalPdfSheet
        pdfUrl={activeMagazine.pdfUrl}
        pageNumber={pageNumber}
        width={pageWidth}
        height={pageHeight}
        zoom={zoom}
      />
    ) : (
      <MagazinePage
        pageNumber={pageNumber}
        width={pageWidth}
        height={pageHeight}
        searchQuery={searchQuery}
        interactive={!laserActive}
        onOpenImage={handleOpenImage}
      />
    );

  return (
    <>
      {activeView === 'library' ? (
        <LibraryView
          catalog={fullCatalog}
          activeMagazineId={activeMagazine.id}
          progressMap={progressMap}
          onOpenMagazine={handleOpenMagazine}
          onImportLocalPdf={handleImportLocalPdf}
          onRemoveLocalPdf={handleRemoveLocalPdf}
          localPdfError={localPdfError}
          onClearLocalPdfError={() => setLocalPdfError('')}
          onOpenShareLibrary={() =>
            setShareModal({ open: true, defaultTarget: 'library' })
          }
          onOpenHelp={() => setHelpOpen(true)}
          modalOpen={shareModal.open || helpOpen}
          darkDesk={darkDesk}
          onToggleDeskTheme={() => setDarkDesk((v) => !v)}
        />
      ) : (
        <div
          ref={appRef}
          className={`screen-viewer-root relative h-screen w-screen flex flex-col overflow-hidden transition-colors duration-300 ${
            darkDesk ? 'desk-dark text-stone-100' : 'desk-warm text-stone-900'
          }`}
        >
          <LibraryBackdrop darkDesk={darkDesk} mode="reader" />

          <TopBar
            magazine={activeMagazine}
            onGoHome={handleGoHome}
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
            isBookmarked={isSpreadBookmarked}
            bookmarksCount={bookmarks.length}
            onToggleBookmark={handleToggleCurrentBookmark}
            onOpenShare={() =>
              setShareModal({ open: true, defaultTarget: 'page' })
            }
            onOpenHelp={() => setHelpOpen(true)}
            onPrintPdf={handlePrintPdf}
            pdfUrl={activeMagazine.pdfUrl}
          />

          {!isPdfMagazine && (
            <SearchPopover
              open={searchOpen}
              onClose={() => setSearchOpen(false)}
              query={searchQuery}
              onChangeQuery={setSearchQuery}
              onSelectPage={(page) => navigateTo(page, 'jump')}
              darkDesk={darkDesk}
            />
          )}

          <div className="relative z-10 flex-1 flex min-h-0 overflow-hidden">
            <SidebarIndex
              open={sidebarOpen}
              onClose={() => setSidebarOpen(false)}
              magazine={activeMagazine}
              numPages={totalPages}
              activePages={visiblePages}
              bookmarks={bookmarks}
              onToggleBookmark={(page) => toggleBookmark(activeMagazine.id, page)}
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
                    key={`${jumpKey}-${effectiveMode}-${activeMagazine.id}`}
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
                            : visiblePages[0] === totalPages && hasDedicatedBackCover
                              ? 'rounded-l-[6px] rounded-r-[2px]'
                              : 'rounded-[3px]'
                      } ${darkDesk ? 'magazine-shadow-dark' : 'magazine-shadow-warm'}`}
                    >
                      {isSpreadOpen ? (
                        <>
                          <div className="relative spine-left overflow-hidden rounded-l-[3px]">
                            {renderPageContent(displayLeftPage)}
                            <BookmarkRibbon
                              active={bookmarks.includes(displayLeftPage)}
                              onClick={() => toggleBookmark(activeMagazine.id, displayLeftPage)}
                            />
                          </div>

                          <div
                            aria-hidden="true"
                            className="w-px bg-stone-900/20 shrink-0 z-10"
                          />

                          <div className="relative spine-right overflow-hidden rounded-r-[3px]">
                            {renderPageContent(displayRightPage)}
                            <BookmarkRibbon
                              active={bookmarks.includes(displayRightPage)}
                              onClick={() => toggleBookmark(activeMagazine.id, displayRightPage)}
                            />
                          </div>
                        </>
                      ) : (
                        <div
                          className={`relative overflow-hidden ${
                            visiblePages[0] === 1
                              ? 'cover-spine rounded-r-[6px] rounded-l-[2px]'
                              : visiblePages[0] === totalPages && hasDedicatedBackCover
                                ? 'back-cover-spine rounded-l-[6px] rounded-r-[2px]'
                                : 'rounded-[3px]'
                          }`}
                        >
                          {renderPageContent(visiblePages[0])}
                          <BookmarkRibbon
                            active={bookmarks.includes(visiblePages[0])}
                            onClick={() => toggleBookmark(activeMagazine.id, visiblePages[0])}
                          />
                        </div>
                      )}

                      {/* Esquinas clicables */}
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
                        magazine={activeMagazine}
                        flipState={flipState}
                        width={pageWidth}
                        height={pageHeight}
                        zoom={zoom}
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
                magazine={activeMagazine}
                numPages={totalPages}
                activePages={visiblePages}
                bookmarks={bookmarks}
                onSelectPage={(page) => navigateTo(page, 'jump')}
                darkDesk={darkDesk}
              />
            </main>
          </div>

          <BottomBar
            currentPage={visiblePages[0] || currentPage}
            activePages={visiblePages}
            numPages={totalPages}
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
            isPdfMagazine={isPdfMagazine}
            magazineTitle={activeMagazine.title}
          />
        </div>
      )}

      {/* Modal Compartir y QR en grande (accesible desde la librería y desde cualquier página) */}
      <ShareModal
        open={shareModal.open}
        onClose={() => setShareModal((s) => ({ ...s, open: false }))}
        defaultTarget={shareModal.defaultTarget}
        magazine={activeMagazine}
        currentPage={primaryVisiblePage}
        displayPageLabel={displayPageLabelForShare}
        darkDesk={darkDesk}
      />

      {/* Modal de Ayuda rápida y atajos */}
      <HelpModal
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        darkDesk={darkDesk}
      />

      {/* Visor ampliado de imágenes (Lightbox) */}
      <ImageLightbox
        items={lightbox.items}
        activeIndex={lightbox.index}
        onChangeIndex={(idx) => setLightbox((prev) => ({ ...prev, index: idx }))}
        onClose={handleCloseLightbox}
      />

      {/* Pliego limpio para imprimir / guardar como PDF A4 */}
      {isPreparingPrint && !isPdfMagazine && (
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
