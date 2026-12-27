// src/features/simulate/simulations/ShapeSortMission.jsx
// Station A: Park Geometry Scanner — Strictly scroll-free with larger, crisp simulation typography.
import React, { useState } from 'react';
import parkSceneImg from '../../../assets/sim/park_scene.jpg';
import { playClickSound, playCorrectChime, sounds } from '../../../utils/audio.js';
import { SIM_FEEDBACK_NARRATIONS } from '../../../utils/narration.js';

const PARK_ITEMS = [
  {
    id: 'beacon',
    name: 'Hilltop Star Beacon',
    emoji: '⭐',
    correctType: 'Point',
    notation: 'Point P',
    endpoints: '0 length · 1 spot',
    extends: 'Nowhere (no width/length)',
    measurable: 'No — single location',
    clue: 'A single glowing marker pinpointing the top of the hill.',
    hx: 1285,
    hy: 215,
    overlayType: 'point',
  },
  {
    id: 'string',
    name: 'Kite String Between Posts',
    emoji: '🪁',
    correctType: 'Line Segment',
    notation: 'Segment AB (18 m)',
    endpoints: '2 fixed ends (A & B)',
    extends: 'Stops at both posts',
    measurable: 'Yes! Length = 18 m',
    clue: 'A taut golden kite string tied securely between two wooden posts.',
    hx: 800,
    hy: 545,
    x1: 533,
    y1: 545,
    x2: 1067,
    y2: 545,
    overlayType: 'segment',
  },
  {
    id: 'beam',
    name: 'Lighthouse Beam',
    emoji: '🔦',
    correctType: 'Ray',
    notation: 'Ray LT',
    endpoints: '1 start point (Lamp L)',
    extends: 'Forever 1 way → sky',
    measurable: 'No — endless one way',
    clue: 'Starts at lantern (L) and shines endlessly past marker (T).',
    hx: 430,
    hy: 185,
    x1: 250,
    y1: 238,
    x2: 1060,
    y2: 32,
    overlayType: 'ray',
  },
  {
    id: 'tracks',
    name: 'Horizon Railway Track',
    emoji: '🚆',
    correctType: 'Line',
    notation: 'Line EF (↔)',
    endpoints: '0 endpoints',
    extends: 'Forever BOTH ways (↔)',
    measurable: 'No — endless both ways',
    clue: 'A straight railway track stretching endlessly left and right.',
    hx: 800,
    hy: 822,
    x1: 45,
    y1: 822,
    x2: 1555,
    y2: 822,
    overlayType: 'line',
  },
];

const FIGURE_TYPES = ['Point', 'Line Segment', 'Ray', 'Line'];

export default function ShapeSortMission({ onComplete, playNarration, audioEnabled = true }) {
  const [selectedId, setSelectedId] = useState('beacon');
  const [solved, setSolved] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [notationAnswer, setNotationAnswer] = useState(null);
  const [stationDone, setStationDone] = useState(false);

  const selectedItem = PARK_ITEMS.find((i) => i.id === selectedId) || PARK_ITEMS[0];
  const solvedCount = Object.keys(solved).length;
  const allObjectsClassified = solvedCount === PARK_ITEMS.length;

  const handleSelectHotspot = (id) => {
    playClickSound();
    setSelectedId(id);
    setFeedback(null);
  };

  const handleClassify = (choice) => {
    if (solved[selectedItem.id]) return;
    playClickSound();
    if (choice === selectedItem.correctType) {
      playCorrectChime();
      const nextSolved = { ...solved, [selectedItem.id]: true };
      setSolved(nextSolved);
      setFeedback({
        ok: true,
        text: `✓ ${selectedItem.name} = ${selectedItem.correctType} (${selectedItem.notation})!`,
      });
      if (audioEnabled) {
        playNarration?.(SIM_FEEDBACK_NARRATIONS.stationAItemCorrect(selectedItem.name));
      }
      const nextUnsolved = PARK_ITEMS.find((item) => !nextSolved[item.id]);
      if (nextUnsolved) {
        setTimeout(() => setSelectedId(nextUnsolved.id), 650);
      }
    } else {
      sounds.wrong();
      setFeedback({
        ok: false,
        text: `Not ${choice}! Check endpoints (${selectedItem.endpoints}) and direction.`,
      });
      if (audioEnabled) {
        playNarration?.(SIM_FEEDBACK_NARRATIONS.tryAdjust);
      }
    }
  };

  const handleNotationQuiz = (opt) => {
    playClickSound();
    setNotationAnswer(opt);
    if (opt === 'Ray LT') {
      playCorrectChime();
      setStationDone(true);
      if (audioEnabled) {
        playNarration?.(SIM_FEEDBACK_NARRATIONS.stationAComplete);
      }
    } else {
      sounds.wrong();
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-hidden">
      {/* Top Status Strip */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-xl px-3 py-1.5 flex items-center justify-between gap-2 shrink-0">
        <span className="text-xs sm:text-sm font-extrabold text-slate-100">
          Click each object in the park image &amp; classify ({solvedCount}/4 found)
        </span>
        <div className="flex items-center gap-1.5 shrink-0">
          {PARK_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleSelectHotspot(item.id)}
              className={`px-2.5 py-0.5 rounded-full text-xs sm:text-sm font-extrabold border transition cursor-pointer ${
                solved[item.id]
                  ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                  : selectedId === item.id
                  ? 'bg-amber-400/25 border-amber-400 text-amber-200'
                  : 'bg-white/5 border-white/15 text-slate-300'
              }`}
            >
              {item.emoji} {solved[item.id] ? '✓' : '?'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Left 16:9 Interactive Park Image, Right Scroll-Free Inspector */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 flex-1 min-h-0 overflow-hidden">
        <div className="md:col-span-7 flex items-center justify-center min-h-0 overflow-hidden">
          <div className="relative w-full aspect-video max-h-full rounded-2xl overflow-hidden border-2 border-cyan-400/40 bg-[#0b0620] shadow-lg">
            <img
              src={parkSceneImg}
              alt="Interactive twilight park with lighthouse ray, kite string segment, hilltop star point, and railway line"
              className="w-full h-full object-fill block"
            />

            <svg viewBox="0 0 1600 900" className="absolute inset-0 w-full h-full">
              <defs>
                <marker id="sim-a-arrow" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto-start-reverse">
                  <path d="M0,0 L10,5 L0,10 Z" fill="#38bdf8" />
                </marker>
              </defs>

              {PARK_ITEMS.map((item) => {
                const isSel = item.id === selectedId;
                const isDone = Boolean(solved[item.id]);
                const strokeColor = isDone ? '#4ade80' : isSel ? '#facc15' : 'rgba(255,255,255,0.65)';

                return (
                  <g key={item.id} onClick={() => handleSelectHotspot(item.id)} style={{ cursor: 'pointer' }}>
                    {item.overlayType === 'segment' && (
                      <>
                        <line
                          x1={item.x1}
                          y1={item.y1}
                          x2={item.x2}
                          y2={item.y2}
                          stroke={strokeColor}
                          strokeWidth={isSel ? 10 : 6}
                          strokeDasharray={isSel || isDone ? 'none' : '12 10'}
                        />
                        <circle cx={item.x1} cy={item.y1} r="16" fill="#facc15" stroke="#0c0424" strokeWidth="4" />
                        <circle cx={item.x2} cy={item.y2} r="16" fill="#facc15" stroke="#0c0424" strokeWidth="4" />
                        <text x={item.x1 - 36} y={item.y1 - 24} fill="#fef08a" fontSize="34" fontWeight="900">A</text>
                        <text x={item.x2 + 16} y={item.y2 - 24} fill="#fef08a" fontSize="34" fontWeight="900">B</text>
                      </>
                    )}

                    {item.overlayType === 'ray' && (
                      <>
                        <line
                          x1={item.x1}
                          y1={item.y1}
                          x2={item.x2}
                          y2={item.y2}
                          stroke={strokeColor}
                          strokeWidth={isSel ? 10 : 6}
                          markerEnd="url(#sim-a-arrow)"
                        />
                        <circle cx={item.x1} cy={item.y1} r="16" fill="#facc15" stroke="#0c0424" strokeWidth="4" />
                        <circle cx={650} cy={136} r="12" fill="#38bdf8" stroke="#0c0424" strokeWidth="3" />
                        <text x={item.x1 - 40} y={item.y1 - 20} fill="#fef08a" fontSize="34" fontWeight="900">L</text>
                        <text x={655} y={110} fill="#bae6fd" fontSize="34" fontWeight="900">T</text>
                      </>
                    )}

                    {item.overlayType === 'line' && (
                      <>
                        <line
                          x1={item.x1}
                          y1={item.y1}
                          x2={item.x2}
                          y2={item.y2}
                          stroke={strokeColor}
                          strokeWidth={isSel ? 10 : 6}
                          markerStart="url(#sim-a-arrow)"
                          markerEnd="url(#sim-a-arrow)"
                        />
                        <circle cx={420} cy={item.y1} r="14" fill="#facc15" stroke="#0c0424" strokeWidth="3" />
                        <circle cx={1180} cy={item.y2} r="14" fill="#facc15" stroke="#0c0424" strokeWidth="3" />
                        <text x={410} y={item.y1 - 24} fill="#fef08a" fontSize="34" fontWeight="900">E</text>
                        <text x={1170} y={item.y2 - 24} fill="#fef08a" fontSize="34" fontWeight="900">F</text>
                      </>
                    )}

                    {item.overlayType === 'point' && (
                      <>
                        <circle
                          cx={item.hx}
                          cy={item.hy}
                          r={isSel ? 48 : 38}
                          fill="rgba(250,204,21,0.18)"
                          stroke={strokeColor}
                          strokeWidth="6"
                        />
                        <text x={item.hx + 45} y={item.hy - 26} fill="#fef08a" fontSize="36" fontWeight="900">P</text>
                      </>
                    )}

                    <g transform={`translate(${item.hx}, ${item.hy})`}>
                      <circle
                        r="34"
                        fill={isDone ? '#16a34a' : isSel ? '#facc15' : '#1e1b4b'}
                        stroke="#ffffff"
                        strokeWidth="4"
                        opacity="0.95"
                      />
                      <text
                        y="11"
                        textAnchor="middle"
                        fill={isSel && !isDone ? '#0c0424' : '#ffffff'}
                        fontSize="30"
                        fontWeight="900"
                      >
                        {isDone ? '✓' : item.emoji}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right Geometry Inspector — strictly overflow-hidden, larger crisp text */}
        <div className="md:col-span-5 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 sm:p-3 flex flex-col justify-between gap-1.5 overflow-hidden">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-1.5">
              <span className="font-display font-black text-sm sm:text-base text-amber-300 flex items-center gap-1.5 truncate">
                <span>{selectedItem.emoji}</span>
                <span className="truncate">{selectedItem.name}</span>
              </span>
              {solved[selectedItem.id] && (
                <span className="text-xs font-black bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 px-2 py-0.5 rounded-full shrink-0">
                  {selectedItem.correctType} ✓
                </span>
              )}
            </div>

            <p className="text-xs sm:text-sm text-slate-100 font-bold leading-snug">
              {selectedItem.clue}
            </p>

            <div className="bg-[#0b041c] border border-white/15 rounded-xl p-2 text-xs sm:text-sm space-y-1">
              <div className="flex justify-between gap-2">
                <span className="text-slate-400 font-bold">Ends:</span>
                <span className="text-cyan-200 font-extrabold text-right">{selectedItem.endpoints}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400 font-bold">Path:</span>
                <span className="text-amber-200 font-extrabold text-right">{selectedItem.extends}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400 font-bold">Ruler?:</span>
                <span className="text-emerald-200 font-extrabold text-right">{selectedItem.measurable}</span>
              </div>
            </div>

            {!allObjectsClassified && (
              <>
                <p className="text-xs sm:text-sm font-display font-black text-cyan-300 uppercase tracking-wide mt-0.5">
                  Classify this object:
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {FIGURE_TYPES.map((type) => {
                    const isSolvedHere = solved[selectedItem.id] && selectedItem.correctType === type;
                    return (
                      <button
                        key={type}
                        disabled={Boolean(solved[selectedItem.id])}
                        onClick={() => handleClassify(type)}
                        className={`py-2 px-2 rounded-xl border-2 text-sm sm:text-base font-display font-black transition cursor-pointer ${
                          isSolvedHere
                            ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200'
                            : 'bg-white/5 hover:bg-amber-400/15 border-white/15 hover:border-amber-400/60 text-white'
                        } disabled:cursor-default`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {feedback && !allObjectsClassified && (
            <div
              className={`rounded-xl px-2.5 py-1.5 text-xs sm:text-sm font-bold border ${
                feedback.ok
                  ? 'bg-emerald-950/80 border-emerald-400/60 text-emerald-200'
                  : 'bg-rose-950/80 border-rose-400/60 text-rose-200'
              }`}
            >
              {feedback.text}
            </div>
          )}

          {allObjectsClassified && (
            <div className="bg-amber-950/45 border border-amber-400/60 rounded-xl p-2.5 fade-in-up">
              <p className="text-xs sm:text-sm font-black text-amber-300 mb-1.5 leading-snug">
                Step 2: Beam starts at Lamp L &amp; passes through T. Name it:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {['Ray LT', 'Ray TL'].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => handleNotationQuiz(opt)}
                    className={`py-2 px-2 rounded-xl border-2 text-sm sm:text-base font-display font-black cursor-pointer transition ${
                      notationAnswer === opt
                        ? opt === 'Ray LT'
                          ? 'bg-emerald-500/30 border-emerald-400 text-emerald-200'
                          : 'bg-rose-500/30 border-rose-400 text-rose-200'
                        : 'bg-white/10 border-white/20 text-white hover:border-amber-400'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {notationAnswer === 'Ray TL' && (
                <p className="text-xs text-rose-300 font-bold mt-1">
                  A ray name always begins at its starting endpoint (L)!
                </p>
              )}
              {stationDone && (
                <button
                  onClick={onComplete}
                  className="btn-gold w-full mt-2 py-2 text-sm sm:text-base font-black rounded-full cursor-pointer"
                >
                  Complete Station A ✓
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
