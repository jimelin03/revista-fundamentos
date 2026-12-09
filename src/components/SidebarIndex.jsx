import { useEffect, useRef, useState } from 'react';
import { X, List, Grid2X2 } from 'lucide-react';
import { MAGAZINE_SECTIONS } from '../data/magazineIndex';
import { MAGAZINE_PAGES } from '../data/magazinePages';
import { MagazinePage, LOGICAL_WIDTH, LOGICAL_HEIGHT } from './MagazinePage';

function LazyMiniPage({ pageNumber, width = 108 }) {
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
        <MagazinePage
          pageNumber={pageNumber}
          width={width}
          height={height}
          interactive={false}
        />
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
  numPages,
  activePages,
  onSelectPage,
  darkDesk,
}) {
  const [tab, setTab] = useState('index');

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
        aria-label="Índice de la revista"
        className={`fixed lg:relative top-14 lg:top-0 bottom-0 left-0 z-40 flex flex-col border-r backdrop-blur-md transition-all duration-300 ease-out overflow-hidden ${panelBg} ${
          open
            ? 'w-72 sm:w-80 translate-x-0 opacity-100'
            : 'w-72 sm:w-80 -translate-x-full lg:translate-x-0 lg:w-0 opacity-0 pointer-events-none lg:border-r-0'
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-stone-400/20 shrink-0">
          <div className={`flex w-full p-0.5 rounded-lg border ${tabGroup}`}>
            <button
              type="button"
              onClick={() => setTab('index')}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md text-xs font-medium transition-all cursor-pointer ${
                tab === 'index' ? tabActive : mutedText
              }`}
            >
              <List className="w-3.5 h-3.5" />
              Índice
            </button>
            <button
              type="button"
              onClick={() => setTab('thumbs')}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md text-xs font-medium transition-all cursor-pointer ${
                tab === 'thumbs' ? tabActive : mutedText
              }`}
            >
              <Grid2X2 className="w-3.5 h-3.5" />
              Miniaturas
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
                        const pgMeta = MAGAZINE_PAGES[item.page - 1];
                        return (
                          <li key={item.page}>
                            <button
                              type="button"
                              onClick={() => {
                                onSelectPage(item.page);
                                if (window.innerWidth < 1024) onClose();
                              }}
                              className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-lg text-left text-[13px] leading-snug transition-all cursor-pointer ${
                                isActive ? itemActive : itemIdle
                              }`}
                            >
                              <span className="truncate">{item.title}</span>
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
                                {pgMeta?.pageNum
                                  ? String(pgMeta.pageNum)
                                  : item.page === 1
                                    ? 'Portada'
                                    : 'Cierre'}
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
            <div className="grid grid-cols-2 gap-3 pb-6 justify-items-center">
              {pageNumbers.map((pageNum) => {
                const isActive = activePages.includes(pageNum);
                const pgMeta = MAGAZINE_PAGES[pageNum - 1];
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => {
                      onSelectPage(pageNum);
                      if (window.innerWidth < 1024) onClose();
                    }}
                    className={`group flex flex-col items-center gap-1.5 p-1.5 rounded-xl transition-all cursor-pointer ${
                      isActive
                        ? darkDesk
                          ? 'bg-amber-500/20 ring-2 ring-amber-400'
                          : 'bg-amber-700/12 ring-2 ring-amber-700'
                        : darkDesk
                          ? 'hover:bg-stone-800/80'
                          : 'hover:bg-stone-200/70'
                    }`}
                  >
                    <LazyMiniPage pageNumber={pageNum} width={108} />
                    <span
                      className={`text-[11px] font-medium tabular-nums ${
                        isActive
                          ? darkDesk
                            ? 'text-amber-300'
                            : 'text-amber-900'
                          : mutedText
                      }`}
                    >
                      {pgMeta?.pageNum
                        ? String(pgMeta.pageNum)
                        : pageNum === 1
                          ? 'Portada'
                          : 'Contraportada'}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
