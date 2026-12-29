// Web Audio API sound effects + looped MP3 background soundtrack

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
/* Background Soundtrack (user-uploaded MP3 played in continuous loop)        */
/* -------------------------------------------------------------------------- */

const SOUNDTRACK_SRC = '/assets/aistudio/Main_Theme_e3fdd301.mp3';
const SOUNDTRACK_VOLUME = 0.55;

let bgAudio: HTMLAudioElement | null = null;
let musicRequested = false;

function getBgAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!bgAudio) {
    bgAudio = new Audio(SOUNDTRACK_SRC);
    bgAudio.loop = true;
    bgAudio.preload = 'auto';
    bgAudio.volume = SOUNDTRACK_VOLUME;
  }
  return bgAudio;
}

export function startAdventureMusic(onError?: () => void): boolean {
  const audio = getBgAudio();
  if (!audio) return false;

  musicRequested = true;
  audio.loop = true;
  audio.volume = SOUNDTRACK_VOLUME;

  const playPromise = audio.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      musicRequested = false;
      onError?.();
    });
  }
  return true;
}

export function stopAdventureMusic(resetPosition = false) {
  musicRequested = false;
  if (!bgAudio) return;
  try {
    bgAudio.pause();
    if (resetPosition) {
      bgAudio.currentTime = 0;
    }
  } catch {
    // Ignore
  }
}

export function isAdventureMusicPlaying(): boolean {
  return musicRequested && bgAudio !== null && !bgAudio.paused;
}

