import { useEffect, useRef, useState } from 'react';
import { X, Sparkles } from 'lucide-react';

/**
 * Capa de puntero láser / trazo luminoso temporal para exponer la revista en clase
 * o defensa del máster. No altera ni escribe nada sobre el PDF.
 */
export function LaserPointerOverlay({ active, onClose, clearTrigger, darkDesk }) {
  const canvasRef = useRef(null);
  const pointsRef = useRef([]);
  const drawingRef = useRef(false);
  const [cursorPos, setCursorPos] = useState(null);

  // Limpiar trazos al cambiar de página o al desactivar
  useEffect(() => {
    pointsRef.current = [];
  }, [clearTrigger, active]);

  // Bucle de animación para desvanecer suavemente los trazos luminosos
  useEffect(() => {
    if (!active) return;

    let rafId = null;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(parent.clientWidth * dpr);
      canvas.height = Math.floor(parent.clientHeight * dpr);
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const TRAIL_LIFETIME = 1850; // ms hasta desvanecerse

    const drawFrame = () => {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const parent = canvas.parentElement;
        if (parent) {
          ctx.clearRect(0, 0, parent.clientWidth, parent.clientHeight);
        }

        const now = performance.now();
        pointsRef.current = pointsRef.current.filter(
          (pt) => now - pt.time < TRAIL_LIFETIME,
        );

        const pts = pointsRef.current;
        if (pts.length > 1) {
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';

          for (let i = 1; i < pts.length; i++) {
            const p0 = pts[i - 1];
            const p1 = pts[i];
            if (p1.strokeId !== p0.strokeId) continue;

            const age = (now - p1.time) / TRAIL_LIFETIME;
            const alpha = Math.max(0, 1 - age * age);

            // Halo exterior cálido
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = `rgba(239, 68, 68, ${alpha * 0.34})`;
            ctx.lineWidth = 11;
            ctx.stroke();

            // Núcleo luminoso nítido
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = `rgba(254, 226, 226, ${alpha * 0.92})`;
            ctx.lineWidth = 3.2;
            ctx.stroke();
          }
        }
      }
      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [active]);

  const strokeIdRef = useRef(0);

  if (!active) return null;

  const getRelCoords = (e) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return null;
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e) => {
    const pos = getRelCoords(e);
    if (!pos) return;
    drawingRef.current = true;
    strokeIdRef.current += 1;
    setCursorPos(pos);
    pointsRef.current.push({
      ...pos,
      time: performance.now(),
      strokeId: strokeIdRef.current,
    });
  };

  const handlePointerMove = (e) => {
    const pos = getRelCoords(e);
    if (!pos) return;
    setCursorPos(pos);
    if (drawingRef.current) {
      pointsRef.current.push({
        ...pos,
        time: performance.now(),
        strokeId: strokeIdRef.current,
      });
    }
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
  };

  return (
    <div
      className="absolute inset-0 z-25 select-none"
      style={{ cursor: 'none', touchAction: 'none' }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={() => {
        drawingRef.current = false;
        setCursorPos(null);
      }}
    >
      <canvas ref={canvasRef} className="block w-full h-full pointer-events-none" />

      {/* Punto láser luminoso */}
      {cursorPos && (
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
        >
          <div className="w-6 h-6 rounded-full bg-red-500/25 blur-[2px] flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_12px_4px_rgba(239,68,68,0.85)] ring-2 ring-white/90" />
          </div>
        </div>
      )}

      {/* Aviso discreto para salir del modo puntero */}
      <div
        className={`pointer-events-auto absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium shadow-lg border backdrop-blur-md cursor-default ${
          darkDesk
            ? 'bg-stone-900/90 border-red-500/35 text-stone-100'
            : 'bg-[#fcfaf5]/95 border-red-400/40 text-stone-800'
        }`}
        onPointerDown={(e) => e.stopPropagation()}
        onPointerMove={(e) => e.stopPropagation()}
      >
        <Sparkles className="w-3.5 h-3.5 text-red-500 shrink-0" />
        <span>Puntero activo · Arrastra para señalar temporalmente</span>
        <button
          type="button"
          onClick={onClose}
          className="ml-1 p-0.5 rounded-full hover:bg-red-500/15 text-red-600 cursor-pointer"
          title="Desactivar puntero (Esc o L)"
          aria-label="Desactivar puntero"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
