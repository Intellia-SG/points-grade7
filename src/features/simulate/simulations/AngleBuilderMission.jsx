// src/features/simulate/simulations/AngleBuilderMission.jsx
// Station B: Harbor Angle Lab — Scroll-free with larger, crisp Grade 7 simulation text.
import React, { useState, useEffect } from 'react';
import harborSceneImg from '../../../assets/sim/harbor_scene.jpg';
import { playClickSound, playCorrectChime, sounds } from '../../../utils/audio.js';
import { SIM_FEEDBACK_NARRATIONS } from '../../../utils/narration.js';

const ROUNDS = [
  {
    id: 1,
    title: '⛵ Drawbridge Boat Clearance',
    desc: 'Raise the drawbridge arm to an ACUTE angle of 42° so sailboats clear safely.',
    targetDeg: 42,
    targetType: 'Acute',
    defaultDeg: 15,
    hint: 'An acute angle is strictly greater than 0° and less than 90°.',
  },
  {
    id: 2,
    title: '🏗️ Cargo Crane Vertical Lock',
    desc: 'Set the crane boom to a RIGHT angle of 90° perpendicular to the dock.',
    targetDeg: 90,
    targetType: 'Right',
    defaultDeg: 55,
    hint: 'A right angle forms a square 90° corner.',
  },
  {
    id: 3,
    title: '🚨 Lighthouse Outer Buoy Sweep',
    desc: 'Sweep the lighthouse beam past 180° to a REFLEX angle of 235° to reach the buoy.',
    targetDeg: 235,
    targetType: 'Reflex',
    defaultDeg: 160,
    hint: 'A reflex angle bends past 180° (between 180° and 360°).',
  },
];

const ANGLE_TYPES = ['Acute', 'Right', 'Obtuse', 'Straight', 'Reflex'];

function classifyDeg(deg) {
  if (deg < 90) return 'Acute';
  if (deg === 90) return 'Right';
  if (deg < 180) return 'Obtuse';
  if (deg === 180) return 'Straight';
  return 'Reflex';
}

export default function AngleBuilderMission({ onComplete, playNarration, audioEnabled = true }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [deg, setDeg] = useState(15);
  const [selectedType, setSelectedType] = useState(null);
  const [roundPassed, setRoundPassed] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const round = ROUNDS[roundIdx];
  const liveType = classifyDeg(deg);

  useEffect(() => {
    setDeg(round.defaultDeg);
    setSelectedType(null);
    setRoundPassed(false);
    setFeedback(null);
  }, [roundIdx, round.defaultDeg]);

  const adjustDeg = (delta) => {
    if (roundPassed) return;
    playClickSound();
    setDeg((d) => Math.max(5, Math.min(350, d + delta)));
    setFeedback(null);
  };

  const handleVerify = () => {
    playClickSound();
    const angleOk = deg === round.targetDeg;
    const typeOk = selectedType === round.targetType;

    if (angleOk && typeOk) {
      playCorrectChime();
      setRoundPassed(true);
      setFeedback({
        ok: true,
        text: `✓ Locked at ${deg}° (${round.targetType} Angle)! Harbor operation cleared!`,
      });
      if (roundIdx === ROUNDS.length - 1 && audioEnabled) {
        playNarration?.(SIM_FEEDBACK_NARRATIONS.stationBComplete);
      }
    } else if (!angleOk) {
      sounds.wrong();
      const diff = round.targetDeg - deg;
      setFeedback({
        ok: false,
        text: `Beam is at ${deg}° (${diff > 0 ? `${diff}° too low` : `${Math.abs(diff)}° too high`}). Aim for ${round.targetDeg}°!`,
      });
      if (audioEnabled) playNarration?.(SIM_FEEDBACK_NARRATIONS.tryAdjust);
    } else {
      sounds.wrong();
      setFeedback({
        ok: false,
        text: `Angle ${deg}° is exact, but check your classification! ${round.hint}`,
      });
      if (audioEnabled) playNarration?.(SIM_FEEDBACK_NARRATIONS.tryAdjust);
    }
  };

  const handleNext = () => {
    playClickSound();
    if (roundIdx + 1 >= ROUNDS.length) {
      onComplete?.();
    } else {
      setRoundIdx((i) => i + 1);
    }
  };

  const cx = 290;
  const cy = 105;
  const r = 75;
  const rad = (deg * Math.PI) / 180;
  const rayX = cx + (r + 16) * Math.cos(rad);
  const rayY = cy - (r + 16) * Math.sin(rad);

  const targetRad = (round.targetDeg * Math.PI) / 180;
  const targetX = cx + (r + 16) * Math.cos(targetRad);
  const targetY = cy - (r + 16) * Math.sin(targetRad);

  const arcR = 42;
  const arcEndX = cx + arcR * Math.cos(rad);
  const arcEndY = cy - arcR * Math.sin(rad);
  const largeArc = deg > 180 ? 1 : 0;

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-hidden">
      {/* Top Scenario Strip */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-xl px-3.5 py-2 flex items-center justify-between gap-3 shrink-0">
        <div className="min-w-0">
          <div className="font-display font-black text-sm sm:text-base text-amber-300">{round.title}</div>
          <p className="text-xs sm:text-sm text-slate-100 font-bold leading-snug">{round.desc}</p>
        </div>
        <span className="font-mono font-black text-xs sm:text-sm bg-amber-400/15 border border-amber-400/40 text-amber-300 px-3 py-1 rounded-full shrink-0">
          Task {roundIdx + 1} / {ROUNDS.length}
        </span>
      </div>

      {/* Interactive Harbor Image + Live 360° Protractor SVG */}
      <div className="relative rounded-2xl overflow-hidden border-2 border-cyan-400/40 flex-1 min-h-[140px] bg-[#090418]">
        <img
          src={harborSceneImg}
          alt="Harbor signal tower and twilight water backdrop"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090418]/70 via-transparent to-[#090418]/40" />

        <svg viewBox="0 0 560 210" className="relative z-10 w-full h-full">
          <defs>
            <marker id="harbor-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill={deg === round.targetDeg ? '#4ade80' : '#facc15'} />
            </marker>
          </defs>

          <circle cx={cx} cy={cy} r={r} fill="rgba(15, 10, 45, 0.45)" stroke="rgba(56, 189, 248, 0.45)" strokeWidth="1.5" />
          <circle cx={cx} cy={cy} r={r * 0.68} fill="none" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 4" />

          {Array.from({ length: 24 }, (_, i) => {
            const a = i * 15;
            const tr = (a * Math.PI) / 180;
            const isMajor = a % 90 === 0;
            const inner = isMajor ? r - 11 : r - 6;
            return (
              <g key={a}>
                <line
                  x1={cx + inner * Math.cos(tr)}
                  y1={cy - inner * Math.sin(tr)}
                  x2={cx + r * Math.cos(tr)}
                  y2={cy - r * Math.sin(tr)}
                  stroke={isMajor ? '#38bdf8' : 'rgba(255,255,255,0.35)'}
                  strokeWidth={isMajor ? 2 : 1}
                />
                {isMajor && (
                  <text
                    x={cx + (r + 16) * Math.cos(tr)}
                    y={cy - (r + 16) * Math.sin(tr) + 4}
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="11"
                    fontWeight="800"
                  >
                    {a}°
                  </text>
                )}
              </g>
            );
          })}

          <line x1={cx} y1={cy} x2={cx + r + 14} y2={cy} stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />

          <circle cx={targetX} cy={targetY} r="7" fill="rgba(74, 222, 128, 0.3)" stroke="#4ade80" strokeWidth="2" strokeDasharray="3 2" />
          <text x={targetX + (targetX >= cx ? 12 : -12)} y={targetY + 4} textAnchor={targetX >= cx ? 'start' : 'end'} fill="#86efac" fontSize="12" fontWeight="900">
            🎯 Buoy ({round.targetDeg}°)
          </text>

          <path
            d={`M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${largeArc} 0 ${arcEndX} ${arcEndY}`}
            fill="none"
            stroke={deg === round.targetDeg ? '#4ade80' : '#facc15'}
            strokeWidth="3.5"
          />

          {deg === 90 && (
            <rect x={cx} y={cy - 14} width="14" height="14" fill="none" stroke="#4ade80" strokeWidth="2" />
          )}

          <line
            x1={cx}
            y1={cy}
            x2={rayX}
            y2={rayY}
            stroke={deg === round.targetDeg ? '#4ade80' : '#facc15'}
            strokeWidth="4"
            strokeLinecap="round"
            markerEnd="url(#harbor-arrow)"
          />

          <circle cx={cx} cy={cy} r="6" fill="#facc15" stroke="#0c0424" strokeWidth="2" />
          <text x={cx - 12} y={cy + 14} fill="#fef08a" fontSize="13" fontWeight="900">V</text>

          <rect x="12" y="10" width="166" height="46" rx="10" fill="rgba(12,4,36,0.88)" stroke="rgba(56,189,248,0.55)" />
          <text x="22" y="28" fill="#38bdf8" fontSize="11" fontWeight="800">LIVE BEAM ANGLE</text>
          <text x="22" y="47" fill="#facc15" fontSize="17" fontWeight="900">{deg}° · {liveType}</text>
        </svg>
      </div>

      {/* Controls Row — larger text sizes, zero scroll */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 flex flex-col gap-2 shrink-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs sm:text-sm font-display font-black text-cyan-300 shrink-0">1. Set Angle:</span>
          <button onClick={() => adjustDeg(-10)} disabled={roundPassed} className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-black cursor-pointer">-10°</button>
          <button onClick={() => adjustDeg(-1)} disabled={roundPassed} className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-black cursor-pointer">-1°</button>
          <input
            type="range"
            min={5}
            max={350}
            value={deg}
            disabled={roundPassed}
            onChange={(e) => {
              setDeg(Number(e.target.value));
              setFeedback(null);
            }}
            className="flex-1 min-w-[110px] accent-amber-400 cursor-pointer"
            aria-label="Protractor beam angle in degrees"
          />
          <button onClick={() => adjustDeg(1)} disabled={roundPassed} className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-black cursor-pointer">+1°</button>
          <button onClick={() => adjustDeg(10)} disabled={roundPassed} className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-black cursor-pointer">+10°</button>
          <span className="font-mono font-black text-base text-amber-300 min-w-[48px] text-right">{deg}°</span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs sm:text-sm font-display font-black text-cyan-300 mr-1">2. Classify:</span>
          {ANGLE_TYPES.map((type) => (
            <button
              key={type}
              disabled={roundPassed}
              onClick={() => {
                playClickSound();
                setSelectedType(type);
                setFeedback(null);
              }}
              className={`px-3 py-1 rounded-full text-xs sm:text-sm font-display font-black border transition cursor-pointer ${
                selectedType === type
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md'
                  : 'bg-white/5 border-white/15 text-slate-200 hover:border-cyan-400/60'
              }`}
            >
              {type}
            </button>
          ))}

          <div className="ml-auto">
            {!roundPassed ? (
              <button
                onClick={handleVerify}
                disabled={!selectedType}
                className="btn-gold text-xs sm:text-sm font-black py-1.5 px-5 rounded-full cursor-pointer disabled:opacity-40"
              >
                Lock Beam ⚓
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="btn-gold text-xs sm:text-sm font-black py-1.5 px-5 rounded-full cursor-pointer"
              >
                {roundIdx + 1 >= ROUNDS.length ? 'Finish Station B ✓' : 'Next Task →'}
              </button>
            )}
          </div>
        </div>

        {feedback && (
          <div
            className={`rounded-xl px-3 py-1 text-xs sm:text-sm font-bold border text-center ${
              feedback.ok
                ? 'bg-emerald-950/80 border-emerald-400/60 text-emerald-200'
                : 'bg-rose-950/80 border-rose-400/60 text-rose-200'
            }`}
          >
            {feedback.text}
          </div>
        )}
      </div>
    </div>
  );
}
