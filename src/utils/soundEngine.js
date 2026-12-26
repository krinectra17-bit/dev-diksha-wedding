// Synthesized traditional Indian royal sound effects via Web Audio API
// Respects global mute state cleanly without external broken audio dependencies.

class RoyalSoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.lastScratchAt = 0;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
  }

  getContext() {
    if (this.muted || typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  // Soft traditional Rajasthani brass temple bell (ghanti) resonance
  playBellChime(volume = 0.22) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    master.gain.exponentialRampToValueAtTime(0.0008, now + 2.4);
    master.connect(ctx.destination);

    // Brass bell inharmonic partials
    const partials = [
      { freq: 880, gain: 0.45, decay: 2.3 },
      { freq: 1324, gain: 0.28, decay: 1.8 },
      { freq: 1765, gain: 0.18, decay: 1.3 },
      { freq: 2490, gain: 0.1, decay: 0.9 },
    ];

    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, now);
      g.gain.setValueAtTime(p.gain, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + p.decay);
      osc.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + p.decay + 0.05);
    });
  }

  // Gentle palace door opening resonance + warm golden harmonic swell
  playDoorOpen() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Warm low wooden/stone portal glide
    const oscLow = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gainLow = ctx.createGain();

    oscLow.type = 'triangle';
    oscLow.frequency.setValueAtTime(92, now);
    oscLow.frequency.exponentialRampToValueAtTime(64, now + 1.45);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(280, now);
    filter.frequency.linearRampToValueAtTime(140, now + 1.5);

    gainLow.gain.setValueAtTime(0.001, now);
    gainLow.gain.linearRampToValueAtTime(0.16, now + 0.2);
    gainLow.gain.exponentialRampToValueAtTime(0.001, now + 1.65);

    oscLow.connect(filter);
    filter.connect(gainLow);
    gainLow.connect(ctx.destination);
    oscLow.start(now);
    oscLow.stop(now + 1.7);

    // Subtle airy portal shimmer
    const bufferSize = Math.floor(ctx.sampleRate * 1.4);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.25;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    const bandFilter = ctx.createBiquadFilter();
    bandFilter.type = 'bandpass';
    bandFilter.frequency.setValueAtTime(420, now);
    bandFilter.frequency.exponentialRampToValueAtTime(960, now + 1.2);
    bandFilter.Q.value = 3.5;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.001, now);
    noiseGain.gain.linearRampToValueAtTime(0.07, now + 0.35);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 1.4);

    whiteNoise.connect(bandFilter);
    bandFilter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    whiteNoise.start(now);
    whiteNoise.stop(now + 1.4);

    // Followed swiftly by welcoming royal temple bell
    setTimeout(() => {
      this.playBellChime(0.2);
    }, 280);
  }

  // Delicate foil scratch texture (throttled for smooth real-time scratching)
  playScratchTick() {
    const ctx = this.getContext();
    if (!ctx) return;

    const nowMs = performance.now();
    if (nowMs - this.lastScratchAt < 65) return;
    this.lastScratchAt = nowMs;

    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.045);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2800 + Math.random() * 900;
    filter.Q.value = 1.8;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.05);
  }

  // Joyful Indian classical pentatonic arpeggio + chime on date reveal
  playCelebration() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Raag Yaman / Kalyan inspired auspicious ascending notes (Sa Ga Ma# Pa Ni Sa')
    const notes = [523.25, 659.25, 739.99, 783.99, 987.77, 1046.5];

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.095;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(freq * 2, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.14, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 1.15);

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.value = 0.25;

      osc.connect(gain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      overtone.start(start);
      osc.stop(start + 1.2);
      overtone.stop(start + 1.2);
    });

    setTimeout(() => {
      this.playBellChime(0.16);
    }, 550);
  }

  // Subtle delicate metallic tap for UI controls
  playTapChime() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1180, now);
    osc.frequency.exponentialRampToValueAtTime(860, now + 0.09);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  }
}

export const soundEngine = new RoyalSoundEngine();
