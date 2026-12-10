import { memo, useEffect, useRef, useState } from 'react';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

/**
 * Motor universal bajo demanda para portafolios en PDF de compañeros.
 * Carga `pdfjs-dist` solo si se abre una revista de tipo `kind: 'pdf'`,
 * manteniendo la revista nativa principal al máximo de velocidad.
 */

let pdfjsPromise = null;
const pdfDocCache = new Map(); // pdfUrl -> Promise<PDFDocumentProxy>
const pageThumbCache = new Map(); // `${pdfUrl}#${page}` -> dataURL

async function getPdfJs() {
  if (!pdfjsPromise) {
    pdfjsPromise = import('pdfjs-dist').then((lib) => {
      lib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
      return lib;
    });
  }
  return pdfjsPromise;
}

export function loadPdfMagazine(pdfUrl) {
  if (!pdfUrl) return Promise.resolve(null);
  if (!pdfDocCache.has(pdfUrl)) {
    const p = getPdfJs().then((lib) =>
      lib.getDocument({ url: pdfUrl, useSystemFonts: true }).promise,
    );
    pdfDocCache.set(pdfUrl, p);
  }
  return pdfDocCache.get(pdfUrl);
}

/**
 * Libera caché en memoria y ObjectURL cuando se retira un PDF de prueba local.
 */
export function releasePdfUrl(pdfUrl) {
  if (!pdfUrl) return;
  const docPromise = pdfDocCache.get(pdfUrl);
  if (docPromise) {
    pdfDocCache.delete(pdfUrl);
    docPromise.then((doc) => doc?.destroy?.()).catch(() => {});
  }
  for (const key of Array.from(pageThumbCache.keys())) {
    if (key.startsWith(`${pdfUrl}#`)) {
      pageThumbCache.delete(key);
    }
  }
  if (pdfUrl.startsWith('blob:')) {
    try {
      URL.revokeObjectURL(pdfUrl);
    } catch {
      // ignorar
    }
  }
}

/**
 * Renderiza cualquier página de una revista PDF en alta resolución sobre canvas.
 */
export const UniversalPdfSheet = memo(function UniversalPdfSheet({
  pdfUrl,
  pageNumber,
  width,
  height,
  zoom = 1,
  className = '',
}) {
  const canvasRef = useRef(null);
  const [readyPage, setReadyPage] = useState(null);

  useEffect(() => {
    if (!pdfUrl || !pageNumber || !width || !height) return;
    let cancelled = false;
    let renderTask = null;

    async function render() {
      try {
        const doc = await loadPdfMagazine(pdfUrl);
        if (cancelled || !doc || pageNumber > doc.numPages) return;

        const page = await doc.getPage(pageNumber);
        if (cancelled) return;

        const baseVp = page.getViewport({ scale: 1 });
        const dpr = Math.min(window.devicePixelRatio || 1, 2.25);
        let scale = (width / baseVp.width) * dpr * Math.max(zoom, 1);
        const maxDim = 3200;
        const proj = Math.max(baseVp.width * scale, baseVp.height * scale);
        if (proj > maxDim) scale *= maxDim / proj;

        const vp = page.getViewport({ scale });
        const off = document.createElement('canvas');
        off.width = Math.max(1, Math.floor(vp.width));
        off.height = Math.max(1, Math.floor(vp.height));
        const offCtx = off.getContext('2d', { alpha: false });
        if (!offCtx) return;

        offCtx.fillStyle = '#f3f0e5';
        offCtx.fillRect(0, 0, off.width, off.height);

        renderTask = page.render({ canvasContext: offCtx, viewport: vp, intent: 'display' });
        await renderTask.promise;
        if (cancelled) return;

        const target = canvasRef.current;
        if (target) {
          target.width = off.width;
          target.height = off.height;
          const ctx = target.getContext('2d', { alpha: false });
          if (ctx) ctx.drawImage(off, 0, 0);
          setReadyPage(pageNumber);
        }
      } catch (err) {
        if (cancelled || err?.name === 'RenderingCancelledException') return;
        console.error('Error renderizando página PDF:', err);
      }
    }

    render();
    return () => {
      cancelled = true;
      if (renderTask) {
        try {
          renderTask.cancel();
        } catch {
          // ignore
        }
      }
    };
  }, [pdfUrl, pageNumber, width, height, zoom]);

  const loading = readyPage !== pageNumber;

  return (
    <div
      className={`relative overflow-hidden bg-[#f3f0e5] ${className}`}
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      {loading && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#f3f0e5]/50">
          <div className="h-5 w-5 rounded-full border-2 border-stone-400/40 border-t-amber-700 animate-spin" />
        </div>
      )}
    </div>
  );
});

/**
 * Genera automáticamente la portada (página 1) o una miniatura de un PDF de compañero
 * si no se proporcionó imagen de portada manual.
 */
export function AutoPdfThumb({ pdfUrl, pageNumber = 1, className = '', alt = '' }) {
  const key = `${pdfUrl}#${pageNumber}`;
  const [url, setUrl] = useState(() => pageThumbCache.get(key) || null);

  useEffect(() => {
    if (!pdfUrl || url) return;
    let cancelled = false;

    async function build() {
      try {
        const doc = await loadPdfMagazine(pdfUrl);
        if (cancelled || !doc || pageNumber > doc.numPages) return;
        const page = await doc.getPage(pageNumber);
        if (cancelled) return;

        const base = page.getViewport({ scale: 1 });
        const targetW = pageNumber === 1 ? 420 : 160;
        const vp = page.getViewport({ scale: targetW / base.width });

        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.floor(vp.width));
        canvas.height = Math.max(1, Math.floor(vp.height));
        const ctx = canvas.getContext('2d', { alpha: false });
        if (!ctx) return;

        ctx.fillStyle = '#f3f0e5';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        await page.render({ canvasContext: ctx, viewport: vp, intent: 'display' }).promise;
        if (cancelled) return;

        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        pageThumbCache.set(key, dataUrl);
        setUrl(dataUrl);
      } catch {
        // ignore
      }
    }

    build();
    return () => {
      cancelled = true;
    };
  }, [pdfUrl, pageNumber, key, url]);

  if (!url) {
    return (
      <div className={`w-full h-full flex items-center justify-center bg-[#f3f0e5] text-stone-400 text-xs ${className}`}>
        {pageNumber}
      </div>
    );
  }

  return (
    <img src={url} alt={alt} draggable={false} className={`w-full h-full object-cover block ${className}`} />
  );
}
