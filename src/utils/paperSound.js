let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Sintetiza un sonido suave y natural de hoja de revista pasando (Web Audio API).
 * No requiere archivos externos ni bloquea la interfaz.
 */
export function playPaperTurnSound(direction = 'next') {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const duration = 0.24;
    const sampleRate = ctx.sampleRate;
    const frameCount = Math.floor(sampleRate * duration);

    const buffer = ctx.createBuffer(1, frameCount, sampleRate);
    const data = buffer.getChannelData(0);

    // Ruido filtrado con envolvente suave similar al roce de papel satinado
    let last = 0;
    for (let i = 0; i < frameCount; i++) {
      const t = i / frameCount;
      const white = Math.random() * 2 - 1;
      last = (last + 0.08 * white) / 1.08;
      // Envolvente en dos fases: leve despegue + asentamiento suave
      const attack = Math.min(1, t / 0.18);
      const decay = Math.pow(1 - t, 1.55);
      const wave = 0.65 + 0.35 * Math.sin(t * Math.PI * 2.2);
      data[i] = (white * 0.22 + last * 1.35) * attack * decay * wave;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.15;

    // Barrido de frecuencia sutil según dirección del paso de página
    if (direction === 'prev') {
      filter.frequency.setValueAtTime(1650, now);
      filter.frequency.exponentialRampToValueAtTime(950, now + duration);
    } else {
      filter.frequency.setValueAtTime(1150, now);
      filter.frequency.exponentialRampToValueAtTime(1950, now + duration * 0.6);
      filter.frequency.exponentialRampToValueAtTime(980, now + duration);
    }

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    source.start(now);
    source.stop(now + duration + 0.02);
  } catch {
    // Silenciar si el navegador bloquea audio antes de interacción
  }
}
