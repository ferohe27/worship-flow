import * as Tone from 'tone';

class DrumEngine {
  constructor() {
    this.bpm = 75;
    this.isPlaying = false;
    this._initialized = false;
    this.pattern = 'worship'; // worship | groove | half-time
    this.volume = 0.6;
  }

  async init() {
    if (this._initialized) return;
    await Tone.start();

    // Kick
    this.kick = new Tone.MembraneSynth({
      pitchDecay: 0.08, octaves: 6,
      envelope: { attack: 0.001, decay: 0.4, sustain: 0, release: 0.2 },
      volume: -4,
    }).toDestination();

    // Snare (ruido + tono)
    this.snare = new Tone.NoiseSynth({
      noise: { type: 'white' },
      envelope: { attack: 0.001, decay: 0.18, sustain: 0, release: 0.1 },
      volume: -10,
    }).toDestination();

    // Hi-hat cerrado
    this.hihat = new Tone.MetalSynth({
      frequency: 400, envelope: { attack: 0.001, decay: 0.1, release: 0.01 },
      harmonicity: 5.1, modulationIndex: 32, resonance: 4000, octaves: 1.5,
      volume: -18,
    }).toDestination();

    // Hi-hat abierto
    this.openHat = new Tone.MetalSynth({
      frequency: 400, envelope: { attack: 0.001, decay: 0.4, release: 0.1 },
      harmonicity: 5.1, modulationIndex: 32, resonance: 4000, octaves: 1.5,
      volume: -20,
    }).toDestination();

    this._buildSequencer();
    this._initialized = true;
  }

  _buildSequencer() {
    if (this._loop) { this._loop.dispose(); }

    Tone.getTransport().bpm.value = this.bpm;

    // Patrones: 16 pasos (1 = golpe, 0 = silencio)
    const patterns = {
      worship: {
        kick:  [1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0],
        snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
        hihat: [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
        ohat:  [0,0,0,0, 0,0,1,0, 0,0,0,0, 0,0,1,0],
      },
      groove: {
        kick:  [1,0,0,1, 0,0,1,0, 1,0,0,0, 0,1,0,0],
        snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,1,0],
        hihat: [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
        ohat:  [0,0,0,0, 0,0,1,0, 0,0,0,0, 0,0,0,1],
      },
      halftime: {
        kick:  [1,0,0,0, 0,0,0,0, 0,0,1,0, 0,0,0,0],
        snare: [0,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0],
        hihat: [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
        ohat:  [0,0,0,0, 0,0,0,1, 0,0,0,0, 0,0,0,1],
      },
    };

    const pat = patterns[this.pattern] || patterns.worship;
    let step = 0;

    this._loop = new Tone.Sequence((time) => {
      if (pat.kick[step])  this.kick.triggerAttackRelease('C1', '8n', time);
      if (pat.snare[step]) this.snare.triggerAttackRelease('8n', time);
      if (pat.hihat[step]) this.hihat.triggerAttackRelease('16n', time);
      if (pat.ohat[step])  this.openHat.triggerAttackRelease('8n', time);
      step = (step + 1) % 16;
    }, [...Array(16).keys()], '16n');
  }

  start() {
    if (!this._initialized) return;
    this._loop.start(0);
    Tone.getTransport().start();
    this.isPlaying = true;
  }

  stop() {
    if (!this._initialized) return;
    this._loop.stop();
    Tone.getTransport().stop();
    this.isPlaying = false;
  }

  setBpm(bpm) {
    this.bpm = bpm;
    Tone.getTransport().bpm.value = bpm;
  }

  setPattern(pattern) {
    const wasPlaying = this.isPlaying;
    if (wasPlaying) this.stop();
    this.pattern = pattern;
    this._buildSequencer();
    if (wasPlaying) this.start();
  }

  setVolume(value) {
    // value 0-1
    const db = value === 0 ? -Infinity : Tone.gainToDb(value);
    [this.kick, this.snare, this.hihat, this.openHat].forEach(s => s.set({ volume: db - 10 }));
    this.volume = value;
  }
}

export const drumEngine = new DrumEngine();
