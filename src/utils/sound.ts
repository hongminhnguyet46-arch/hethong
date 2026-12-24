// Synthesized Web Audio sound effects for the mystical gate and interface.
// Requires zero external audio assets and activates strictly after user gestures.

let audioCtx: AudioContext | null = null;
let isMuted = false;

function getContext(): AudioContext | null {
  if (isMuted || typeof window === 'undefined') {
    return null;
  }
  if (!audioCtx) {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) {
      return null;
    }
    audioCtx = new AudioContextCtor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {
      // Ignore autoplay rejections until next gesture
    });
  }
  return audioCtx;
}

export function setSoundMuted(muted: boolean): void {
  isMuted = muted;
}

export function getSoundMuted(): boolean {
  return isMuted;
}

export function playGateSealGlow(): void {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const notes = [293.66, 440, 587.33, 659.25, 880]; // D minor / ethereal pentatonic shimmer

  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, now + idx * 0.08);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.008, now + 1.8);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(4200, now + 0.9);

    gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
    gain.gain.exponentialRampToValueAtTime(0.055, now + idx * 0.08 + 0.25);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2 + idx * 0.12);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + idx * 0.08);
    osc.stop(now + 2.5 + idx * 0.12);
  });
}

export function playGateOpen(): void {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // 1. Deep resonant ancient stone/metal sliding rumble
  const bufferSize = Math.floor(ctx.sampleRate * 3.0);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    // Brown noise filter for deep stone resonance
    data[i] = (lastOut + 0.025 * white) / 1.025;
    lastOut = data[i];
    data[i] *= 3.2;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = 'lowpass';
  bandpass.frequency.setValueAtTime(95, now);
  bandpass.frequency.exponentialRampToValueAtTime(280, now + 1.4);
  bandpass.frequency.exponentialRampToValueAtTime(110, now + 2.8);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.0001, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.18, now + 0.45);
  noiseGain.gain.exponentialRampToValueAtTime(0.11, now + 2.0);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.95);

  noise.connect(bandpass);
  bandpass.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 3.0);

  // 2. Ethereal swelling celestial chord as light floods out
  const chord = [146.83, 220, 293.66, 440, 523.25];
  chord.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = idx < 2 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, now + 0.15);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.01, now + 2.8);

    gain.gain.setValueAtTime(0.0001, now + 0.15);
    gain.gain.exponentialRampToValueAtTime(idx < 2 ? 0.05 : 0.025, now + 1.3);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.1);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + 0.15);
    osc.stop(now + 3.2);
  });
}

export function playGateClose(): void {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(160, now);
  osc.frequency.exponentialRampToValueAtTime(52, now + 0.65);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.12, now + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.75);
}

export function playGateError(): void {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  [185, 138.59].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + idx * 0.09);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.92, now + 0.45);

    gain.gain.setValueAtTime(0.0001, now + idx * 0.09);
    gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.09 + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + idx * 0.09);
    osc.stop(now + 0.6);
  });
}

export function playClickChime(): void {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(784, now);
  osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.14);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.035, now + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.26);
}

export function playCultivatePulse(): void {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  [392, 587.33, 784].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + idx * 0.06);
    gain.gain.setValueAtTime(0.0001, now + idx * 0.06);
    gain.gain.exponentialRampToValueAtTime(0.045, now + idx * 0.06 + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85 + idx * 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + idx * 0.06);
    osc.stop(now + 0.95 + idx * 0.08);
  });
}
