import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ChevronUp, ChevronDown } from 'lucide-react';
import { PAGE_TITLES } from '../data/magazineIndex';
import { MAGAZINE_PAGES, getPagePlainText } from '../data/magazinePages';

/**
 * Normaliza texto para búsqueda insensible a mayúsculas y tildes en español.
 */
export function normalizeSpanish(text) {
  return (text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

// Índice instantáneo en memoria de las 31 páginas nativas
const SEARCH_INDEX = MAGAZINE_PAGES.map((page) => {
  const raw = getPagePlainText(page).replace(/\s+/g, ' ').trim();
  return {
    page: page.sheet,
    pageLabel: page.pageNum ? String(page.pageNum) : page.sheet === 1 ? 'Portada' : 'Cierre',
    raw,
    normalized: normalizeSpanish(raw),
  };
});

export function SearchPopover({
  open,
  onClose,
  query,
  onChangeQuery,
  onSelectPage,
  darkDesk,
}) {
  const inputRef = useRef(null);
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const trimmed = query.trim();
  const normQuery = useMemo(() => normalizeSpanish(trimmed), [trimmed]);

  const matches = useMemo(() => {
    if (normQuery.length < 2) return [];
    const found = [];

    for (const entry of SEARCH_INDEX) {
      let startIndex = 0;
      let countOnPage = 0;
      let firstPos = -1;

      while (true) {
        const idx = entry.normalized.indexOf(normQuery, startIndex);
        if (idx === -1) break;
        if (firstPos === -1) firstPos = idx;
        countOnPage += 1;
        startIndex = idx + normQuery.length;
      }

      if (countOnPage > 0) {
        const snippetStart = Math.max(0, firstPos - 42);
        const snippetEnd = Math.min(entry.raw.length, firstPos + normQuery.length + 58);
        const prefix = snippetStart > 0 ? '…' : '';
        const suffix = snippetEnd < entry.raw.length ? '…' : '';
        const before = entry.raw.slice(snippetStart, firstPos);
        const hit = entry.raw.slice(firstPos, firstPos + trimmed.length);
        const after = entry.raw.slice(firstPos + trimmed.length, snippetEnd);

        found.push({
          page: entry.page,
          pageLabel: entry.pageLabel,
          count: countOnPage,
          title: PAGE_TITLES[entry.page] || `Página ${entry.page}`,
          prefix,
          before,
          hit,
          after,
          suffix,
        });
      }
    }
    return found;
  }, [normQuery, trimmed]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [normQuery]);

  if (!open) return null;

  const totalHits = matches.reduce((sum, m) => sum + m.count, 0);

  const jumpToMatch = (idx) => {
    if (!matches.length) return;
    const safeIdx = ((idx % matches.length) + matches.length) % matches.length;
    setSelectedIdx(safeIdx);
    onSelectPage(matches[safeIdx].page);
  };

  const panelStyle = darkDesk
    ? 'bg-stone-900/96 border-stone-700/90 text-stone-100 shadow-2xl'
    : 'bg-[#fbf8f2]/98 border-stone-300 text-stone-800 shadow-2xl';

  const inputStyle = darkDesk
    ? 'bg-stone-950/80 border-stone-700 text-white placeholder:text-stone-500'
    : 'bg-white border-stone-300 text-stone-900 placeholder:text-stone-400';

  const muted = darkDesk ? 'text-stone-400' : 'text-stone-500';

  return (
    <div
      className={`fixed top-16 right-3 sm:right-5 z-40 w-[calc(100vw-1.5rem)] sm:w-96 rounded-2xl border backdrop-blur-md overflow-hidden ${panelStyle}`}
      role="dialog"
      aria-label="Buscar en la revista"
    >
      <div className="p-3 border-b border-stone-400/20">
        <div className="relative flex items-center">
          <Search className={`w-4 h-4 absolute left-3 pointer-events-none ${muted}`} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => onChangeQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && matches.length > 0) {
                e.preventDefault();
                jumpToMatch(e.shiftKey ? selectedIdx - 1 : selectedIdx + 1);
              } else if (e.key === 'Escape') {
                e.preventDefault();
                onClose();
              }
            }}
            placeholder="Buscar en toda la revista (ej. Scrum, arte, Montessori)…"
            className={`w-full pl-9 pr-16 py-2 text-xs sm:text-[13px] rounded-xl border outline-none focus:ring-2 focus:ring-amber-600/40 ${inputStyle}`}
          />

          <div className="absolute right-2 flex items-center gap-0.5">
            {query && (
              <button
                type="button"
                onClick={() => onChangeQuery('')}
                title="Limpiar búsqueda"
                aria-label="Limpiar búsqueda"
                className={`p-1 rounded-md cursor-pointer ${muted} hover:text-amber-700`}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              title="Cerrar buscador (Esc)"
              aria-label="Cerrar buscador"
              className={`px-1.5 py-0.5 text-[11px] font-medium rounded-md cursor-pointer ${
                darkDesk
                  ? 'bg-stone-800 text-stone-300 hover:text-white'
                  : 'bg-stone-200/80 text-stone-600 hover:text-stone-900'
              }`}
            >
              Esc
            </button>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between text-[11px]">
          <span className={muted}>
            {normQuery.length < 2
              ? 'Escribe al menos 2 letras · Se resalta al instante en la página'
              : matches.length === 0
                ? 'Sin coincidencias en la revista'
                : `${totalHits} coincidencia${totalHits === 1 ? '' : 's'} en ${matches.length} página${matches.length === 1 ? '' : 's'}`}
          </span>

          {matches.length > 0 && (
            <div className="flex items-center gap-1">
              <span className={`tabular-nums mr-1 ${muted}`}>
                {selectedIdx + 1}/{matches.length}
              </span>
              <button
                type="button"
                onClick={() => jumpToMatch(selectedIdx - 1)}
                title="Resultado anterior"
                aria-label="Resultado anterior"
                className={`p-1 rounded-md cursor-pointer ${
                  darkDesk ? 'hover:bg-stone-800' : 'hover:bg-stone-200/80'
                }`}
              >
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => jumpToMatch(selectedIdx + 1)}
                title="Siguiente resultado"
                aria-label="Siguiente resultado"
                className={`p-1 rounded-md cursor-pointer ${
                  darkDesk ? 'hover:bg-stone-800' : 'hover:bg-stone-200/80'
                }`}
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {matches.length > 0 && (
        <ul className="max-h-72 overflow-y-auto thin-scroll divide-y divide-stone-400/15">
          {matches.map((m, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <li key={m.page}>
                <button
                  type="button"
                  onClick={() => jumpToMatch(idx)}
                  className={`w-full text-left px-3.5 py-2.5 transition-colors cursor-pointer ${
                    isSelected
                      ? darkDesk
                        ? 'bg-amber-500/18'
                        : 'bg-amber-700/10'
                      : darkDesk
                        ? 'hover:bg-stone-800/75'
                        : 'hover:bg-stone-200/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className="text-xs font-semibold truncate">{m.title}</span>
                    <span
                      className={`text-[10px] font-semibold px-1.5 py-0.5 rounded shrink-0 tabular-nums ${
                        darkDesk
                          ? 'bg-stone-800 text-amber-300'
                          : 'bg-amber-700/12 text-amber-900'
                      }`}
                    >
                      {m.pageLabel || `Hoja ${m.page}`} {m.count > 1 ? `· ×${m.count}` : ''}
                    </span>
                  </div>
                  <p className={`text-[11.5px] leading-snug line-clamp-2 ${muted}`}>
                    {m.prefix}
                    {m.before}
                    <mark className="bg-amber-300/70 text-stone-950 rounded-[2px] px-0.5 font-medium">
                      {m.hit}
                    </mark>
                    {m.after}
                    {m.suffix}
                  </p>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
