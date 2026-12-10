import { useEffect } from 'react';
import {
  X,
  HelpCircle,
  Keyboard,
  MousePointerClick,
  ZoomIn,
  Sparkles,
  Bookmark,
  Upload,
  BookOpen,
} from 'lucide-react';

const SHORTCUTS = [
  { keys: '← / →', label: 'Pasar página (o deslizar portadas)' },
  { keys: 'Ctrl / ⌘ + F', label: 'Buscar palabras al instante' },
  { keys: 'B', label: 'Guardar o quitar marcapáginas' },
  { keys: 'L', label: 'Puntero láser para exponer en clase' },
  { keys: '+ / - / 0', label: 'Acercar, alejar o ajustar página' },
  { keys: 'F / ?', label: 'Pantalla completa / Abrir esta ayuda' },
];

/**
 * Modal editorial de ayuda rápida, gestos interactivos y atajos.
 */
export function HelpModal({ open, onClose, darkDesk }) {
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

  const surface = darkDesk
    ? 'bg-stone-900/96 border-stone-700/90 text-stone-100'
    : 'bg-[#fbf8f2]/98 border-stone-300 text-stone-900';

  const cardBg = darkDesk
    ? 'bg-stone-950/65 border-stone-800/90'
    : 'bg-white/80 border-stone-200/90';

  const kbdBg = darkDesk
    ? 'bg-stone-800 border-stone-700 text-amber-300'
    : 'bg-stone-100 border-stone-300 text-stone-800';

  const muted = darkDesk ? 'text-stone-400' : 'text-stone-600';
  const sectionHeader = darkDesk ? 'text-amber-400' : 'text-amber-700';
  const strongText = darkDesk ? 'text-stone-200' : 'text-stone-900';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75 backdrop-blur-md anim-cover-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Ayuda, trucos y atajos"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-xl max-h-[88vh] flex flex-col rounded-3xl border shadow-2xl overflow-hidden anim-cover-sheet ${surface}`}
      >
        {/* Cabecera */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3.5 border-b border-stone-400/20 shrink-0">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                darkDesk
                  ? 'bg-amber-500/20 text-amber-300'
                  : 'bg-amber-700/12 text-amber-900'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-editorial font-semibold text-lg leading-tight">
                Guía rápida y trucos
              </h2>
              <p className={`text-[11px] ${muted}`}>
                Todo lo que puedes hacer en la Biblioteca STEAM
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

        {/* Contenido */}
        <div className="flex-1 overflow-y-auto thin-scroll p-5 space-y-4">
          {/* Trucos interactivos */}
          <div className={`rounded-2xl border p-4 space-y-2.5 ${cardBg}`}>
            <div className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${sectionHeader}`}>
              <MousePointerClick className="w-3.5 h-3.5" />
              <span>Trucos interactivos del lector</span>
            </div>
            <ul className={`space-y-2 text-xs leading-relaxed ${muted}`}>
              <li className="flex items-start gap-2">
                <BookOpen className="w-3.5 h-3.5 mt-0.5 shrink-0 text-amber-600" />
                <span>
                  <strong className={strongText}>
                    Esquinas clicables y gestos:
                  </strong>{' '}
                  pulsa las esquinas inferiores de las hojas o desliza el dedo en móvil para pasar página en 3D.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <ZoomIn className="w-3.5 h-3.5 mt-0.5 shrink-0 text-amber-600" />
                <span>
                  <strong className={strongText}>
                    Imágenes en grande:
                  </strong>{' '}
                  haz clic sobre cualquier ilustración, fotografía o infografía para ampliarla hasta 300% (y abrir su enlace externo si incluye uno).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Sparkles className="w-3.5 h-3.5 mt-0.5 shrink-0 text-amber-600" />
                <span>
                  <strong className={strongText}>
                    Puntero láser (L):
                  </strong>{' '}
                  ideal para exponer en pizarra o proyector señalando partes de la página en rojo.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Bookmark className="w-3.5 h-3.5 mt-0.5 shrink-0 text-amber-600" />
                <span>
                  <strong className={strongText}>
                    Progreso y marcapáginas (B):
                  </strong>{' '}
                  se recuerda dónde lo dejaste y puedes marcar páginas con la cinta superior derecha.
                </span>
              </li>
            </ul>
          </div>

          {/* Probar PDF local en la Biblioteca */}
          <div className={`rounded-2xl border p-4 space-y-1.5 ${cardBg}`}>
            <div className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${sectionHeader}`}>
              <Upload className="w-3.5 h-3.5" />
              <span>Añadir y probar otros PDF en la biblioteca</span>
            </div>
            <p className={`text-xs leading-relaxed ${muted}`}>
              En la <strong className={strongText}>Biblioteca 3D</strong>, arrastra cualquier PDF sobre la estantería o pulsa <strong className={strongText}>Probar PDF</strong> (también en los huecos con <strong className={strongText}>+</strong>) para hojearlo al instante en 3D.
            </p>
          </div>

          {/* Atajos de teclado */}
          <div className={`rounded-2xl border p-4 space-y-2.5 ${cardBg}`}>
            <div className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${sectionHeader}`}>
              <Keyboard className="w-3.5 h-3.5" />
              <span>Atajos de teclado</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SHORTCUTS.map((item) => (
                <div
                  key={item.keys}
                  className="flex items-center justify-between gap-2 text-xs py-1"
                >
                  <span className={muted}>{item.label}</span>
                  <kbd
                    className={`px-2 py-0.5 rounded-md border font-mono text-[10.5px] font-semibold shrink-0 ${kbdBg}`}
                  >
                    {item.keys}
                  </kbd>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
