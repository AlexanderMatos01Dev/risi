// Live Web Audio Synthesizer for high-fidelity romantic ambient sounds
// Fully responsive, lazy initialized, with AnalyserNode for precise real-time visuals!

export class RomanticAudioSynth {
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private currentSource: any = null;
  private isCurrentlyPlaying: boolean = false;
  private activeCardId: string | null = null;
  private loopInterval: any = null;
  private currentType: 'piano' | 'chimes' | 'heartbeat' | 'melody' = 'piano';

  constructor() {}

  // Lazily construct context
  private init() {
    if (!this.ctx) {
      // @ts-ignore
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;
      this.analyser.connect(this.ctx.destination);
    }
    // Resume to handle browser gestures
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  public isPlaying(cardId?: string): boolean {
    if (cardId) {
      return this.isCurrentlyPlaying && this.activeCardId === cardId;
    }
    return this.isCurrentlyPlaying;
  }

  public play(type: 'piano' | 'chimes' | 'heartbeat' | 'melody', cardId: string) {
    this.stop();
    this.init();
    this.currentType = type;
    this.activeCardId = cardId;
    this.isCurrentlyPlaying = true;

    if (!this.ctx || !this.analyser) return;

    if (type === 'piano') {
      this.playPianoLoop();
    } else if (type === 'chimes') {
      this.playChimesLoop();
    } else if (type === 'heartbeat') {
      this.playHeartbeatLoop();
    } else {
      this.playMelodyLoop();
    }
  }

  public stop() {
    this.isCurrentlyPlaying = false;
    this.activeCardId = null;

    if (this.loopInterval) {
      clearInterval(this.loopInterval);
      this.loopInterval = null;
    }

    // Attempt to stop source if playing
    if (this.currentSource) {
      try {
        this.currentSource.forEach((n: any) => {
          if (n && n.stop) n.stop();
        });
      } catch (e) {}
      this.currentSource = null;
    }
  }

  // --- Sound 1: Soft Music Box/Piano ---
  // Plays a beautiful gentle lullaby progression
  private playPianoLoop() {
    const chords = [
      [261.63, 329.63, 392.00, 493.88], // Cmaj7 (C4, E4, G4, B4)
      [293.66, 349.23, 440.00, 587.33], // Dm7 (D4, F4, A4, D5)
      [220.00, 329.63, 392.00, 440.00], // Am7 (A3, E4, G4, A4)
      [196.00, 246.94, 293.66, 392.00], // G6 (G3, B3, D4, G4)
    ];
    let chordIndex = 0;
    let noteStep = 0;

    const playNote = () => {
      if (!this.ctx || !this.analyser || !this.isCurrentlyPlaying) return;

      const chord = chords[chordIndex];
      // Arpeggiate
      const freq = chord[noteStep % chord.length];

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const biquad = this.ctx.createBiquadFilter();

      // Soft triangle for a warm piano/EP voice
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      // Low pass to smooth it out further
      biquad.type = 'lowpass';
      biquad.frequency.setValueAtTime(900, this.ctx.currentTime);

      // Soft envelope (music box pluck)
      gain.gain.setValueAtTime(0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.2, this.ctx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 2.5);

      osc.connect(biquad);
      biquad.connect(gain);
      gain.connect(this.analyser);

      osc.start();
      osc.stop(this.ctx.currentTime + 2.8);

      // Save references to cleanup if stopped
      if (!this.currentSource) this.currentSource = [];
      this.currentSource.push(osc);
      // Clean up dead nodes from array occasionally
      if (this.currentSource.length > 20) {
        this.currentSource = this.currentSource.slice(-15);
      }

      noteStep++;
      if (noteStep % 4 === 0) {
        chordIndex = (chordIndex + 1) % chords.length;
      }
    };

    // Play initial note
    playNote();
    // Schedule a note every 450ms for a flowing music box
    this.loopInterval = setInterval(playNote, 450);
  }

  // --- Sound 2: Hanging Windchimes ---
  // High pitched sparkly sounds like glass dings in the evening air
  private playChimesLoop() {
    const chimesFreqs = [523.25, 587.33, 659.25, 783.99, 880.00, 987.77, 1046.50]; // C pentatonic high scale

    const playChime = () => {
      if (!this.ctx || !this.analyser || !this.isCurrentlyPlaying) return;

      // Select random pitch
      const freq = chimesFreqs[Math.floor(Math.random() * chimesFreqs.length)];

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const biquad = this.ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      // Bandpass for high crystalline tint
      biquad.type = 'bandpass';
      biquad.frequency.setValueAtTime(freq, this.ctx.currentTime);
      biquad.Q.setValueAtTime(10, this.ctx.currentTime);

      gain.gain.setValueAtTime(0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, this.ctx.currentTime + 0.01);
      // Extra long release for chime resonance
      gain.gain.exponentialRampToValueAtTime(0.00001, this.ctx.currentTime + 3.5);

      osc.connect(biquad);
      biquad.connect(gain);
      gain.connect(this.analyser);

      osc.start();
      osc.stop(this.ctx.currentTime + 3.6);

      if (!this.currentSource) this.currentSource = [];
      this.currentSource.push(osc);
      if (this.currentSource.length > 20) {
        this.currentSource = this.currentSource.slice(-15);
      }
    };

    playChime();
    // Windchimes sound random but peaceful, pluck every 800-1500ms
    const scheduleNextChime = () => {
      if (!this.isCurrentlyPlaying) return;
      playChime();
      const rDelay = 800 + Math.random() * 1200;
      this.loopInterval = setTimeout(scheduleNextChime, rDelay);
    };
    this.loopInterval = setTimeout(scheduleNextChime, 1100);
  }

  // --- Sound 3: Heartbeat Thud ---
  // A dual low-pitched filtered beat representing life, space, and comfort
  private playHeartbeatLoop() {
    const playDuplet = () => {
      if (!this.ctx || !this.analyser || !this.isCurrentlyPlaying) return;

      // "Lub-dub" heartbeat
      const beat = (delay: number, duration: number, gainValue: number) => {
        if (!this.ctx || !this.analyser) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = 'sine';
        // Low warm frequency
        osc.frequency.setValueAtTime(55, this.ctx.currentTime + delay);
        // Frequency sweep downwards to sound like physical impact
        osc.frequency.exponentialRampToValueAtTime(35, this.ctx.currentTime + delay + duration);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(80, this.ctx.currentTime + delay);

        gain.gain.setValueAtTime(0, this.ctx.currentTime + delay);
        gain.gain.linearRampToValueAtTime(gainValue, this.ctx.currentTime + delay + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + delay + duration);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.analyser);

        osc.start(this.ctx.currentTime + delay);
        osc.stop(this.ctx.currentTime + delay + duration + 0.1);

        if (!this.currentSource) this.currentSource = [];
        this.currentSource.push(osc);
      };

      // Beat 1: Lub
      beat(0, 0.25, 0.45);
      // Beat 2: Dub (slightly softer, 150ms later)
      beat(0.18, 0.32, 0.35);
    };

    playDuplet();
    // Repeat at relaxed 68 BPM (approx every 880ms)
    this.loopInterval = setInterval(playDuplet, 920);
  }

  // --- Sound 4: Twilight Melodic Arpeggio ---
  // A sweet ambient cascade of sounds that rises like waves
  private playMelodyLoop() {
    const notes = [293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99]; // D4, E4, G4, A4, C5, D5, E5, G5
    let index = 0;
    let dir = 1;

    const playNote = () => {
      if (!this.ctx || !this.analyser || !this.isCurrentlyPlaying) return;

      const freq = notes[index];
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const verbFilter = this.ctx.createBiquadFilter();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      verbFilter.type = 'lowpass';
      verbFilter.frequency.setValueAtTime(1200, this.ctx.currentTime);

      gain.gain.setValueAtTime(0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.12, this.ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 1.8);

      osc.connect(verbFilter);
      verbFilter.connect(gain);
      gain.connect(this.analyser);

      osc.start();
      osc.stop(this.ctx.currentTime + 2.0);

      if (!this.currentSource) this.currentSource = [];
      this.currentSource.push(osc);
      if (this.currentSource.length > 20) {
        this.currentSource = this.currentSource.slice(-15);
      }

      // Step up/down for beautiful organic flow
      index += dir;
      if (index >= notes.length - 1 || index <= 0) {
        dir *= -1; // Reverse cascade direction
      }
    };

    playNote();
    this.loopInterval = setInterval(playNote, 320);
  }
}

// Global active instance
export const audioSynth = new RomanticAudioSynth();
