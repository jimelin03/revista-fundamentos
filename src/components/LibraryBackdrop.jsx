const LIBRARY_BG_URL = `${import.meta.env.BASE_URL}assets/revista/bg_biblioteca_chill.jpg`;

/**
 * Fondo ambiental tipo biblioteca acogedora ("chill") compartido entre
 * el lector de portadas y el lector de revistas, con velo suave para no cansar la vista.
 */
export function LibraryBackdrop({ darkDesk, mode = 'reader' }) {
  const isShowcase = mode === 'library';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Fotografía desenfocada de biblioteca cálida */}
      <div
        className={`absolute inset-0 bg-cover bg-center transition-all duration-500 ${
          darkDesk
            ? 'scale-105 blur-[4px] brightness-[0.34] saturate-[0.88]'
            : isShowcase
              ? 'scale-105 blur-[2px] brightness-[0.86] saturate-[0.98]'
              : 'scale-105 blur-[3.5px] brightness-[0.84] saturate-[0.92]'
        }`}
        style={{ backgroundImage: `url("${LIBRARY_BG_URL}")` }}
      />

      {/* Velo ambiental suave para legibilidad y calma visual */}
      <div
        className="absolute inset-0 transition-all duration-500"
        style={{
          background: darkDesk
            ? 'radial-gradient(ellipse at 50% 35%, rgba(44, 34, 24, 0.42) 0%, rgba(18, 14, 11, 0.80) 76%, rgba(12, 9, 7, 0.90) 100%)'
            : isShowcase
              ? 'radial-gradient(ellipse at 50% 38%, rgba(255, 244, 224, 0.10) 0%, rgba(42, 30, 20, 0.30) 68%, rgba(26, 18, 12, 0.54) 100%)'
              : 'radial-gradient(ellipse at 50% 42%, rgba(248, 241, 228, 0.30) 0%, rgba(66, 50, 34, 0.28) 70%, rgba(36, 26, 18, 0.48) 100%)',
        }}
      />
    </div>
  );
}
