// src/features/simulate/SimulatePhase.jsx
// Scroll-free 2-column Station Lab layout with 3 Stations (A, B, C) and larger readable text.
import React, { useState, useEffect } from 'react';
import { FloatingSymbols } from '../../components/shared/FloatingSymbols.jsx';
import ShapeSortMission from './simulations/ShapeSortMission.jsx';
import AngleBuilderMission from './simulations/AngleBuilderMission.jsx';
import AnglePartnerMission from './simulations/AnglePartnerMission.jsx';
import { simulationStationNarration } from '../../utils/narration.js';
import { playClickSound } from '../../utils/audio.js';

const STATIONS = [
  {
    id: 0,
    letter: 'A',
    icon: '🏞️',
    name: 'Station A: Park Geometry Scanner',
    sub: 'Spot points, lines, rays & segments in a real scene',
    Comp: ShapeSortMission,
  },
  {
    id: 1,
    letter: 'B',
    icon: '⚓',
    name: 'Station B: Harbor Angle Lab',
    sub: 'Aim beams on a protractor & classify all 5 angles',
    Comp: AngleBuilderMission,
  },
  {
    id: 2,
    letter: 'C',
    icon: '☀️',
    name: 'Station C: Eco-City Angle Pairs',
    sub: 'Solve complementary (90°) & supplementary (180°) pairs',
    Comp: AnglePartnerMission,
  },
];

export default function SimulatePhase({
  onComplete,
  playNarration,
  stop,
  audioEnabled = true,
  simCompleted = [false, false, false],
  onCompleteStation,
}) {
  const [stationIdx, setStationIdx] = useState(0);
  const currentStation = STATIONS[stationIdx];
  const CurrentComp = currentStation.Comp;

  useEffect(() => {
    if (audioEnabled) {
      const segs = simulationStationNarration(stationIdx);
      if (segs.length) playNarration?.(segs);
    }
    return () => stop?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stationIdx, audioEnabled]);

  const handleSelectStation = (idx) => {
    playClickSound();
    stop?.();
    setStationIdx(idx);
  };

  const handleStationFinished = () => {
    onCompleteStation?.(stationIdx);
    if (stationIdx < STATIONS.length - 1 && !simCompleted[stationIdx + 1]) {
      setTimeout(() => setStationIdx(stationIdx + 1), 900);
    }
  };

  const handleReplay = () => {
    playClickSound();
    const segs = simulationStationNarration(stationIdx);
    if (segs.length) playNarration?.(segs);
  };

  const completedCount = simCompleted.filter(Boolean).length;

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-3 relative overflow-hidden select-none z-10 w-full h-full">
      <FloatingSymbols />

      {/* Main Simulation Stations Card — strictly scroll-free */}
      <div className="w-full max-w-6xl h-full max-h-[calc(100dvh-var(--header-h,56px)-14px)] sim-card bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-3 sm:p-4 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-hidden">
        <div className="w-20 h-1.5 bg-cyan-400 rounded-full mb-1.5 shadow-[0_0_16px_rgba(56,189,248,0.85)] shrink-0" />

        <h2 className="font-display font-black text-lg sm:text-xl md:text-2xl text-white flex items-center gap-2 mb-2 shrink-0">
          <span className="text-xl sm:text-2xl">🧪</span>
          <span>Geometry Simulation Lab — 3 Stations (A, B, C)</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 w-full items-stretch flex-1 min-h-0 overflow-hidden">
          {/* Left Column: Station Sidebar Tabs & Play CTA */}
          <div className="md:col-span-4 flex flex-col justify-between gap-2 shrink-0 overflow-hidden">
            <div className="flex flex-col gap-2">
              {STATIONS.map((st, i) => {
                const isSelected = stationIdx === i;
                const isDone = simCompleted[i];

                return (
                  <button
                    key={st.id}
                    onClick={() => handleSelectStation(i)}
                    className={`p-2.5 sm:p-3 rounded-2xl border-2 flex items-center justify-between text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-cyan-400 bg-[#1e2852] text-white shadow-[0_0_20px_rgba(56,189,248,0.35)]'
                        : isDone
                        ? 'border-emerald-400/45 bg-emerald-950/25 text-emerald-200 hover:border-emerald-400'
                        : 'border-purple-500/25 bg-[#13082b]/80 text-slate-300 hover:border-cyan-400/50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl font-bold shrink-0 ${
                          isSelected ? 'bg-cyan-500/30 text-cyan-300' : 'bg-white/10 text-white'
                        }`}
                      >
                        {st.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="font-display font-black text-sm sm:text-base leading-tight truncate">
                          {st.name}
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-slate-300 mt-0.5 line-clamp-2 leading-snug">
                          {st.sub}
                        </p>
                      </div>
                    </div>
                    <span className="text-lg shrink-0 ml-1.5">
                      {isDone ? '✅' : '🔓'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="bg-[#120728]/90 border border-purple-400/30 rounded-2xl p-2.5 text-center hidden md:block shrink-0">
              <div className="text-xs sm:text-sm font-display font-black text-cyan-300 mb-1">
                Lab Progress: {completedCount} / 3 Stations Complete
              </div>
              <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full transition-all duration-300"
                  style={{ width: `${(completedCount / 3) * 100}%` }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1 mt-auto pt-1 shrink-0">
              <button
                onClick={() => {
                  playClickSound();
                  stop?.();
                  onComplete?.();
                }}
                className="btn-gold font-display font-black text-sm sm:text-base py-2.5 px-5 shadow-[0_0_22px_rgba(250,204,21,0.65)] hover:scale-105 transition w-full flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Go to Play Phase!</span>
                <span>→</span>
              </button>
              <span className="text-xs text-emerald-300 font-extrabold text-center leading-tight">
                ✓ All 10 Play Worlds Unlocked
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Station Workspace (Strictly No Scroll) */}
          <div className="md:col-span-8 bg-[#13092e]/95 border-2 border-purple-400/35 rounded-3xl p-3 sm:p-4 flex flex-col justify-between shadow-inner flex-1 min-h-0 overflow-hidden">
            <div className="flex flex-col flex-1 min-h-0 justify-between overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/15 pb-1.5 mb-2 shrink-0 gap-2">
                <h3 className="font-display font-black text-base sm:text-lg md:text-xl text-cyan-300 flex items-center gap-2 truncate">
                  <span className="text-xl sm:text-2xl">{currentStation.icon}</span>
                  <span className="truncate">{currentStation.name}</span>
                </h3>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={handleReplay}
                    title="Replay Alice station intro"
                    className="text-xs sm:text-sm font-bold bg-purple-900/70 hover:bg-purple-800 border border-purple-400/40 text-purple-100 px-3 py-0.5 rounded-full cursor-pointer"
                  >
                    🔊
                  </button>
                  <span className="font-display font-black text-xs sm:text-sm text-slate-200 bg-white/10 px-3 py-0.5 rounded-full border border-white/15">
                    Station {currentStation.letter} / 3
                  </span>
                </div>
              </div>

              <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
                <CurrentComp
                  key={stationIdx}
                  onComplete={handleStationFinished}
                  playNarration={playNarration}
                  audioEnabled={audioEnabled}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
