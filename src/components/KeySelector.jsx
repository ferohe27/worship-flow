const KEYS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const KEY_LABELS = {
  'C': 'C', 'C#': 'C♯/D♭', 'D': 'D', 'D#': 'D♯/E♭',
  'E': 'E', 'F': 'F', 'F#': 'F♯/G♭', 'G': 'G',
  'G#': 'G♯/A♭', 'A': 'A', 'A#': 'A♯/B♭', 'B': 'B',
};

export default function KeySelector({ currentKey, onChange }) {
  return (
    <section className="card">
      <h2 className="card-title">🎵 Tonalidad</h2>
      <div className="key-grid">
        {KEYS.map(key => (
          <button
            key={key}
            className={`key-btn ${currentKey === key ? 'key-btn--active' : ''} ${key.includes('#') ? 'key-btn--sharp' : ''}`}
            onClick={() => onChange(key)}
          >
            {KEY_LABELS[key]}
          </button>
        ))}
      </div>
    </section>
  );
}
