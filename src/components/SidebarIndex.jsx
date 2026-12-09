import { useEffect, useRef, useState } from 'react';
import { X, List, Grid2X2, Bookmark, Trash2 } from 'lucide-react';
import { MAGAZINE_SECTIONS, PAGE_TITLES } from '../data/magazineIndex';
import { MAGAZINE_PAGES } from '../data/magazinePages';
import { MagazinePage, LOGICAL_WIDTH, LOGICAL_HEIGHT } from './MagazinePage';
import { AutoPdfThumb } from './UniversalPdfSheet';

function LazyMiniPage({ magazine, pageNumber, width = 108 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(pageNumber <= 8);
  const height = Math.round((width * LOGICAL_HEIGHT) / LOGICAL_WIDTH);

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { rootMargin: '160px' },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      className="rounded-md overflow-hidden shadow-sm ring-1 ring-black/10 bg-[#f3f0e5]"
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      {visible ? (
        magazine?.kind === 'pdf' ? (
          <AutoPdfThumb
            pdfUrl={magazine.pdfUrl}
            pageNumber={pageNumber}
            alt={`Página ${pageNumber}`}
          />
        ) : (
          <MagazinePage
            pageNumber={pageNumber}
            width={width}
            height={height}
            interactive={false}
          />
        )
      ) : (
        <div className="w-full h-full flex items-center justify-center text-[10px] text-stone-400">
          {pageNumber}
        </div>
      )}
    </div>
  );
}

export function SidebarIndex({
  open,
  onClose,
  magazine,
  numPages,
  activePages,
  bookmarks = [],
  onToggleBookmark,
  onSelectPage,
  darkDesk,
}) {
  const [tab, setTab] = useState('index'); // 'index' | 'thumbs' | 'bookmarks'
  const isNative = magazine?.kind !== 'pdf';

  const panelBg = darkDesk
    ? 'bg-stone-900/95 border-stone-800 text-stone-100'
    : 'bg-[#f8f5ee]/96 border-stone-300/80 text-stone-800';

  const mutedText = darkDesk ? 'text-stone-400' : 'text-stone-500';
  const sectionLabel = darkDesk ? 'text-amber-400/85' : 'text-amber-800/90';

  const itemIdle = darkDesk
    ? 'text-stone-300 hover:bg-stone-800/80 hover:text-white'
    : 'text-stone-700 hover:bg-stone-200/70 hover:text-stone-950';

  const itemActive = darkDesk
    ? 'bg-amber-500/18 text-amber-200 ring-1 ring-amber-500/35 font-medium'
    : 'bg-amber-700/12 text-amber-950 ring-1 ring-amber-700/30 font-medium';

  const tabGroup = darkDesk
    ? 'bg-stone-950/75 border-stone-800'
    : 'bg-stone-200/75 border-stone-300/70';
  const tabActive = darkDesk
    ? 'bg-stone-800 text-amber-300 shadow-sm'
    : 'bg-white text-stone-900 shadow-sm';

  const pageNumbers = Array.from({ length: numPages || 0 }, (_, idx) => idx + 1);

  const getLabelForSheet = (sheet) => {
    if (!isNative) return String(sheet);
    const pgMeta = MAGAZINE_PAGES[sheet - 1];
    if (pgMeta?.pageNum) return String(pgMeta.pageNum);
    return sheet === 1 ? 'Portada' : 'Cierre';
  };

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/30 backdrop-blur-[1px] lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Índice y marcapáginas de la revista"
        className={`fixed lg:relative top-14 lg:top-0 bottom-0 left-0 z-40 flex flex-col border-r backdrop-blur-md transition-all duration-300 ease-out overflow-hidden ${panelBg} ${
          open
            ? 'w-72 sm:w-80 translate-x-0 opacity-100'
            : 'w-72 sm:w-80 -translate-x-full lg:translate-x-0 lg:w-0 opacity-0 pointer-events-none lg:border-r-0'
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-3 py-3 border-b border-stone-400/20 shrink-0">
          <div className={`flex w-full p-0.5 rounded-lg border ${tabGroup}`}>
            <button
              type="button"
              onClick={() => setTab('index')}
              className={`flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-1.5 rounded-md text-[11.5px] font-medium transition-all cursor-pointer ${
                tab === 'index' ? tabActive : mutedText
              }`}
            >
              <List className="w-3.5 h-3.5 shrink-0" />
              <span>Índice</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('thumbs')}
              className={`flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-1.5 rounded-md text-[11.5px] font-medium transition-all cursor-pointer ${
                tab === 'thumbs' ? tabActive : mutedText
              }`}
            >
              <Grid2X2 className="w-3.5 h-3.5 shrink-0" />
              <span>Vistas</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('bookmarks')}
              className={`flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-1.5 rounded-md text-[11.5px] font-medium transition-all cursor-pointer ${
                tab === 'bookmarks' ? tabActive : mutedText
              }`}
            >
              <Bookmark className="w-3.5 h-3.5 shrink-0" />
              <span>{bookmarks.length > 0 ? `(${bookmarks.length})` : 'Notas'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel lateral"
            className={`p-1.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
              darkDesk
                ? 'text-stone-400 hover:text-white hover:bg-stone-800'
                : 'text-stone-500 hover:text-stone-900 hover:bg-stone-200/80'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto thin-scroll px-3 py-3">
          {tab === 'index' ? (
            isNative ? (
              <nav className="space-y-4 pb-6">
                {MAGAZINE_SECTIONS.map((section) => (
                  <div key={section.id}>
                    <h3
                      className={`px-2.5 mb-1.5 text-[11px] font-semibold uppercase tracking-wider ${sectionLabel}`}
                    >
                      {section.label}
                    </h3>
                    <ul className="space-y-0.5">
                      {section.items
                        .filter((item) => !numPages || item.page <= numPages)
                        .map((item) => {
                          const isActive = activePages.includes(item.page);
                          const isSaved = bookmarks.includes(item.page);
                          return (
                            <li key={item.page}>
                              <button
                                type="button"
                                onClick={() => {
                                  onSelectPage(item.page);
                                  if (window.innerWidth < 1024) onClose();
                                }}
                                className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-[13px] leading-snug transition-all cursor-pointer ${
                                  isActive ? itemActive : itemIdle
                                }`}
                              >
                                <span className="truncate flex items-center gap-1.5">
                                  {isSaved && (
                                    <Bookmark className="w-3 h-3 text-amber-600 fill-current shrink-0" />
                                  )}
                                  <span className="truncate">{item.title}</span>
                                </span>
                                <span
                                  className={`text-[10.5px] tabular-nums shrink-0 px-1.5 py-0.5 rounded ${
                                    isActive
                                      ? darkDesk
                                        ? 'bg-amber-500/25 text-amber-200'
                                        : 'bg-amber-700/15 text-amber-900'
                                      : darkDesk
                                        ? 'bg-stone-800 text-stone-400'
                                        : 'bg-stone-200/80 text-stone-500'
                                  }`}
                                >
                                  {getLabelForSheet(item.page)}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                    </ul>
                  </div>
                ))}
              </nav>
            ) : (
              <ul className="space-y-1 pb-6">
                {pageNumbers.map((pageNum) => {
                  const isActive = activePages.includes(pageNum);
                  const isSaved = bookmarks.includes(pageNum);
                  return (
                    <li key={pageNum}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectPage(pageNum);
                          if (window.innerWidth < 1024) onClose();
                        }}
                        className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-[13px] transition-all cursor-pointer ${
                          isActive ? itemActive : itemIdle
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          {isSaved && (
                            <Bookmark className="w-3 h-3 text-amber-600 fill-current shrink-0" />
                          )}
                          <span>{pageNum === 1 ? 'Portada' : `Página ${pageNum}`}</span>
                        </span>
                        <span className={`text-[11px] tabular-nums ${mutedText}`}>{pageNum}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )
          ) : tab === 'thumbs' ? (
            <div className="grid grid-cols-2 gap-3 pb-6 justify-items-center">
              {pageNumbers.map((pageNum) => {
                const isActive = activePages.includes(pageNum);
                const isSaved = bookmarks.includes(pageNum);
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => {
                      onSelectPage(pageNum);
                      if (window.innerWidth < 1024) onClose();
                    }}
                    className={`relative group flex flex-col items-center gap-1.5 p-1.5 rounded-xl transition-all cursor-pointer ${
                      isActive
                        ? darkDesk
                          ? 'bg-amber-500/20 ring-2 ring-amber-400'
                          : 'bg-amber-700/12 ring-2 ring-amber-700'
                        : darkDesk
                          ? 'hover:bg-stone-800/80'
                          : 'hover:bg-stone-200/70'
                    }`}
                  >
                    {isSaved && (
                      <span className="absolute top-1 right-1 z-10 w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center shadow">
                        <Bookmark className="w-2.5 h-2.5 fill-current" />
                      </span>
                    )}
                    <LazyMiniPage magazine={magazine} pageNumber={pageNum} width={108} />
                    <span
                      className={`text-[11px] font-medium tabular-nums ${
                        isActive
                          ? darkDesk
                            ? 'text-amber-300'
                            : 'text-amber-900'
                          : mutedText
                      }`}
                    >
                      {getLabelForSheet(pageNum)}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : bookmarks.length === 0 ? (
            <div className="py-12 px-4 text-center space-y-2">
              <Bookmark className={`w-7 h-7 mx-auto opacity-35 ${mutedText}`} />
              <p className="text-xs font-semibold">Sin marcapáginas guardados</p>
              <p className={`text-[11.5px] leading-relaxed ${mutedText}`}>
                Pulsa el icono de marcapáginas arriba (o la tecla <strong>B</strong>) en cualquier página para guardarla aquí.
              </p>
            </div>
          ) : (
            <ul className="space-y-1.5 pb-6">
              {bookmarks.map((sheet) => {
                const isActive = activePages.includes(sheet);
                const title = isNative
                  ? PAGE_TITLES[sheet] || `Página ${getLabelForSheet(sheet)}`
                  : sheet === 1
                    ? 'Portada'
                    : `Página ${sheet}`;
                return (
                  <li
                    key={sheet}
                    className={`flex items-center gap-1.5 rounded-xl p-1 transition-colors ${
                      isActive ? itemActive : itemIdle
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onSelectPage(sheet);
                        if (window.innerWidth < 1024) onClose();
                      }}
                      className="flex-1 flex items-center justify-between gap-2 px-2 py-1.5 text-left text-[13px] min-w-0 cursor-pointer"
                    >
                      <span className="flex items-center gap-1.5 truncate">
                        <Bookmark className="w-3.5 h-3.5 text-amber-600 fill-current shrink-0" />
                        <span className="truncate">{title}</span>
                      </span>
                      <span className={`text-[10.5px] tabular-nums shrink-0 ${mutedText}`}>
                        {getLabelForSheet(sheet)}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark?.(sheet)}
                      title="Quitar marcapáginas"
                      aria-label="Quitar marcapáginas"
                      className={`p-1.5 rounded-lg opacity-60 hover:opacity-100 cursor-pointer ${mutedText}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>
    </>
  );
}
