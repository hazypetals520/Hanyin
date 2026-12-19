const STORAGE_KEY = 'hanin_sound_muted';

class PortfolioSoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private ambientGain: GainNode | null = null;
  private ambientTimer: number | null = null;
  private melodyTimer: number | null = null;
  private ambientActive = false;
  private chordIndex = 0;
  private melodyStep = 0;
  private muted = false;
  private listeners = new Set<(muted: boolean) => void>();

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        this.muted = window.localStorage.getItem(STORAGE_KEY) === 'true';
      } catch {
        this.muted = false;
      }
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public subscribe(listener: (muted: boolean) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit() {
    this.listeners.forEach((fn) => fn(this.muted));
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    if (!this.noiseBuffer && this.ctx) {
      const sampleRate = this.ctx.sampleRate;
      const length = Math.floor(sampleRate * 0.5);
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }
    return this.ctx;
  }

  public unlockAndStartAmbient() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (!this.ambientActive) {
      this.startAmbient();
    }
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    try {
      window.localStorage.setItem(STORAGE_KEY, String(this.muted));
    } catch {
      // ignore storage errors
    }

    if (this.muted) {
      this.stopAmbient();
    } else {
      const ctx = this.ensureContext();
      if (ctx) {
        this.startAmbient();
        this.playClick();
      }
    }

    this.emit();
    return this.muted;
  }

  private playAmbientChord() {
    const ctx = this.ctx;
    const bus = this.ambientGain;
    if (!ctx || !bus || !this.ambientActive || this.muted) return;

    // Bright, cheerful major pop/lo-fi progression (Hz): Cmaj9 → G6 → Am7 → Fmaj9
    const chords: number[][] = [
      [261.63, 329.63, 392.0, 493.88, 587.33],
      [196.0, 293.66, 392.0, 493.88, 587.33],
      [220.0, 261.63, 329.63, 392.0, 523.25],
      [174.61, 261.63, 329.63, 440.0, 523.25],
    ];

    const notes = chords[this.chordIndex % chords.length];
    this.chordIndex = (this.chordIndex + 1) % chords.length;

    const now = ctx.currentTime;
    const chordDuration = 3.8;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((idx % 2 === 0 ? -1 : 1) * 2.5, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(980 + idx * 140, now);
      filter.frequency.exponentialRampToValueAtTime(1450 + idx * 110, now + 0.9);
      filter.frequency.exponentialRampToValueAtTime(860, now + chordDuration);

      const peak = idx === 0 ? 0.14 : 0.065;
      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(peak, now + 0.32);
      noteGain.gain.linearRampToValueAtTime(peak * 0.72, now + 2.2);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + chordDuration);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(bus);

      osc.start(now);
      osc.stop(now + chordDuration + 0.06);
    });
  }

  private playCheerfulPluck() {
    const ctx = this.ctx;
    const bus = this.ambientGain;
    if (!ctx || !bus || !this.ambientActive || this.muted) return;

    // Playful marimba/kalimba melody in C major pentatonic (0 = gentle rest)
    const melody: number[] = [
      523.25, 659.25, 783.99, 659.25, 880.0, 0, 783.99, 659.25,
      587.33, 659.25, 783.99, 0, 1046.5, 880.0, 783.99, 0,
      659.25, 523.25, 659.25, 783.99, 880.0, 783.99, 659.25, 0,
      587.33, 523.25, 659.25, 0, 783.99, 659.25, 523.25, 0,
    ];

    const freq = melody[this.melodyStep % melody.length];
    this.melodyStep = (this.melodyStep + 1) % melody.length;
    if (freq === 0) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    const overGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

    overGain.gain.setValueAtTime(0.0001, now);
    overGain.gain.linearRampToValueAtTime(0.025, now + 0.008);
    overGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(bus);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 0.45);
    overtone.stop(now + 0.18);
  }

  private startAmbient() {
    const ctx = this.ctx;
    if (!ctx || this.ambientActive) return;

    if (!this.ambientGain) {
      this.ambientGain = ctx.createGain();
      this.ambientGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      this.ambientGain.connect(ctx.destination);
    }

    this.ambientActive = true;
    const now = ctx.currentTime;
    this.ambientGain.gain.cancelScheduledValues(now);
    this.ambientGain.gain.setValueAtTime(Math.max(0.0001, this.ambientGain.gain.value), now);
    this.ambientGain.gain.linearRampToValueAtTime(0.085, now + 1.0);

    this.playAmbientChord();
    this.playCheerfulPluck();

    this.ambientTimer = window.setInterval(() => {
      this.playAmbientChord();
    }, 3400);

    this.melodyTimer = window.setInterval(() => {
      this.playCheerfulPluck();
    }, 425);
  }

  private stopAmbient() {
    this.ambientActive = false;
    if (this.ambientTimer !== null) {
      window.clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
    if (this.melodyTimer !== null) {
      window.clearInterval(this.melodyTimer);
      this.melodyTimer = null;
    }
    if (this.ctx && this.ambientGain) {
      const now = this.ctx.currentTime;
      this.ambientGain.gain.cancelScheduledValues(now);
      this.ambientGain.gain.setValueAtTime(Math.max(0.0001, this.ambientGain.gain.value), now);
      this.ambientGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    }
  }

  /** Subtle tactile UI click sound for buttons and links */
  public playClick() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(560, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.055);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.075);
  }

  /** Cardboard / paper sleeve flip sound for the Collections vinyl crate */
  public playCardFlip() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;

    const now = ctx.currentTime;

    // 1. Filtered noise burst resembling thick paper/cardboard flicking
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.setValueAtTime(980, now);
    band.frequency.exponentialRampToValueAtTime(380, now + 0.095);
    band.Q.setValueAtTime(1.35, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, now);
    nGain.gain.linearRampToValueAtTime(0.16, now + 0.014);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.115);

    src.connect(band);
    band.connect(nGain);
    nGain.connect(ctx.destination);

    src.start(now, Math.random() * 0.15, 0.13);

    // 2. Soft low board thump as the record sleeve leans forward/back
    const thump = ctx.createOscillator();
    const tGain = ctx.createGain();
    thump.type = 'triangle';
    thump.frequency.setValueAtTime(155, now + 0.01);
    thump.frequency.exponentialRampToValueAtTime(68, now + 0.09);

    tGain.gain.setValueAtTime(0.0001, now + 0.01);
    tGain.gain.linearRampToValueAtTime(0.055, now + 0.02);
    tGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);

    thump.connect(tGain);
    tGain.connect(ctx.destination);

    thump.start(now + 0.01);
    thump.stop(now + 0.1);
  }

  /** Soft friction slide when pulling a vinyl sleeve out or putting it back */
  public playSleeveSlide(pullingOut: boolean) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.setValueAtTime(pullingOut ? 720 : 1280, now);
    band.frequency.exponentialRampToValueAtTime(pullingOut ? 1480 : 540, now + 0.16);
    band.Q.setValueAtTime(1.8, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    src.connect(band);
    band.connect(gain);
    gain.connect(ctx.destination);

    src.start(now, Math.random() * 0.1, 0.2);
  }
}

export const soundEngine = new PortfolioSoundEngine();
