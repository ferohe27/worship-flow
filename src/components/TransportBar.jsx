export default function TransportBar({ playing, currentKey, onPlayStop }) {
  return (
    <section className="transport">
      <div className="transport-key">
        <span className="transport-key-label">Tonalidad activa</span>
        <span className="transport-key-value">{currentKey}</span>
      </div>

      <button
        className={`btn-play ${playing ? 'btn-play--stop' : ''}`}
        onClick={onPlayStop}
      >
        {playing ? '⏹ Detener' : '▶ Tocar'}
      </button>

      <div className="transport-status">
        <span className={`pulse ${playing ? 'pulse--active' : ''}`} />
        <span className="transport-status-text">
          {playing ? 'Reproduciendo' : 'En espera'}
        </span>
      </div>
    </section>
  );
}
