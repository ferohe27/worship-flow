import { useState, useCallback } from 'react';
import KeySelector from './components/KeySelector';
import LayerMixer from './components/LayerMixer';
import DrumSection from './components/DrumSection';
import TransportBar from './components/TransportBar';
import { padEngine } from './audio/PadEngine';
import { drumEngine } from './audio/DrumEngine';
import './App.css';

const INITIAL_LAYERS = {
  strings: 0.8,
  synth:   0.6,
  choir:   0.4,
  shimmer: 0.3,
  bass:    0.7,
};

export default function App() {
  const [started, setStarted]       = useState(false);
  const [playing, setPlaying]       = useState(false);
  const [currentKey, setCurrentKey] = useState('C');
  const [layers, setLayers]         = useState(INITIAL_LAYERS);
  const [drumsOn, setDrumsOn]       = useState(false);
  const [bpm, setBpm]               = useState(75);
  const [pattern, setPattern]       = useState('worship');
  const [drumVol, setDrumVol]       = useState(0.6);

  const handleStart = useCallback(async () => {
    try {
      await padEngine.init();
      await drumEngine.init();
      setStarted(true);
    } catch (err) {
      console.error('Error iniciando audio:', err);
      alert('Error de audio: ' + err.message + '\n\nAsegúrate de usar Chrome o Safari actualizado.');
    }
  }, []);

  const handlePlayStop = useCallback(() => {
    if (!playing) {
      padEngine.play(currentKey);
      setPlaying(true);
    } else {
      padEngine.stop();
      setPlaying(false);
    }
  }, [playing, currentKey]);

  const handleKeyChange = useCallback((key) => {
    setCurrentKey(key);
    padEngine.changeKey(key);
  }, []);

  const handleLayerChange = useCallback((layer, value) => {
    setLayers(prev => ({ ...prev, [layer]: value }));
    padEngine.setLayerVolume(layer, value);
  }, []);

  const handleDrumsToggle = useCallback(() => {
    if (!drumsOn) {
      drumEngine.start();
      setDrumsOn(true);
    } else {
      drumEngine.stop();
      setDrumsOn(false);
    }
  }, [drumsOn]);

  const handleBpmChange = useCallback((val) => {
    setBpm(val);
    drumEngine.setBpm(val);
  }, []);

  const handlePatternChange = useCallback((val) => {
    setPattern(val);
    drumEngine.setPattern(val);
  }, []);

  const handleDrumVol = useCallback((val) => {
    setDrumVol(val);
    drumEngine.setVolume(val);
  }, []);

  const handleFileLoad = useCallback(async (layer, file) => {
    await padEngine.loadLocalFile(layer, file);
  }, []);

  if (!started) {
    return (
      <div className="splash">
        <div className="splash-inner">
          <div className="logo">🎹</div>
          <h1>WorshipFlow</h1>
          <p>Pads en tiempo real para worship y eventos</p>
          <button className="btn-start" onClick={handleStart}>
            Iniciar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <span className="header-logo">🎹</span>
        <h1 className="header-title">WorshipFlow</h1>
        <span className={`status-dot ${playing ? 'active' : ''}`} />
      </header>

      <main className="app-main">
        <TransportBar
          playing={playing}
          currentKey={currentKey}
          onPlayStop={handlePlayStop}
        />

        <KeySelector
          currentKey={currentKey}
          onChange={handleKeyChange}
        />

        <LayerMixer
          layers={layers}
          onChange={handleLayerChange}
          onFileLoad={handleFileLoad}
        />

        <DrumSection
          drumsOn={drumsOn}
          bpm={bpm}
          pattern={pattern}
          volume={drumVol}
          onToggle={handleDrumsToggle}
          onBpmChange={handleBpmChange}
          onPatternChange={handlePatternChange}
          onVolumeChange={handleDrumVol}
        />
      </main>
    </div>
  );
}
