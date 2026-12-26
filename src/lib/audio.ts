/**
 * Bibliothèque audio : tous les sons sont synthétisés en direct
 * avec l'API Web Audio. Aucun fichier externe n'est chargé.
 */

let ctx: AudioContext | null = null;

/** Récupère (ou crée) le contexte audio. À appeler après un clic utilisateur. */
export function getCtx(): AudioContext {
  if (!ctx) {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

/** Joue une note simple avec enveloppe. */
export function playTone(
  freq: number,
  duration = 0.4,
  type: OscillatorType = "sine",
  volume = 0.1
) {
  const c = getCtx();
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const now = c.currentTime;
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain).connect(c.destination);
  osc.start(now);
  osc.stop(now + duration + 0.05);
}

/** Joue une séquence de notes. */
export function playSequence(
  notes: { f: number; d: number; t?: OscillatorType }[],
  volume = 0.08
) {
  let t = 0;
  notes.forEach((n) => {
    setTimeout(() => playTone(n.f, n.d, n.t ?? "sine", volume), t * 1000);
    t += n.d;
  });
}

/** Joue un bruit blanc filtré (grésillement, souffle, parasites). */
export function playNoise(duration = 1, filterFreq = 1200, volume = 0.08) {
  const c = getCtx();
  const bufferSize = Math.floor(c.sampleRate * duration);
  const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buffer;
  const filter = c.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = filterFreq;
  const gain = c.createGain();
  gain.gain.value = volume;
  const now = c.currentTime;
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  src.connect(filter).connect(gain).connect(c.destination);
  src.start(now);
  src.stop(now + duration);
}

/** Sons bruts de la collection, utilisés par le studio et le quiz. */
export const OBJECT_SOUNDS: Record<string, () => void> = {
  telephone: () => {
    playTone(660, 0.35, "square", 0.15);
    setTimeout(() => playTone(550, 0.35, "square", 0.15), 380);
  },
  machine: () => {
    for (let i = 0; i < 6; i++) {
      setTimeout(() => playTone(1800, 0.02, "square", 0.08), i * 60);
    }
  },
  radio: () => playNoise(0.8, 1500, 0.08),
  gramophone: () => {
    playNoise(0.6, 700, 0.07);
    playTone(196, 0.8, "triangle", 0.12);
  },
  tournedisque: () => {
    playNoise(0.5, 500, 0.06);
    playTone(330, 0.6, "sine", 0.1);
  },
  cassette: () => playNoise(0.7, 2200, 0.07),
  horloge: () => {
    playTone(1200, 0.03, "square", 0.1);
    setTimeout(() => playTone(1000, 0.03, "square", 0.1), 500);
  },
  projecteur: () => {
    playTone(90, 0.8, "sawtooth", 0.08);
    for (let i = 0; i < 6; i++) {
      setTimeout(() => playTone(1400, 0.02, "square", 0.05), i * 100);
    }
  },
};