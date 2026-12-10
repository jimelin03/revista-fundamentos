import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  X,
  Copy,
  Check,
  Download,
  QrCode,
  BookOpen,
  FileText,
  Library,
} from 'lucide-react';
import { buildShareUrl } from '../hooks/useLibraryProgress';

/**
 * Modal editorial «Compartir y QR en grande» con enlace directo a:
 * - Esta página exacta (#revista/<id>/p/<n>)
 * - Esta revista desde la portada (#revista/<id>)
 * - Toda la Biblioteca STEAM (#libreria)
 */
export function ShareModal({
  open,
  onClose,
  defaultTarget = 'page', // 'page' | 'magazine' | 'library'
  magazine,
  currentPage,
  displayPageLabel,
  darkDesk,
}) {
  const isLocalOnly = Boolean(magazine?.isLocalPreview);
  const [target, setTarget] = useState(isLocalOnly ? 'library' : defaultTarget);
  const [qrDataUrl, setQrDataUrl] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setTarget(isLocalOnly ? 'library' : defaultTarget);
      setCopied(false);
    }
  }, [open, defaultTarget, isLocalOnly]);

  const effectiveTarget = isLocalOnly ? 'library' : target;
  const shareUrl = buildShareUrl({
    view: effectiveTarget === 'library' ? 'library' : 'reader',
    magazineId: magazine?.id || 'la-gaceta-educativa',
    page: effectiveTarget === 'page' ? currentPage : 1,
  });

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    QRCode.toDataURL(shareUrl, {
      width: 520,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#14212b',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [open, shareUrl]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const a = document.createElement('a');
    a.href = qrDataUrl;
    const suffix =
      effectiveTarget === 'library'
        ? 'biblioteca-steam'
        : effectiveTarget === 'page'
          ? `${magazine?.id || 'revista'}-pag-${displayPageLabel || currentPage}`
          : magazine?.id || 'revista';
    a.download = `QR-${suffix}.png`;
    a.click();
  };

  const surface = darkDesk
    ? 'bg-stone-900/96 border-stone-700/90 text-stone-100'
    : 'bg-[#fbf8f2]/98 border-stone-300 text-stone-900';

  const muted = darkDesk ? 'text-stone-400' : 'text-stone-500';
  const pillGroup = darkDesk
    ? 'bg-stone-950/75 border-stone-800'
    : 'bg-stone-200/75 border-stone-300/75';
  const pillActive = darkDesk
    ? 'bg-stone-800 text-amber-300 shadow-sm'
    : 'bg-white text-stone-950 shadow-sm';

  const showPageTab = !isLocalOnly && Boolean(magazine && currentPage);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75 backdrop-blur-md anim-cover-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Compartir enlace y código QR"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-md rounded-3xl border shadow-2xl overflow-hidden anim-cover-sheet ${surface}`}
      >
        {/* Cabecera */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-stone-400/20">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                darkDesk
                  ? 'bg-amber-500/20 text-amber-300'
                  : 'bg-amber-700/12 text-amber-900'
              }`}
            >
              <QrCode className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-editorial font-semibold text-lg leading-tight">
                Compartir y código QR
              </h2>
              <p className={`text-[11px] ${muted}`}>
                Escanea o copia el enlace directo
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className={`p-2 rounded-full transition-colors cursor-pointer ${
              darkDesk
                ? 'text-stone-400 hover:text-white hover:bg-stone-800'
                : 'text-stone-500 hover:text-stone-900 hover:bg-stone-200/80'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {isLocalOnly ? (
            <div
              className={`rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                darkDesk
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                  : 'bg-amber-50 border-amber-300/80 text-amber-900'
              }`}
            >
              Este PDF es una <strong>vista previa local</strong> en tu dispositivo. El código QR y el enlace apuntan a la <strong>Biblioteca STEAM pública</strong>.
            </div>
          ) : (
            <div className={`grid gap-1 p-1 rounded-xl border text-xs font-medium ${pillGroup} ${showPageTab ? 'grid-cols-3' : 'grid-cols-2'}`}>
              {showPageTab && (
                <button
                  type="button"
                  onClick={() => setTarget('page')}
                  className={`inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg transition-all cursor-pointer ${
                    target === 'page' ? pillActive : muted
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">
                    {displayPageLabel ? `Pág. ${displayPageLabel}` : `Hoja ${currentPage}`}
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setTarget('magazine')}
                className={`inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg transition-all cursor-pointer ${
                  target === 'magazine' ? pillActive : muted
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span>Revista</span>
              </button>
              <button
                type="button"
                onClick={() => setTarget('library')}
                className={`inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg transition-all cursor-pointer ${
                  target === 'library' ? pillActive : muted
                }`}
              >
                <Library className="w-3.5 h-3.5 shrink-0" />
                <span>Biblioteca</span>
              </button>
            </div>
          )}

          {/* QR en grande listo para proyectar */}
          <div className="flex flex-col items-center justify-center py-2">
            <div className="p-4 rounded-2xl bg-white shadow-lg ring-1 ring-stone-300/80">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="Código QR escaneable"
                  className="w-52 h-52 sm:w-56 sm:h-56 block"
                  draggable={false}
                />
              ) : (
                <div className="w-52 h-52 flex items-center justify-center text-xs text-stone-400">
                  Generando QR…
                </div>
              )}
            </div>
            <p className={`mt-2.5 text-xs text-center ${muted}`}>
              {effectiveTarget === 'library'
                ? 'Abre directamente el lector de portadas de la Biblioteca STEAM'
                : effectiveTarget === 'page'
                  ? `Abre «${magazine?.title}» justo en ${displayPageLabel ? `la página ${displayPageLabel}` : `la hoja ${currentPage}`}`
                  : `Abre «${magazine?.title}» desde la portada`}
            </p>
          </div>

          {/* Enlace + botones Copiar y Descargar QR */}
          <div className="space-y-2.5">
            <div
              className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs ${
                darkDesk
                  ? 'bg-stone-950/80 border-stone-800 text-stone-300'
                  : 'bg-white border-stone-300 text-stone-700'
              }`}
            >
              <span className="truncate flex-1 font-mono text-[11px] select-all">
                {shareUrl}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs sm:text-[13px] font-semibold transition-all cursor-pointer ${
                  copied
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : darkDesk
                      ? 'bg-amber-500 text-stone-950 hover:bg-amber-400 shadow-md'
                      : 'bg-stone-900 text-amber-50 hover:bg-stone-800 shadow-sm'
                }`}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? '¡Enlace copiado!' : 'Copiar enlace'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadQr}
                className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs sm:text-[13px] font-semibold border transition-colors cursor-pointer ${
                  darkDesk
                    ? 'bg-stone-800 border-stone-700 text-stone-100 hover:bg-stone-700'
                    : 'bg-white border-stone-300 text-stone-800 hover:bg-stone-100'
                }`}
              >
                <Download className="w-4 h-4" />
                <span>Guardar QR</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
