import {
  Home,
  BookOpen,
  FileText,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  PanelLeft,
  RotateCcw,
  Sun,
  Moon,
  Search,
  Volume2,
  VolumeX,
  Download,
  Printer,
  Sparkles,
  Bookmark,
  Share2,
  HelpCircle,
} from 'lucide-react';

export function TopBar({
  magazine,
  onGoHome,
  sidebarOpen,
  onToggleSidebar,
  viewMode,
  onChangeViewMode,
  zoom,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  isFullscreen,
  onToggleFullscreen,
  darkDesk,
  onToggleDeskTheme,
  isMobile,
  searchOpen,
  onToggleSearch,
  soundEnabled,
  onToggleSound,
  laserActive,
  onToggleLaser,
  isBookmarked,
  bookmarksCount,
  onToggleBookmark,
  onOpenShare,
  onOpenHelp,
  onPrintPdf,
  pdfUrl,
}) {
  const surface = darkDesk
    ? 'bg-stone-900/88 border-stone-800/90 text-stone-100'
    : 'bg-[#f8f5ee]/92 border-stone-300/75 text-stone-800';

  const subtleBtn = darkDesk
    ? 'text-stone-300 hover:text-white hover:bg-stone-800'
    : 'text-stone-600 hover:text-stone-950 hover:bg-stone-200/75';

  const activeBtn = darkDesk
    ? 'bg-amber-600/25 text-amber-300 ring-1 ring-amber-500/40'
    : 'bg-amber-700/12 text-amber-900 ring-1 ring-amber-700/25';

  const bookmarkActiveBtn = darkDesk
    ? 'bg-amber-500/22 text-amber-300 ring-1 ring-amber-500/45'
    : 'bg-amber-600/15 text-amber-800 ring-1 ring-amber-700/35';

  const laserActiveBtn = darkDesk
    ? 'bg-red-500/22 text-red-300 ring-1 ring-red-500/45'
    : 'bg-red-500/12 text-red-700 ring-1 ring-red-500/35';

  const pillGroup = darkDesk
    ? 'bg-stone-950/70 border-stone-800'
    : 'bg-stone-200/70 border-stone-300/70';

  const pillActive = darkDesk
    ? 'bg-stone-800 text-amber-300 shadow-sm'
    : 'bg-white text-stone-900 shadow-sm';

  const pillIdle = darkDesk
    ? 'text-stone-400 hover:text-stone-200'
    : 'text-stone-600 hover:text-stone-900';

  const isNative = magazine?.kind !== 'pdf';

  return (
    <header
      className={`relative z-30 flex items-center justify-between gap-2 px-3 sm:px-5 h-14 border-b backdrop-blur-md transition-colors duration-200 ${surface}`}
    >
      {/* Izquierda: Botón Casa (Librería) + Índice + título dinámico de la revista */}
      <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
        <button
          type="button"
          onClick={onGoHome}
          title="Ir a la biblioteca de portadas"
          aria-label="Ir a la biblioteca de portadas"
          className={`inline-flex items-center justify-center p-2 rounded-lg transition-colors cursor-pointer ${subtleBtn}`}
        >
          <Home className="w-4 h-4 shrink-0" />
        </button>

        <div className="h-5 w-px bg-stone-400/30" />

        <button
          type="button"
          onClick={onToggleSidebar}
          title="Abrir o cerrar índice, miniaturas y guardadas"
          aria-label="Índice lateral"
          aria-expanded={sidebarOpen}
          className={`relative inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
            sidebarOpen ? activeBtn : subtleBtn
          }`}
        >
          <PanelLeft className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Índice</span>
          {bookmarksCount > 0 && (
            <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0" />
          )}
        </button>

        <div className="h-5 w-px bg-stone-400/30 hidden xl:block" />

        <div className="min-w-0 hidden xl:flex flex-col leading-tight">
          <span className="font-editorial font-semibold text-[15px] tracking-tight truncate">
            {magazine?.title || 'La Gaceta Educativa'}
          </span>
          <span
            className={`text-[11px] tracking-wide truncate ${
              darkDesk ? 'text-stone-400' : 'text-stone-500'
            }`}
          >
            {magazine?.author || 'Edición especial STEAM'}
          </span>
        </div>
      </div>

      {/* Centro: Selector Vista Revista / Página única */}
      <div
        className={`flex items-center p-1 rounded-xl border shrink-0 ${pillGroup}`}
        role="group"
        aria-label="Modo de lectura"
      >
        <button
          type="button"
          onClick={() => onChangeViewMode('spread')}
          disabled={isMobile}
          title={
            isMobile
              ? 'Vista doble disponible en pantallas más anchas'
              : 'Vista Revista (doble página enfrentada)'
          }
          className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-xs sm:text-[13px] font-medium transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
            viewMode === 'spread' ? pillActive : pillIdle
          }`}
        >
          <BookOpen className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden md:inline">Vista Revista</span>
          <span className="md:hidden">Doble</span>
        </button>

        <button
          type="button"
          onClick={() => onChangeViewMode('single')}
          title="Vista Página única"
          className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-xs sm:text-[13px] font-medium transition-all cursor-pointer ${
            viewMode === 'single' ? pillActive : pillIdle
          }`}
        >
          <FileText className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden md:inline">Página única</span>
          <span className="md:hidden">Única</span>
        </button>
      </div>

      {/* Derecha: Buscar, Marcapáginas, Compartir/QR, Zoom, Puntero, Sonido, Imprimir/PDF, Tema, Pantalla completa */}
      <div className="flex items-center gap-1 shrink-0">
        {isNative && (
          <button
            type="button"
            onClick={onToggleSearch}
            title="Buscar en la revista (Ctrl/⌘ + F)"
            aria-label="Buscar en la revista"
            aria-expanded={searchOpen}
            className={`p-2 rounded-lg transition-colors cursor-pointer ${
              searchOpen ? activeBtn : subtleBtn
            }`}
          >
            <Search className="w-4 h-4 shrink-0" />
          </button>
        )}

        {/* Marcapáginas de la página actual */}
        <button
          type="button"
          onClick={onToggleBookmark}
          title={
            isBookmarked
              ? 'Quitar marcapáginas de esta página (B)'
              : 'Guardar esta página en marcapáginas (B)'
          }
          aria-label="Marcapáginas"
          aria-pressed={isBookmarked}
          className={`p-2 rounded-lg transition-colors cursor-pointer ${
            isBookmarked ? bookmarkActiveBtn : subtleBtn
          }`}
        >
          <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
        </button>

        {/* Compartir enlace y QR en grande */}
        <button
          type="button"
          onClick={onOpenShare}
          title="Compartir enlace y código QR en grande"
          aria-label="Compartir enlace y código QR"
          className={`p-2 rounded-lg transition-colors cursor-pointer ${subtleBtn}`}
        >
          <Share2 className="w-4 h-4" />
        </button>

        {/* Controles de Zoom */}
        <div
          className={`hidden sm:flex items-center rounded-xl border px-1 py-0.5 ${pillGroup}`}
          role="group"
          aria-label="Controles de zoom"
        >
          <button
            type="button"
            onClick={onZoomOut}
            disabled={zoom <= 0.6}
            title="Alejar (-)"
            aria-label="Alejar"
            className={`p-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${subtleBtn}`}
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onResetZoom}
            title="Ajustar a pantalla (0)"
            className={`px-1.5 py-1 text-xs font-semibold tabular-nums rounded-md transition-colors cursor-pointer ${subtleBtn}`}
          >
            {Math.round(zoom * 100)}%
          </button>

          <button
            type="button"
            onClick={onZoomIn}
            disabled={zoom >= 2.5}
            title="Acercar (+)"
            aria-label="Acercar"
            className={`p-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${subtleBtn}`}
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          {Math.abs(zoom - 1) > 0.01 && (
            <button
              type="button"
              onClick={onResetZoom}
              title="Ajustar a pantalla"
              aria-label="Ajustar a pantalla"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${subtleBtn}`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Puntero luminoso */}
        <button
          type="button"
          onClick={onToggleLaser}
          title={
            laserActive
              ? 'Desactivar puntero de presentación (L)'
              : 'Activar puntero luminoso para exponer (L)'
          }
          aria-label="Puntero luminoso"
          aria-pressed={laserActive}
          className={`p-2 rounded-lg transition-colors cursor-pointer hidden md:inline-flex ${
            laserActive ? laserActiveBtn : subtleBtn
          }`}
        >
          <Sparkles className="w-4 h-4" />
        </button>

        {/* Sonido de papel */}
        <button
          type="button"
          onClick={onToggleSound}
          title={soundEnabled ? 'Silenciar sonido de papel' : 'Activar sonido de papel'}
          aria-label="Sonido de paso de página"
          aria-pressed={soundEnabled}
          className={`p-2 rounded-lg transition-colors cursor-pointer hidden lg:inline-flex ${subtleBtn}`}
        >
          {soundEnabled ? (
            <Volume2 className="w-4 h-4" />
          ) : (
            <VolumeX className="w-4 h-4 opacity-55" />
          )}
        </button>

        {/* Imprimir / Guardar PDF A4 (para revistas nativas) */}
        {isNative && (
          <button
            type="button"
            onClick={onPrintPdf}
            title="Imprimir o guardar PDF maquetado en A4"
            aria-label="Imprimir o guardar PDF maquetado"
            className={`p-2 rounded-lg transition-colors cursor-pointer hidden lg:inline-flex ${subtleBtn}`}
          >
            <Printer className="w-4 h-4" />
          </button>
        )}

        {/* Descargar PDF */}
        {pdfUrl && (
          <a
            href={pdfUrl}
            download={`${magazine?.title || 'Revista'}.pdf`}
            title="Descargar PDF original"
            aria-label="Descargar PDF original"
            className={`p-2 rounded-lg transition-colors cursor-pointer hidden xl:inline-flex ${subtleBtn}`}
          >
            <Download className="w-4 h-4" />
          </a>
        )}

        {/* Ambiente biblioteca tarde / nocturna */}
        <button
          type="button"
          onClick={onToggleDeskTheme}
          title={darkDesk ? 'Cambiar a biblioteca de tarde' : 'Cambiar a biblioteca nocturna'}
          aria-label="Cambiar ambiente de biblioteca"
          className={`p-2 rounded-lg transition-colors cursor-pointer hidden md:inline-flex ${subtleBtn}`}
        >
          {darkDesk ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Guía rápida y atajos */}
        <button
          type="button"
          onClick={onOpenHelp}
          title="Ayuda, trucos y atajos (?)"
          aria-label="Ayuda, trucos y atajos"
          className={`p-2 rounded-lg transition-colors cursor-pointer ${subtleBtn}`}
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* Pantalla completa */}
        <button
          type="button"
          onClick={onToggleFullscreen}
          title={isFullscreen ? 'Salir de pantalla completa (F)' : 'Pantalla completa (F)'}
          aria-label="Pantalla completa"
          className={`p-2 rounded-lg transition-colors cursor-pointer ${
            isFullscreen ? activeBtn : subtleBtn
          }`}
        >
          {isFullscreen ? (
            <Minimize2 className="w-4 h-4" />
          ) : (
            <Maximize2 className="w-4 h-4" />
          )}
        </button>
      </div>
    </header>
  );
}
