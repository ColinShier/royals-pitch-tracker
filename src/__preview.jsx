import { createRoot } from 'react-dom/client';
import './styles/global.css';
import StrikeZone from './components/StrikeZone';
import BaseDiamond from './components/BaseDiamond';
import ls from './pages/LiveScoring.module.css';

const PITCHES = [
  { pitch_location_x: -0.45, pitch_location_y: 0.72, pitch_type: 'FB' },
  { pitch_location_x: 0.30,  pitch_location_y: 0.28, pitch_type: 'SL' },
  { pitch_location_x: -0.10, pitch_location_y: 0.55, pitch_type: 'CH' },
];

function Panel({ theme }) {
  return (
    <div data-theme={theme} style={{ background: 'var(--bg-base)', color: 'var(--text-primary)',
      padding: 20, flex: 1, fontFamily: 'IBM Plex Sans, sans-serif' }}>
      <div style={{ fontWeight: 700, marginBottom: 12, textTransform: 'uppercase', fontSize: 12 }}>{theme}</div>
      <div style={{ maxWidth: 300 }}>
        <StrikeZone onLocationSet={() => {}} pitchType="FB" locationX={0.15} locationY={0.45}
          previousPitches={PITCHES} />
      </div>
      <div style={{ width: 170, marginTop: 16 }}><BaseDiamond runners="101" onToggle={() => {}} /></div>
      <div style={{ marginTop: 16, background: 'var(--bg-surface)', padding: 14, borderRadius: 6 }}>
        <div className={`${ls.lineupRow}`}><span className={ls.lineupOrder}>1</span><span className={ls.lineupName}>Alvarez</span><span className={ls.lineupSide}>L</span></div>
        <div className={`${ls.lineupRow} ${ls.lineupRowActive}`}><span className={ls.lineupOrder}>2</span><span className={ls.lineupName}>Baptiste</span><span className={ls.lineupSide}>R</span></div>
        <div className={`${ls.lineupRow}`}><span className={ls.lineupOrder}>3</span><span className={ls.lineupName}>Coughlin</span><span className={ls.lineupSide}>S</span></div>
      </div>
    </div>
  );
}

createRoot(document.getElementById('p')).render(
  <div style={{ display: 'flex', minHeight: '100vh' }}>
    <Panel theme="light" /><Panel theme="dark" />
  </div>
);
