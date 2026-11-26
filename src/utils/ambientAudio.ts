/**
 * Generative Web Audio API Ambient Soundscape — "Tropical Rain & Kampung Dusk"
 *
 * Pure synthesis (zero external audio files):
 *  1. Warm stereo monsoon rain on a corrugated zinc roof (filtered pink/brown noise + slow breath LFO)
 *  2. Soft sporadic roof droplets
 *  3. Distant gentle evening cicada shimmer
 */

class KampungAmbientAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dropletTimer: number | null = null;
  private enabled = false;
  private volume = 0.32;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (this.ctx) return this.ctx;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.connect(ctx.destination);

    // --- 1. Stereo Pink/Brown Noise Buffer (6 seconds, seamless loop) ---
    const sampleRate = ctx.sampleRate;
    const bufferLength = sampleRate * 6;
    const rainBuffer = ctx.createBuffer(2, bufferLength, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const output = rainBuffer.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferLength; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
        b6 = white * 0.115926;
        // Soft cosine crossfade at buffer edges to avoid any seam click
        const edge = Math.min(i, bufferLength - 1 - i);
        const fade = edge < 2048 ? edge / 2048 : 1;
        output[i] = pink * fade;
      }
    }

    // Warm zinc roof body (low-mid filtered rain)
    const zincSource = ctx.createBufferSource();
    zincSource.buffer = rainBuffer;
    zincSource.loop = true;

    const zincFilter = ctx.createBiquadFilter();
    zincFilter.type = 'lowpass';
    zincFilter.frequency.setValueAtTime(680, ctx.currentTime);
    zincFilter.Q.setValueAtTime(0.7, ctx.currentTime);

    const zincGain = ctx.createGain();
    zincGain.gain.setValueAtTime(0.58, ctx.currentTime);

    zincSource.connect(zincFilter);
    zincFilter.connect(zincGain);
    zincGain.connect(masterGain);
    zincSource.start();

    // Gentle misty drizzle sheen (highpass + bandpass)
    const drizzleSource = ctx.createBufferSource();
    drizzleSource.buffer = rainBuffer;
    drizzleSource.loop = true;
    drizzleSource.playbackRate.setValueAtTime(1.03, ctx.currentTime);

    const drizzleBand = ctx.createBiquadFilter();
    drizzleBand.type = 'bandpass';
    drizzleBand.frequency.setValueAtTime(2400, ctx.currentTime);
    drizzleBand.Q.setValueAtTime(0.65, ctx.currentTime);

    const drizzleGain = ctx.createGain();
    drizzleGain.gain.setValueAtTime(0.16, ctx.currentTime);

    // Slow monsoon breeze swell LFO on the drizzle layer
    const breezeLfo = ctx.createOscillator();
    breezeLfo.type = 'sine';
    breezeLfo.frequency.setValueAtTime(0.085, ctx.currentTime);
    const breezeDepth = ctx.createGain();
    breezeDepth.gain.setValueAtTime(0.055, ctx.currentTime);
    breezeLfo.connect(breezeDepth);
    breezeDepth.connect(drizzleGain.gain);

    drizzleSource.connect(drizzleBand);
    drizzleBand.connect(drizzleGain);
    drizzleGain.connect(masterGain);
    drizzleSource.start();
    breezeLfo.start();

    // --- 2. Faint Distant Kampung Evening Cicada Shimmer ---
    const cicadaOsc1 = ctx.createOscillator();
    const cicadaOsc2 = ctx.createOscillator();
    cicadaOsc1.type = 'sine';
    cicadaOsc2.type = 'sine';
    cicadaOsc1.frequency.setValueAtTime(3850, ctx.currentTime);
    cicadaOsc2.frequency.setValueAtTime(3864, ctx.currentTime);

    const cicadaFilter = ctx.createBiquadFilter();
    cicadaFilter.type = 'bandpass';
    cicadaFilter.frequency.setValueAtTime(3855, ctx.currentTime);
    cicadaFilter.Q.setValueAtTime(6, ctx.currentTime);

    const cicadaGain = ctx.createGain();
    cicadaGain.gain.setValueAtTime(0.0042, ctx.currentTime);

    const cicadaPulse = ctx.createOscillator();
    cicadaPulse.type = 'sine';
    cicadaPulse.frequency.setValueAtTime(0.14, ctx.currentTime);
    const cicadaPulseGain = ctx.createGain();
    cicadaPulseGain.gain.setValueAtTime(0.0028, ctx.currentTime);
    cicadaPulse.connect(cicadaPulseGain);
    cicadaPulseGain.connect(cicadaGain.gain);

    cicadaOsc1.connect(cicadaFilter);
    cicadaOsc2.connect(cicadaFilter);
    cicadaFilter.connect(cicadaGain);
    cicadaGain.connect(masterGain);

    cicadaOsc1.start();
    cicadaOsc2.start();
    cicadaPulse.start();

    this.ctx = ctx;
    this.masterGain = masterGain;
    return ctx;
  }

  private scheduleDroplet(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    const baseFreq = 420 + Math.random() * 580;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.45, now + 0.045);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);

    const peak = 0.014 + Math.random() * 0.018;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.09);

    const nextDelay = 190 + Math.random() * 680;
    this.dropletTimer = window.setTimeout(() => this.scheduleDroplet(), nextDelay);
  }

  public async setEnabled(next: boolean): Promise<boolean> {
    if (next === this.enabled) return this.enabled;

    if (next) {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return false;
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(this.volume, now + 1.4);
      this.enabled = true;
      this.scheduleDroplet();
    } else {
      this.enabled = false;
      if (this.dropletTimer !== null) {
        window.clearTimeout(this.dropletTimer);
        this.dropletTimer = null;
      }
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
        this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.9);
      }
    }

    return this.enabled;
  }

  public async toggle(): Promise<boolean> {
    return this.setEnabled(!this.enabled);
  }

  public isEnabled(): boolean {
    return this.enabled;
  }
}

export const ambientAudio = new KampungAmbientAudio();
