/**
 * Procedural Web Audio soundtrack tailored for $PAUL — CH. 51 Broadcast.
 * Warm retro-futuristic cosmic groove (~104 BPM, A Dorian):
 *   - Subby analog bass bounce
 *   - Warm muted synth pad chords
 *   - Playful alien broadcast lead plucks with subtle echo
 *   - Soft crisp kick + closed hi-hat groove
 * Zero external audio files, zero broken URLs, smooth gain ramps.
 */

const BPM = 104;
const STEP_MS = (60 / BPM / 4) * 1000; // 16th-note grid

const MIDI_TO_HZ = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

// 32-step (2-bar) bass pattern in A minor / Dorian (fun, confident alien bounce)
const BASS_PATTERN: Array<number | null> = [
  45, null, null, 45, null, 45, 48, null,
  43, null, null, 43, null, 45, 40, null,
  41, null, null, 41, null, 41, 45, null,
  40, null, 43, null, 45, null, 47, null,
];

// Playful retro-alien broadcast melody motif (sparse so it never gets annoying)
const LEAD_PATTERN: Array<number | null> = [
  null, null, 72, null, 76, null, null, 74,
  null, 72, null, null, 69, null, null, null,
  null, null, 71, null, 74, null, 79, null,
  null, 76, null, 74, null, 72, null, null,
];

// Warm cosmic pad chords triggered every 16 steps (bar 1: Am7, bar 2: Fmaj7 / G6 feel)
const PAD_CHORDS: number[][] = [
  [57, 60, 64, 67], // Am7
  [53, 57, 60, 64], // Fmaj7
];

export class PaulAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delaySend: GainNode | null = null;
  private timer: number | null = null;
  private step = 0;
  private playing = false;

  public isPlaying(): boolean {
    return this.playing;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;

      this.ctx = new AudioCtx();

      // Master bus with gentle compression & safe volume ceiling
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.ratio.value = 3.5;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;

      // Subtle spacey broadcast delay for lead plucks
      const delay = this.ctx.createDelay(0.6);
      delay.delayTime.value = (60 / BPM) * 0.75; // dotted-eighth feel
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.28;
      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 1800;

      this.delaySend = this.ctx.createGain();
      this.delaySend.gain.value = 0.26;

      this.delaySend.connect(delay);
      delay.connect(delayFilter);
      delayFilter.connect(feedback);
      feedback.connect(delay);
      delayFilter.connect(this.masterGain);

      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private playTuneLockChirp() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(1040, now + 0.08);
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(0.11, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  private playKick(time: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(132, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.14);

    gain.gain.setValueAtTime(0.32, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.22);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.24);
  }

  private playHat(time: number, accented: boolean) {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.04);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 6800;

    const gain = this.ctx.createGain();
    const peak = accented ? 0.065 : 0.03;
    gain.gain.setValueAtTime(peak, time);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + (accented ? 0.055 : 0.03));

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(time);
  }

  private playBass(time: number, midi: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(MIDI_TO_HZ(midi), time);

    filter.type = 'lowpass';
    filter.Q.value = 3.2;
    filter.frequency.setValueAtTime(520, time);
    filter.frequency.exponentialRampToValueAtTime(175, time + 0.18);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.19, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.24);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.26);
  }

  private playLead(time: number, midi: number) {
    if (!this.ctx || !this.masterGain || !this.delaySend) return;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    const freq = MIDI_TO_HZ(midi);
    // Subtle retro alien glide up into the note
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq * 0.96, time);
    osc.frequency.exponentialRampToValueAtTime(freq, time + 0.038);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 1.003, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, time);
    filter.frequency.exponentialRampToValueAtTime(950, time + 0.28);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.09, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + 0.34);

    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    gain.connect(this.delaySend);

    osc.start(time);
    osc2.start(time);
    osc.stop(time + 0.36);
    osc2.stop(time + 0.36);
  }

  private playPad(time: number, notes: number[]) {
    if (!this.ctx || !this.masterGain) return;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(640, time);
    filter.frequency.linearRampToValueAtTime(960, time + 1.0);
    filter.frequency.linearRampToValueAtTime(580, time + 2.2);

    const padGain = this.ctx.createGain();
    padGain.gain.setValueAtTime(0.0008, time);
    padGain.gain.linearRampToValueAtTime(0.042, time + 0.45);
    padGain.gain.linearRampToValueAtTime(0.032, time + 1.7);
    padGain.gain.exponentialRampToValueAtTime(0.0008, time + 2.35);

    filter.connect(padGain);
    padGain.connect(this.masterGain);

    for (const midi of notes) {
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(MIDI_TO_HZ(midi), time);
      osc.connect(filter);
      osc.start(time);
      osc.stop(time + 2.4);
    }
  }

  private tick() {
    if (!this.ctx || !this.playing) return;
    const now = this.ctx.currentTime + 0.03;
    const s = this.step % 32;

    // Soft four-on-the-floor kick with a playful syncopation
    if (s % 4 === 0 || s === 14) {
      this.playKick(now);
    }

    // Light shuffling hi-hats
    if (s % 2 === 0) {
      this.playHat(now, s % 4 === 2);
    }

    // Analog bass line
    const bassNote = BASS_PATTERN[s];
    if (bassNote !== null) {
      this.playBass(now, bassNote);
    }

    // Cosmic alien broadcast melody
    const leadNote = LEAD_PATTERN[s];
    if (leadNote !== null) {
      this.playLead(now, leadNote);
    }

    // Warm synth pad bed at bar boundaries
    if (s === 0) {
      this.playPad(now, PAD_CHORDS[0]);
    } else if (s === 16) {
      this.playPad(now, PAD_CHORDS[1]);
    }

    this.step = (this.step + 1) % 32;
  }

  public async start(): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    if (this.playing) return;
    this.playing = true;
    this.step = 0;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.42, now + 0.28);

    this.playTuneLockChirp();
    this.tick();
    this.timer = window.setInterval(() => this.tick(), STEP_MS);
  }

  public stop(): void {
    if (!this.playing) return;
    this.playing = false;

    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.22);
    }
  }

  public async toggle(): Promise<boolean> {
    if (this.playing) {
      this.stop();
      return false;
    }
    await this.start();
    return true;
  }

  public dispose(): void {
    this.stop();
    if (this.ctx) {
      this.ctx.close().catch(() => {
        // ignore close error
      });
      this.ctx = null;
    }
  }
}
