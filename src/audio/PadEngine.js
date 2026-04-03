import * as Tone from 'tone';

const KEY_NOTES = {
  C:   ['C2','E2','G2','C3','E3','G3','C4'],
  'C#':['C#2','F2','G#2','C#3','F3','G#3','C#4'],
  D:   ['D2','F#2','A2','D3','F#3','A3','D4'],
  'D#':['D#2','G2','A#2','D#3','G3','A#3','D#4'],
  E:   ['E2','G#2','B2','E3','G#3','B3','E4'],
  F:   ['F2','A2','C3','F3','A3','C4','F4'],
  'F#':['F#2','A#2','C#3','F#3','A#3','C#4','F#4'],
  G:   ['G2','B2','D3','G3','B3','D4','G4'],
  'G#':['G#2','C3','D#3','G#3','C4','D#4','G#4'],
  A:   ['A2','C#3','E3','A3','C#4','E4','A4'],
  'A#':['A#2','D3','F3','A#3','D4','F4','A#4'],
  B:   ['B2','D#3','F#3','B3','D#4','F#4','B4'],
};

class PadEngine {
  constructor() {
    this.currentKey  = 'C';
    this.isPlaying   = false;
    this._initialized = false;
    this.layers = {};
  }

  async init() {
    if (this._initialized) return;

    // Desbloquear AudioContext (obligatorio tras gesto del usuario)
    await Tone.start();

    // Cadena de efectos compartida — JCReverb es síncrono (no OfflineContext)
    const reverb  = new Tone.JCReverb(0.55).toDestination();
    const delay   = new Tone.FeedbackDelay('8n', 0.18).connect(reverb);
    const chorus  = new Tone.Chorus(3, 2, 0.5).connect(reverb).start();

    // ── Strings ────────────────────────────────────────────────────
    const strings = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'sawtooth' },
      envelope:   { attack: 2.5, decay: 0.5, sustain: 1, release: 4 },
      volume: -12,
    }).connect(chorus);

    // ── Synth Pad ──────────────────────────────────────────────────
    const synth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'triangle' },
      envelope:   { attack: 3, decay: 0.5, sustain: 1, release: 5 },
      volume: -14,
    }).connect(chorus);

    // ── Choir (sine suave) ─────────────────────────────────────────
    const choir = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'sine' },
      envelope:   { attack: 4, decay: 0.3, sustain: 0.9, release: 6 },
      volume: -20,
    }).connect(reverb);

    // ── High Shimmer ───────────────────────────────────────────────
    const shimmer = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'sine' },
      envelope:   { attack: 2, decay: 1, sustain: 0.4, release: 5 },
      volume: -24,
    }).connect(delay);

    // ── Bass Pad ───────────────────────────────────────────────────
    const bass = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'sine' },
      envelope:   { attack: 3, decay: 0.5, sustain: 1, release: 6 },
      volume: -8,
    }).toDestination();

    this.layers = { strings, synth, choir, shimmer, bass };
    this._initialized = true;
    console.log('PadEngine inicializado ✅');
  }

  _chord(key)   { return KEY_NOTES[key] || KEY_NOTES['C']; }
  _shimmer(key) {
    return KEY_NOTES[key].map(n =>
      Tone.Frequency(Tone.Frequency(n).toMidi() + 12, 'midi').toNote()
    );
  }
  _bass(key) { return [KEY_NOTES[key][0], KEY_NOTES[key][2]]; }

  play(key = this.currentKey) {
    if (!this._initialized) return;
    this.stop();
    this.currentKey = key;
    this.isPlaying  = true;
    const now = Tone.now();
    const { strings, synth, choir, shimmer, bass } = this.layers;
    strings.triggerAttack(this._chord(key),   now);
    synth  .triggerAttack(this._chord(key),   now);
    choir  .triggerAttack(this._chord(key),   now + 1);
    shimmer.triggerAttack(this._shimmer(key), now + 2);
    bass   .triggerAttack(this._bass(key),    now);
  }

  stop() {
    if (!this._initialized) return;
    Object.values(this.layers).forEach(s => s.releaseAll());
    this.isPlaying = false;
  }

  changeKey(newKey) {
    if (this.isPlaying) this.play(newKey);
    else this.currentKey = newKey;
  }

  setLayerVolume(layer, value) {
    if (!this.layers[layer]) return;
    // value: 0-1 → dB
    const db = value === 0 ? -Infinity : 20 * Math.log10(value);
    this.layers[layer].set({ volume: db });
  }

  async loadLocalFile(layer, file) {
    const url    = URL.createObjectURL(file);
    const player = new Tone.Player(url).toDestination();
    player.loop  = true;
    await player.load(url);
    if (this.layers[layer]) {
      this.layers[layer].releaseAll?.();
      this.layers[layer]._customPlayer = player;
    }
    return player;
  }
}

export const padEngine = new PadEngine();
export { KEY_NOTES };
