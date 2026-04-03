const PATTERNS = [
  { value: 'worship',  label: 'Worship' },
  { value: 'groove',   label: 'Groove' },
  { value: 'halftime', label: 'Half-time' },
];

export default function DrumSection({
  drumsOn, bpm, pattern, volume,
  onToggle, onBpmChange, onPatternChange, onVolumeChange,
}) {
  return (
    <section className="card">
      <div className="drum-header">
        <h2 className="card-title">🥁 Drums</h2>
        <button
          className={`btn-toggle ${drumsOn ? 'btn-toggle--on' : ''}`}
          onClick={onToggle}
        >
          {drumsOn ? 'ON' : 'OFF'}
        </button>
      </div>

      <div className="drum-controls">
        {/* BPM */}
        <div className="drum-row">
          <label className="drum-label">BPM</label>
          <input
            type="range" min="40" max="160" step="1"
            value={bpm}
            onChange={e => onBpmChange(parseInt(e.target.value))}
            className="layer-slider"
            style={{ '--accent': '#f7c14f' }}
          />
          <span className="layer-pct">{bpm}</span>
        </div>

        {/* Volumen */}
        <div className="drum-row">
          <label className="drum-label">Volumen</label>
          <input
            type="range" min="0" max="1" step="0.01"
            value={volume}
            onChange={e => onVolumeChange(parseFloat(e.target.value))}
            className="layer-slider"
            style={{ '--accent': '#f7c14f' }}
          />
          <span className="layer-pct">{Math.round(volume * 100)}%</span>
        </div>

        {/* Patrón */}
        <div className="drum-row">
          <label className="drum-label">Patrón</label>
          <div className="pattern-btns">
            {PATTERNS.map(p => (
              <button
                key={p.value}
                className={`pattern-btn ${pattern === p.value ? 'pattern-btn--active' : ''}`}
                onClick={() => onPatternChange(p.value)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
