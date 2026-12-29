// Web Audio API sound effects + rich heroic orchestral adventure march synthesizer

let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    try {
      audioCtx = new AudioContextClass();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.08,
  delay = 0
) {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playClick(muted: boolean) {
  if (muted) return;
  playTone(520, 0.06, 'triangle', 0.05);
}

export function playDial(muted: boolean) {
  if (muted) return;
  playTone(340, 0.055, 'triangle', 0.06);
  playTone(680, 0.04, 'sine', 0.03, 0.02);
}

export function playCorrect(muted: boolean) {
  if (muted) return;
  playTone(523.25, 0.16, 'sine', 0.08, 0);
  playTone(659.25, 0.18, 'sine', 0.08, 0.07);
  playTone(783.99, 0.28, 'sine', 0.09, 0.14);
}

export function playWrong(muted: boolean) {
  if (muted) return;
  playTone(240, 0.14, 'triangle', 0.07, 0);
  playTone(195, 0.22, 'triangle', 0.07, 0.09);
}

export function playDigitUnlock(muted: boolean) {
  if (muted) return;
  playTone(523.25, 0.18, 'triangle', 0.08, 0);
  playTone(659.25, 0.18, 'triangle', 0.08, 0.08);
  playTone(783.99, 0.2, 'triangle', 0.08, 0.16);
  playTone(1046.5, 0.45, 'sine', 0.095, 0.24);
}

export function playVictory(muted: boolean) {
  if (muted) return;
  const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5, 1567.98];
  notes.forEach((freq, i) => {
    playTone(freq, 0.42 + i * 0.04, 'triangle', 0.09, i * 0.09);
  });
}

/* -------------------------------------------------------------------------- */
/* Colonna sonora principale in loop (file audio salvato in public/assets)    */
/* -------------------------------------------------------------------------- */

export const SOUNDTRACK_URL = '/assets/aistudio/Main_Theme_e3fdd301.mp3';
const SOUNDTRACK_VOLUME = 0.45;

let soundtrackAudio: HTMLAudioElement | null = null;
const musicStateListeners = new Set<(playing: boolean) => void>();

function notifyMusicState() {
  const playing = isAdventureMusicPlaying();
  musicStateListeners.forEach((listener) => listener(playing));
}

function getSoundtrackAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!soundtrackAudio) {
    const audio = new Audio(SOUNDTRACK_URL);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = SOUNDTRACK_VOLUME;
    audio.addEventListener('play', notifyMusicState);
    audio.addEventListener('pause', notifyMusicState);
    audio.addEventListener('ended', notifyMusicState);
    soundtrackAudio = audio;
  }
  return soundtrackAudio;
}

export function subscribeAdventureMusicState(
  listener: (playing: boolean) => void
): () => void {
  musicStateListeners.add(listener);
  listener(isAdventureMusicPlaying());
  return () => {
    musicStateListeners.delete(listener);
  };
}

export async function startAdventureMusic(): Promise<boolean> {
  const audio = getSoundtrackAudio();
  if (!audio) return false;
  audio.loop = true;
  if (!audio.paused && !audio.ended) {
    notifyMusicState();
    return true;
  }
  try {
    await audio.play();
    notifyMusicState();
    return true;
  } catch {
    notifyMusicState();
    return false;
  }
}

export function stopAdventureMusic() {
  if (!soundtrackAudio) return;
  try {
    soundtrackAudio.pause();
  } catch {
    // Ignore
  }
  notifyMusicState();
}

export function isAdventureMusicPlaying(): boolean {
  return Boolean(soundtrackAudio && !soundtrackAudio.paused && !soundtrackAudio.ended);
}
