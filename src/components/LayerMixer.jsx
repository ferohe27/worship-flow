import { useRef } from 'react';

const LAYER_META = [
  { key: 'strings', label: 'Strings',      icon: '🎻', color: '#7c6af7' },
  { key: 'synth',   label: 'Synth Pad',    icon: '🌊', color: '#4fc4f7' },
  { key: 'choir',   label: 'Choir',        icon: '🎵', color: '#f7c14f' },
  { key: 'shimmer', label: 'High Shimmer', icon: '✨', color: '#f74fac' },
  { key: 'bass',    label: 'Bass Pad',     icon: '🔊', color: '#4ff78e' },
];

export default function LayerMixer({ layers, onChange, onFileLoad }) {
  const fileRefs = useRef({});

  const handleFile = (layerKey, e) => {
    const file = e.target.files[0];
    if (file) onFileLoad(layerKey, file);
  };

  return (
    <section className="card">
      <h2 className="card-title">🎛️ Mezcla de Capas</h2>
      <div className="layer-list">
        {LAYER_META.map(({ key, label, icon, color }) => (
          <div className="layer-row" key={key}>
            <span className="layer-icon">{icon}</span>
            <span className="layer-label">{label}</span>
            <input
              type="range"
              min="0" max="1" step="0.01"
              value={layers[key]}
              onChange={e => onChange(key, parseFloat(e.target.value))}
              className="layer-slider"
              style={{ '--accent': color }}
            />
            <span className="layer-pct">{Math.round(layers[key] * 100)}%</span>
            <button
              className="layer-load-btn"
              title="Cargar audio propio"
              onClick={() => fileRefs.current[key]?.click()}
            >
              📂
            </button>
            <input
              type="file"
              accept="audio/*"
              style={{ display: 'none' }}
              ref={el => fileRefs.current[key] = el}
              onChange={e => handleFile(key, e)}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
