class EngineSoundService {
  private audioCtx: AudioContext | null = null;
  private isMuted: boolean = false;
  private isRunning: boolean = false;

  // Sound nodes
  private osc1: OscillatorNode | null = null;
  private osc2: OscillatorNode | null = null;
  private subOsc: OscillatorNode | null = null;
  private noiseNode: AudioBufferSourceNode | null = null;
  private gainMaster: GainNode | null = null;
  private gainExhaust: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;

  private currentRpm: number = 0;
  private targetRpm: number = 0;

  private initAudio() {
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }

    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.gainMaster && this.audioCtx) {
      this.gainMaster.gain.setValueAtTime(muted ? 0 : 0.25, this.audioCtx.currentTime);
    }
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public startEngine() {
    this.initAudio();
    if (!this.audioCtx) return;

    if (this.isRunning) return;
    this.isRunning = true;

    try {
      const ctx = this.audioCtx;
      const now = ctx.currentTime;

      // Master gain
      this.gainMaster = ctx.createGain();
      this.gainMaster.gain.setValueAtTime(this.isMuted ? 0 : 0.01, now);
      this.gainMaster.gain.exponentialRampToValueAtTime(this.isMuted ? 0 : 0.22, now + 0.3);
      this.gainMaster.connect(ctx.destination);

      // Low pass filter to simulate engine cylinder dampening
      this.filter = ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.setValueAtTime(450, now);
      this.filter.Q.setValueAtTime(3.0, now);
      this.filter.connect(this.gainMaster);

      // Oscillator 1: Fundamental engine pulse (sawtooth for rich harmonic exhaust rumble)
      this.osc1 = ctx.createOscillator();
      this.osc1.type = 'sawtooth';
      this.osc1.frequency.setValueAtTime(30, now); // ~750 RPM idle
      this.osc1.connect(this.filter);
      this.osc1.start(now);

      // Oscillator 2: Secondary cylinder harmonic (triangle)
      this.osc2 = ctx.createOscillator();
      this.osc2.type = 'triangle';
      this.osc2.frequency.setValueAtTime(60, now);
      this.osc2.connect(this.filter);
      this.osc2.start(now);

      // Sub-bass rumble (sine)
      this.subOsc = ctx.createOscillator();
      this.subOsc.type = 'sine';
      this.subOsc.frequency.setValueAtTime(25, now);
      this.subOsc.connect(this.gainMaster);
      this.subOsc.start(now);

      this.playCrankSound();
    } catch (e) {
      console.warn('Could not start Web Audio engine synth:', e);
    }
  }

  public stopEngine() {
    if (!this.audioCtx || !this.isRunning) return;
    this.isRunning = false;

    try {
      const now = this.audioCtx.currentTime;
      if (this.gainMaster) {
        this.gainMaster.gain.linearRampToValueAtTime(0.001, now + 0.4);
      }

      setTimeout(() => {
        try {
          this.osc1?.stop();
          this.osc2?.stop();
          this.subOsc?.stop();
          this.osc1?.disconnect();
          this.osc2?.disconnect();
          this.subOsc?.disconnect();
          this.osc1 = null;
          this.osc2 = null;
          this.subOsc = null;
        } catch (e) {}
      }, 450);
    } catch (e) {}
  }

  public updateRpmAndLoad(rpm: number, throttlePercent: number) {
    if (!this.audioCtx || !this.isRunning || !this.osc1 || !this.osc2 || !this.filter) return;

    this.currentRpm = rpm;
    const now = this.audioCtx.currentTime;

    // Convert RPM (e.g. 750 - 6500) to fundamental audio frequency (Hz)
    // In a 4-cylinder 4-stroke engine, ignition frequency = (RPM / 60) * 2
    const baseFreq = Math.max(22, (rpm / 60) * 1.6);
    const harmonicFreq = baseFreq * 2.0;

    // Smooth exponential ramp to prevent audio clicks
    this.osc1.frequency.setTargetAtTime(baseFreq, now, 0.08);
    this.osc2.frequency.setTargetAtTime(harmonicFreq, now, 0.08);
    if (this.subOsc) {
      this.subOsc.frequency.setTargetAtTime(Math.max(20, baseFreq * 0.75), now, 0.08);
    }

    // Filter opens up as throttle increases (intake manifold roar)
    const filterFreq = 300 + (rpm / 6500) * 1200 + (throttlePercent / 100) * 800;
    this.filter.frequency.setTargetAtTime(Math.min(2600, filterFreq), now, 0.08);
  }

  public playCrankSound() {
    this.initAudio();
    if (!this.audioCtx || this.isMuted) return;

    try {
      const ctx = this.audioCtx;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(80, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.25);

      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.35);
    } catch (e) {}
  }

  public playGearShiftSound() {
    this.initAudio();
    if (!this.audioCtx || this.isMuted) return;

    try {
      const ctx = this.audioCtx;
      const now = ctx.currentTime;

      // Mechanical gear selector "clunk"
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(120, now);
      osc.frequency.exponentialRampToValueAtTime(40, now + 0.1);

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.15);
    } catch (e) {}
  }

  public playChime() {
    this.initAudio();
    if (!this.audioCtx || this.isMuted) return;

    try {
      const ctx = this.audioCtx;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now); // A5
      osc.frequency.setValueAtTime(659.25, now + 0.15); // E5

      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.45);
    } catch (e) {}
  }
}

export const engineSound = new EngineSoundService();
