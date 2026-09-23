// src/features/simulate/SimulatePhase.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ShapeSortMission from './simulations/ShapeSortMission.jsx';
import AngleBuilderMission from './simulations/AngleBuilderMission.jsx';
import AnglePartnerMission from './simulations/AnglePartnerMission.jsx';
import Button from '../../components/Button.jsx';
import { simulationStationNarration } from '../../utils/narration.js';

// Three hands-on stations matching the reference sidebar layout
const STATIONS = [
  { id: 0, icon: '🌉', title: 'Bridge Mission', subtitle: 'Cable & Segment Span', Component: ShapeSortMission },
  { id: 1, icon: '🚀', title: 'Space Mission', subtitle: 'Laser Ray Launcher', Component: AngleBuilderMission },
  { id: 2, icon: '☀️', title: 'Solar Mission', subtitle: 'Roof Angle Grid', Component: AnglePartnerMission },
];

function StarRow({ score }) {
  const stars = score >= 3 ? 3 : score >= 2 ? 2 : score >= 1 ? 1 : 0;
  return (
    <div className="star-rating" style={{ fontSize: '1.1rem', margin: '4px 0' }}>
      {[0, 1, 2].map(i => <span key={i} className={i < stars ? 'star-filled' : 'star-empty'}>⭐</span>)}
    </div>
  );
}

export default function SimulatePhase({ onComplete, playNarration }) {
  const [activeStation, setActiveStation] = useState(0);
  const [stationScores, setStationScores] = useState({});
  const [completed, setCompleted] = useState(new Set());
  const [showDone, setShowDone] = useState(false);
  const narrationFiredRef = React.useRef(new Set());

  useEffect(() => {
    if (!narrationFiredRef.current.has(activeStation)) {
      narrationFiredRef.current.add(activeStation);
      const segs = simulationStationNarration(activeStation);
      if (segs.length) playNarration?.(segs);
    }
  }, [activeStation, playNarration]);

  const handleStationComplete = (score) => {
    const next = new Set(completed).add(activeStation);
    setStationScores(prev => ({ ...prev, [activeStation]: score }));
    setCompleted(next);
    if (next.size >= STATIONS.length) { setShowDone(true); return; }
    const nextStation = STATIONS.find(s => !next.has(s.id));
    if (nextStation) setActiveStation(nextStation.id);
  };

  // ── Completion screen ──
  if (showDone) {
    const totalScore = Object.values(stationScores).reduce((a, b) => a + b, 0);
    return (
      <div className="simulate-screen game-scale">
        <motion.div
          className="simulate-card glass-card sim-complete-card"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div style={{ fontSize: '2.6rem', marginBottom: 8, textAlign: 'center' }}>🏆</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', marginBottom: 4, textAlign: 'center' }}>
            Geometry Detectives — Shape Code Cracked!
          </h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: 16, textAlign: 'center', fontSize: '1rem' }}>Total: {totalScore} / 10</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18, width: '100%' }}>
            {STATIONS.map(s => (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-md)' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem' }}>{s.icon} {s.title}</span>
                <StarRow score={stationScores[s.id] ?? 0} />
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center' }}>
            <Button variant="primary" size="lg" onClick={onComplete}>Go to Practice Phase! → </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  const station = STATIONS[activeStation];
  const StationComponent = station.Component;

  return (
    <div className="sim-layout game-scale">
      {/* ── LEFT SIDEBAR — Station tabs ── */}
      <aside className="sim-sidebar">
        {STATIONS.map((s, idx) => (
          <button
            key={s.id}
            className={`sim-sidebar-tab ${activeStation === s.id ? 'active' : ''}`}
            onClick={() => setActiveStation(s.id)}
          >
            <span className="sim-sidebar-label-sm">STATION {String.fromCharCode(65 + idx)}</span>
            <div className="sim-sidebar-row">
              <span className="sim-sidebar-icon">{s.icon}</span>
              <div>
                <div className="sim-sidebar-title">{s.title.length > 16 ? s.title.slice(0, 16) + '...' : s.title}</div>
                <div className="sim-sidebar-sub">{s.subtitle}</div>
              </div>
            </div>
            {completed.has(s.id) && <span className="sim-sidebar-check">✓</span>}
          </button>
        ))}
      </aside>

      {/* ── RIGHT MAIN — Active station content ── */}
      <main className="sim-main">
        {/* Header row */}
        <div className="sim-main-header">
          <div>
            <h2 className="sim-main-title">{station.icon} {station.title}</h2>
            <p className="sim-main-subtitle">{station.subtitle}</p>
          </div>
          <span className="sim-station-badge">
            STATION {String.fromCharCode(65 + activeStation)}
          </span>
        </div>

        {/* Station content card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStation}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            className="sim-main-card glass-card"
          >
            {completed.has(activeStation) ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <StarRow score={stationScores[activeStation] ?? 0} />
                <p style={{ color: 'var(--green)', fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 10, fontSize: '1.1rem' }}>Mission Complete!</p>
                <Button variant="outline" size="sm" onClick={() => {
                  setCompleted(prev => { const s = new Set(prev); s.delete(activeStation); return s; });
                }}>🔄 Retry</Button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
                <StationComponent onComplete={handleStationComplete} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Bottom bar */}
        <div className="sim-bottom-bar">
          <Button variant="outline" size="sm" onClick={onComplete}>
            Go to Practice Phase! →
          </Button>
        </div>
      </main>
    </div>
  );
}
