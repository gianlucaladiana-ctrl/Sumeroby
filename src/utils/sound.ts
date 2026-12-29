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
/* Original Thrilling Orchestral Adventure March (136 BPM, 16-bar loop)       */
/* Multi-layer Web Audio synth:                                               */
/*  - Dual-octave heroic brass fanfare with resonant filter sweep             */
/*  - Subtle temple echo delay + DynamicsCompressor for cinematic punch       */
/*  - Galloping low-brass / string ostinato                                   */
/*  - Deep timpani, bass drum, crisp marching snare & cymbal crashes          */
/*  - High soaring horn counter-melody                                        */
/* -------------------------------------------------------------------------- */

const NOTE: Record<string, number> = {
  D2: 73.42, E2: 82.41, F2: 87.31, G2: 98.0, A2: 110.0, Bb2: 116.54, C3: 130.81,
  D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, Bb3: 233.08, C4: 261.63,
  D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, Bb4: 466.16, C5: 523.25,
  D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0,
};

interface ScoreNote {
  step: number;
  note: string;
  len: number;
  vol?: number;
}

// 128 eighth-note steps = 16 exciting bars of 4/4 at 136 BPM
const HERO_BRASS: ScoreNote[] = [
  // Intro vamp (bars 1–2): anticipation drum/brass call
  { step: 0, note: 'D4', len: 1.2, vol: 0.9 },
  { step: 3, note: 'D4', len: 0.8, vol: 0.85 },
  { step: 4, note: 'A4', len: 2.5, vol: 1.1 },
  { step: 8, note: 'D4', len: 1.2, vol: 0.9 },
  { step: 11, note: 'E4', len: 0.8, vol: 0.9 },
  { step: 12, note: 'F4', len: 1.5, vol: 1.05 },
  { step: 14, note: 'G4', len: 1.5, vol: 1.1 },

  // Main heroic motif A (bars 3–6)
  { step: 16, note: 'E4', len: 1.4, vol: 1.0 },
  { step: 18, note: 'F4', len: 0.9, vol: 0.95 },
  { step: 19, note: 'G4', len: 1.4, vol: 1.05 },
  { step: 21, note: 'C5', len: 4.5, vol: 1.2 },
  { step: 26, note: 'D4', len: 1.4, vol: 0.95 },
  { step: 28, note: 'E4', len: 0.9, vol: 0.95 },
  { step: 29, note: 'F4', len: 3.0, vol: 1.1 },

  { step: 32, note: 'G4', len: 1.4, vol: 1.05 },
  { step: 34, note: 'A4', len: 0.9, vol: 1.0 },
  { step: 35, note: 'Bb4', len: 1.4, vol: 1.1 },
  { step: 37, note: 'F5', len: 4.5, vol: 1.22 },
  { step: 42, note: 'A4', len: 1.2, vol: 1.0 },
  { step: 44, note: 'Bb4', len: 0.9, vol: 1.0 },
  { step: 45, note: 'C5', len: 1.4, vol: 1.1 },
  { step: 47, note: 'D5', len: 1.4, vol: 1.15 },

  // Heroic repeat higher climax (bars 7–8)
  { step: 48, note: 'E5', len: 4.2, vol: 1.25 },
  { step: 53, note: 'D5', len: 1.3, vol: 1.1 },
  { step: 55, note: 'C5', len: 1.3, vol: 1.05 },
  { step: 57, note: 'A4', len: 2.5, vol: 1.1 },
  { step: 60, note: 'G4', len: 3.5, vol: 1.15 },

  // Dramatic Mesopotamian Mystery Bridge B (bars 9–12)
  { step: 64, note: 'A4', len: 2.0, vol: 1.05 },
  { step: 67, note: 'Bb4', len: 1.0, vol: 0.95 },
  { step: 68, note: 'A4', len: 2.5, vol: 1.1 },
  { step: 72, note: 'F4', len: 2.0, vol: 1.0 },
  { step: 75, note: 'G4', len: 1.0, vol: 0.95 },
  { step: 76, note: 'A4', len: 3.2, vol: 1.15 },

  { step: 80, note: 'Bb4', len: 2.0, vol: 1.08 },
  { step: 83, note: 'C5', len: 1.0, vol: 1.0 },
  { step: 84, note: 'D5', len: 3.5, vol: 1.2 },
  { step: 88, note: 'C5', len: 1.5, vol: 1.05 },
  { step: 90, note: 'Bb4', len: 1.5, vol: 1.05 },
  { step: 92, note: 'A4', len: 3.5, vol: 1.12 },

  // High-Energy Chase / Discovery Fanfare C (bars 13–16)
  { step: 96, note: 'C5', len: 1.4, vol: 1.18 },
  { step: 98, note: 'D5', len: 0.9, vol: 1.1 },
  { step: 99, note: 'E5', len: 1.4, vol: 1.2 },
  { step: 101, note: 'G5', len: 4.5, vol: 1.28 },
  { step: 106, note: 'F5', len: 1.4, vol: 1.18 },
  { step: 108, note: 'E5', len: 0.9, vol: 1.1 },
  { step: 109, note: 'D5', len: 2.8, vol: 1.15 },

  { step: 112, note: 'C5', len: 2.0, vol: 1.18 },
  { step: 114, note: 'A4', len: 2.0, vol: 1.1 },
  { step: 116, note: 'D5', len: 2.0, vol: 1.2 },
  { step: 118, note: 'A4', len: 1.8, vol: 1.1 },
  { step: 120, note: 'G4', len: 1.8, vol: 1.08 },
  { step: 122, note: 'E4', len: 1.8, vol: 1.05 },
  { step: 124, note: 'A4', len: 3.2, vol: 1.22 },
];

// High string/horn counter-melody harmony on soaring sections
const COUNTER_HORNS: ScoreNote[] = [
  { step: 21, note: 'G4', len: 4.0, vol: 0.65 },
  { step: 37, note: 'A4', len: 4.0, vol: 0.68 },
  { step: 48, note: 'C5', len: 4.0, vol: 0.72 },
  { step: 64, note: 'D4', len: 3.5, vol: 0.6 },
  { step: 72, note: 'A3', len: 3.5, vol: 0.6 },
  { step: 84, note: 'F4', len: 3.5, vol: 0.68 },
  { step: 96, note: 'G4', len: 2.0, vol: 0.72 },
  { step: 101, note: 'C5', len: 4.2, vol: 0.78 },
  { step: 112, note: 'F4', len: 2.0, vol: 0.7 },
  { step: 120, note: 'C4', len: 3.5, vol: 0.65 },
];

// Relentless chord roots per bar (every 8 steps = 1 bar of 4/4)
const BAR_ROOTS: string[] = [
  'D3', 'D3', // bars 1–2
  'C3', 'F3', // bars 3–4
  'Bb2', 'C3', // bars 5–6
  'F3', 'G3', // bars 7–8
  'D3', 'Bb2', // bars 9–10
  'G2', 'A2', // bars 11–12
  'C3', 'D3', // bars 13–14
  'F3', 'A2', // bars 15–16
];

const BAR_FIFTHS: string[] = [
  'A2', 'A2',
  'G2', 'C3',
  'F2', 'G2',
  'C3', 'D3',
  'A2', 'F2',
  'D3', 'E3',
  'G2', 'A2',
  'C3', 'E3',
];

let musicTimer: number | null = null;
let musicMaster: GainNode | null = null;
let echoBus: DelayNode | null = null;
let noiseBuffer: AudioBuffer | null = null;
let cymbalBuffer: AudioBuffer | null = null;
let currentStep = 0;

function ensureBuffers(ctx: AudioContext) {
  if (!noiseBuffer) {
    const len = Math.floor(ctx.sampleRate * 0.14);
    noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  }
  if (!cymbalBuffer) {
    const len = Math.floor(ctx.sampleRate * 0.85);
    cymbalBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = cymbalBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2);
    }
  }
}

function playOrchestralBrass(
  ctx: AudioContext,
  dest: AudioNode,
  freq: number,
  startTime: number,
  dur: number,
  vol = 1,
  withOctave = false
) {
  const oscA = ctx.createOscillator();
  const oscB = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  oscA.type = 'sawtooth';
  oscB.type = withOctave ? 'sawtooth' : 'triangle';
  oscA.frequency.setValueAtTime(freq, startTime);
  oscB.frequency.setValueAtTime(withOctave ? freq * 0.5 : freq, startTime);
  oscA.detune.setValueAtTime(-6, startTime);
  oscB.detune.setValueAtTime(6, startTime);

  filter.type = 'lowpass';
  filter.Q.setValueAtTime(2.0, startTime);
  filter.frequency.setValueAtTime(420, startTime);
  filter.frequency.exponentialRampToValueAtTime(2800, startTime + 0.045);
  filter.frequency.exponentialRampToValueAtTime(1050, startTime + Math.max(0.08, dur));

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(0.095 * vol, startTime + 0.028);
  gain.gain.exponentialRampToValueAtTime(0.068 * vol, startTime + dur * 0.65);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur + 0.03);

  oscA.connect(filter);
  oscB.connect(filter);
  filter.connect(gain);
  gain.connect(dest);

  oscA.start(startTime);
  oscB.start(startTime);
  oscA.stop(startTime + dur + 0.06);
  oscB.stop(startTime + dur + 0.06);
}

function playStringOstinato(
  ctx: AudioContext,
  dest: AudioNode,
  freq: number,
  startTime: number,
  accent: boolean
) {
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(freq, startTime);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(accent ? 920 : 560, startTime);
  filter.frequency.exponentialRampToValueAtTime(240, startTime + 0.14);

  const peak = accent ? 0.14 : 0.075;
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(peak, startTime + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.16);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  osc.start(startTime);
  osc.stop(startTime + 0.18);
}

function playTimpaniBoom(
  ctx: AudioContext,
  dest: AudioNode,
  freq: number,
  startTime: number,
  accent = false
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq * 1.45, startTime);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.48, startTime + 0.28);

  const peak = accent ? 0.28 : 0.16;
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(peak, startTime + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.32);

  osc.connect(gain);
  gain.connect(dest);
  osc.start(startTime);
  osc.stop(startTime + 0.34);
}

function playMarchSnare(
  ctx: AudioContext,
  dest: AudioNode,
  startTime: number,
  strength = 1
) {
  ensureBuffers(ctx);
  if (!noiseBuffer) return;

  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(2100, startTime);
  filter.Q.setValueAtTime(1.25, startTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(0.095 * strength, startTime + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.095);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  src.start(startTime);
  src.stop(startTime + 0.11);
}

function playCymbalCrash(ctx: AudioContext, dest: AudioNode, startTime: number) {
  ensureBuffers(ctx);
  if (!cymbalBuffer) return;

  const src = ctx.createBufferSource();
  src.buffer = cymbalBuffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.setValueAtTime(4200, startTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(0.11, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.8);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  src.start(startTime);
  src.stop(startTime + 0.84);
}

export function startAdventureMusic(): boolean {
  const ctx = getContext();
  if (!ctx) return false;
  if (musicTimer !== null) return true;

  if (!musicMaster) {
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.setValueAtTime(-16, ctx.currentTime);
    comp.knee.setValueAtTime(18, ctx.currentTime);
    comp.ratio.setValueAtTime(4, ctx.currentTime);
    comp.attack.setValueAtTime(0.008, ctx.currentTime);
    comp.release.setValueAtTime(0.14, ctx.currentTime);

    musicMaster = ctx.createGain();
    musicMaster.gain.setValueAtTime(0.46, ctx.currentTime);

    // Subtle stone-temple echo bus
    echoBus = ctx.createDelay(0.6);
    echoBus.delayTime.setValueAtTime(0.22, ctx.currentTime);
    const echoFeedback = ctx.createGain();
    echoFeedback.gain.setValueAtTime(0.24, ctx.currentTime);
    const echoFilter = ctx.createBiquadFilter();
    echoFilter.type = 'lowpass';
    echoFilter.frequency.setValueAtTime(1600, ctx.currentTime);
    const echoWet = ctx.createGain();
    echoWet.gain.setValueAtTime(0.28, ctx.currentTime);

    musicMaster.connect(comp);
    musicMaster.connect(echoBus);
    echoBus.connect(echoFilter);
    echoFilter.connect(echoFeedback);
    echoFeedback.connect(echoBus);
    echoFilter.connect(echoWet);
    echoWet.connect(comp);
    comp.connect(ctx.destination);
  } else {
    musicMaster.gain.setTargetAtTime(0.46, ctx.currentTime, 0.08);
  }

  ensureBuffers(ctx);
  const stepDurationMs = 220; // ~136 BPM brisk explorer gallop
  const stepSec = stepDurationMs / 1000;
  currentStep = 0;

  const tick = () => {
    if (!audioCtx || !musicMaster) return;
    const now = audioCtx.currentTime + 0.025;
    const step = currentStep % 128;
    const barIdx = Math.floor(step / 8);
    const beatInBar = step % 8;

    const rootFreq = NOTE[BAR_ROOTS[barIdx]] ?? 146.83;
    const fifthFreq = NOTE[BAR_FIFTHS[barIdx]] ?? 110.0;

    // 1. Heroic dual-octave brass melody
    for (const m of HERO_BRASS) {
      if (m.step === step && NOTE[m.note]) {
        playOrchestralBrass(
          audioCtx,
          musicMaster,
          NOTE[m.note],
          now,
          m.len * stepSec,
          m.vol ?? 1,
          step >= 16 // Fuller octave doubling after intro
        );
      }
    }

    // 2. Counter-melody horns
    for (const h of COUNTER_HORNS) {
      if (h.step === step && NOTE[h.note]) {
        playOrchestralBrass(
          audioCtx,
          musicMaster,
          NOTE[h.note],
          now,
          h.len * stepSec,
          h.vol ?? 0.65,
          false
        );
      }
    }

    // 3. Relentless driving low-brass/string ostinato (gallop feel)
    const ostiFreq = beatInBar === 0 || beatInBar === 4 ? rootFreq : fifthFreq;
    if (beatInBar % 2 === 0 || beatInBar === 3 || beatInBar === 7) {
      playStringOstinato(
        audioCtx,
        musicMaster,
        ostiFreq,
        now,
        beatInBar === 0 || beatInBar === 4
      );
    }

    // 4. Timpani & booming bass drum
    if (beatInBar === 0) {
      playTimpaniBoom(audioCtx, musicMaster, rootFreq, now, true);
    } else if (beatInBar === 4) {
      playTimpaniBoom(audioCtx, musicMaster, fifthFreq, now, false);
    } else if (beatInBar === 6 && barIdx % 2 === 1) {
      playTimpaniBoom(audioCtx, musicMaster, fifthFreq, now, false);
    }

    // 5. Crisp marching snare & upbeat fills
    if (beatInBar === 2 || beatInBar === 6) {
      playMarchSnare(audioCtx, musicMaster, now, 1.0);
    } else if (beatInBar === 7) {
      playMarchSnare(audioCtx, musicMaster, now, 0.55);
      // Fast double-stroke snare roll at end of every 4th bar
      if (barIdx % 4 === 3) {
        playMarchSnare(audioCtx, musicMaster, now + stepSec * 0.5, 0.72);
      }
    }

    // 6. Cymbal crash on exciting section starts
    if (step === 16 || step === 48 || step === 64 || step === 96) {
      playCymbalCrash(audioCtx, musicMaster, now);
    }

    currentStep = (currentStep + 1) % 128;
  };

  tick();
  musicTimer = window.setInterval(tick, stepDurationMs);
  return true;
}

export function stopAdventureMusic() {
  if (musicTimer !== null) {
    window.clearInterval(musicTimer);
    musicTimer = null;
  }
  if (audioCtx && musicMaster) {
    try {
      musicMaster.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.08);
    } catch {
      // Ignore
    }
  }
}

export function isAdventureMusicPlaying(): boolean {
  return musicTimer !== null;
}
