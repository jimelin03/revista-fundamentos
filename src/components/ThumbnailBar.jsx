import { useEffect, useRef, useState } from 'react';
import { MAGAZINE_PAGES } from '../data/magazinePages';
import { MagazinePage, LOGICAL_WIDTH, LOGICAL_HEIGHT } from './MagazinePage';

function LazyStripThumb({ pageNumber, width = 56 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(pageNumber <= 12);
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
      { rootMargin: '180px' },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      className="rounded overflow-hidden shadow-sm ring-1 ring-black/15 bg-[#f3f0e5]"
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
        <div className="w-full h-full flex items-center justify-center text-[9px] text-stone-400">
          {pageNumber}
        </div>
      )}
    </div>
  );
}

export function ThumbnailBar({
  open,
  numPages,
  activePages,
  onSelectPage,
  darkDesk,
}) {
  const activeRef = useRef(null);

  useEffect(() => {
    if (open && activeRef.current) {
      activeRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [open, activePages]);

  if (!open || !numPages) return null;

  const barBg = darkDesk
    ? 'bg-stone-900/95 border-stone-800 text-stone-200'
    : 'bg-[#f8f5ee]/95 border-stone-300/80 text-stone-700';

  const pages = Array.from({ length: numPages }, (_, i) => i + 1);

  return (
    <div
      className={`relative z-20 border-t backdrop-blur-md px-4 py-2.5 transition-colors ${barBg}`}
      aria-label="Tira de miniaturas"
    >
      <div className="flex items-center gap-2.5 overflow-x-auto thin-scroll pb-1">
        {pages.map((pageNum) => {
          const isActive = activePages.includes(pageNum);
          const pgMeta = MAGAZINE_PAGES[pageNum - 1];
          return (
            <button
              key={pageNum}
              ref={pageNum === activePages[0] ? activeRef : null}
              type="button"
              onClick={() => onSelectPage(pageNum)}
              className={`shrink-0 flex flex-col items-center gap-1 p-1 rounded-lg transition-all cursor-pointer ${
                isActive
                  ? darkDesk
                    ? 'bg-amber-500/25 ring-2 ring-amber-400'
                    : 'bg-amber-700/15 ring-2 ring-amber-700'
                  : darkDesk
                    ? 'opacity-75 hover:opacity-100 hover:bg-stone-800'
                    : 'opacity-80 hover:opacity-100 hover:bg-stone-200/80'
              }`}
            >
              <LazyStripThumb pageNumber={pageNum} width={56} />
              <span className="text-[10px] font-medium tabular-nums leading-none">
                {pgMeta?.pageNum ? String(pgMeta.pageNum) : pageNum === 1 ? 'P' : 'C'}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
