// Lightweight 8-bit chiptune Web Audio synthesizer (no external assets)
let audioCtx: AudioContext | null = null;
let muted = false;

export function setAudioMuted(next: boolean): void {
  muted = next;
}

export function isAudioMuted(): boolean {
  return muted;
}

function getCtx(): AudioContext | null {
  if (muted || typeof window === 'undefined') return null;
  const AudioCtor = window.AudioContext || (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
  if (!AudioCtor) return null;
  if (!audioCtx) {
    audioCtx = new AudioCtor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'square',
  volume = 0.045,
  delay = 0
): void {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playClick(): void {
  playTone(520, 0.055, 'square', 0.03);
}

export function playGood(): void {
  playTone(523, 0.08, 'square', 0.035, 0);
  playTone(659, 0.08, 'square', 0.035, 0.07);
  playTone(784, 0.14, 'triangle', 0.05, 0.14);
}

export function playBad(): void {
  playTone(280, 0.1, 'sawtooth', 0.03, 0);
  playTone(210, 0.18, 'sawtooth', 0.03, 0.09);
}

export function playBirth(): void {
  playTone(392, 0.1, 'square', 0.035, 0);
  playTone(523, 0.1, 'square', 0.035, 0.1);
  playTone(659, 0.12, 'square', 0.035, 0.2);
  playTone(784, 0.28, 'triangle', 0.05, 0.31);
}

export function playMilestone(): void {
  playTone(440, 0.09, 'square', 0.035, 0);
  playTone(554, 0.09, 'square', 0.035, 0.08);
  playTone(659, 0.09, 'square', 0.035, 0.16);
  playTone(880, 0.22, 'triangle', 0.045, 0.24);
}

export function playBell(): void {
  playTone(293.66, 0.9, 'sine', 0.06, 0);
  playTone(587.33, 0.55, 'triangle', 0.025, 0);
}
