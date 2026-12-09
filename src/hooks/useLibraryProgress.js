import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'biblioteca_steam_progress_v1';
export const PUBLIC_BASE_URL = 'https://jimelin03.github.io/revista-fundamentos/';

function readStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeStore(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignorar si localStorage no está disponible
  }
}

/**
 * Interpreta el hash de la URL:
 * - #libreria                       -> { view: 'library' }
 * - #revista/<id>                   -> { view: 'reader', magazineId: id, page: null }
 * - #revista/<id>/p/<n>             -> { view: 'reader', magazineId: id, page: n }
 * - vacío                           -> { view: 'reader', magazineId: defaultId, page: null }
 */
export function parseLocationHash(defaultMagazineId = 'la-gaceta-educativa') {
  if (typeof window === 'undefined') {
    return { view: 'reader', magazineId: defaultMagazineId, page: null };
  }
  const hash = (window.location.hash || '').replace(/^#\/?/, '').trim();
  if (!hash) {
    return { view: 'reader', magazineId: defaultMagazineId, page: null };
  }
  if (hash === 'libreria' || hash === 'biblioteca') {
    return { view: 'library', magazineId: defaultMagazineId, page: null };
  }

  const pageMatch = hash.match(/^revista\/([^/]+)\/p\/(\d+)$/i);
  if (pageMatch) {
    return {
      view: 'reader',
      magazineId: decodeURIComponent(pageMatch[1]),
      page: Math.max(1, parseInt(pageMatch[2], 10)),
    };
  }

  const magMatch = hash.match(/^revista\/([^/]+)$/i);
  if (magMatch) {
    return {
      view: 'reader',
      magazineId: decodeURIComponent(magMatch[1]),
      page: null,
    };
  }

  const shortPageMatch = hash.match(/^p=(\d+)$/i);
  if (shortPageMatch) {
    return {
      view: 'reader',
      magazineId: defaultMagazineId,
      page: Math.max(1, parseInt(shortPageMatch[1], 10)),
    };
  }

  return { view: 'reader', magazineId: defaultMagazineId, page: null };
}

export function buildHash({ view, magazineId, page }) {
  if (view === 'library') return '#libreria';
  if (page && page > 1) {
    return `#revista/${encodeURIComponent(magazineId)}/p/${page}`;
  }
  return `#revista/${encodeURIComponent(magazineId)}`;
}

/**
 * Construye la URL compartible y escaneable por QR.
 * En producción usa la URL real publicada; en pruebas locales apunta a GitHub Pages
 * para que los QR escaneados desde el móvil siempre funcionen.
 */
export function buildShareUrl({ view, magazineId, page }) {
  const base =
    typeof window !== 'undefined' &&
    !window.location.hostname.includes('localhost') &&
    window.location.hostname !== '127.0.0.1'
      ? `${window.location.origin}${window.location.pathname}`
      : PUBLIC_BASE_URL;

  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  if (view === 'library') return `${cleanBase}#libreria`;
  if (page && page > 1) {
    return `${cleanBase}#revista/${encodeURIComponent(magazineId)}/p/${page}`;
  }
  if (magazineId && magazineId !== 'la-gaceta-educativa') {
    return `${cleanBase}#revista/${encodeURIComponent(magazineId)}`;
  }
  return cleanBase;
}

/**
 * Hook de progreso de lectura (última página leída) y marcapáginas por revista.
 */
export function useLibraryProgress() {
  const [progressMap, setProgressMap] = useState(() => readStore());

  useEffect(() => {
    writeStore(progressMap);
  }, [progressMap]);

  const setLastPage = useCallback((magazineId, page, totalPages) => {
    if (!magazineId || !page) return;
    setProgressMap((prev) => {
      const current = prev[magazineId] || { lastPage: 1, bookmarks: [] };
      if (current.lastPage === page && current.totalPages === totalPages) {
        return prev;
      }
      return {
        ...prev,
        [magazineId]: {
          ...current,
          lastPage: page,
          totalPages: totalPages || current.totalPages,
          updatedAt: Date.now(),
        },
      };
    });
  }, []);

  const toggleBookmark = useCallback((magazineId, page) => {
    if (!magazineId || !page) return;
    setProgressMap((prev) => {
      const current = prev[magazineId] || { lastPage: page, bookmarks: [] };
      const existing = new Set(current.bookmarks || []);
      if (existing.has(page)) {
        existing.delete(page);
      } else {
        existing.add(page);
      }
      const sorted = Array.from(existing).sort((a, b) => a - b);
      return {
        ...prev,
        [magazineId]: {
          ...current,
          bookmarks: sorted,
        },
      };
    });
  }, []);

  const getMagazineProgress = useCallback(
    (magazineId) => {
      return progressMap[magazineId] || { lastPage: 1, bookmarks: [] };
    },
    [progressMap],
  );

  return {
    progressMap,
    setLastPage,
    toggleBookmark,
    getMagazineProgress,
  };
}
