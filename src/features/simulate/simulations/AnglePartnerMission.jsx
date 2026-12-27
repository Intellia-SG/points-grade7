// src/features/simulate/simulations/AnglePartnerMission.jsx
// Station C: Eco-City Angle Pairs — Scroll-free with larger, crisp Grade 7 simulation text.
import React, { useState, useEffect } from 'react';
import solarSceneImg from '../../../assets/sim/solar_scene.jpg';
import { playClickSound, playCorrectChime, sounds } from '../../../utils/audio.js';
import { SIM_FEEDBACK_NARRATIONS } from '../../../utils/narration.js';

const ROUNDS = [
  {
    id: 1,
    title: '☀️ Rooftop Solar Corner Frame',
    desc: 'Panel 1 is bolted at 32° inside a 90° corner. Choose the pair rule and solve Panel 2!',
    fixedAngle: 32,
    targetGoal: 90,
    correctRule: 'Complementary (90°)',
    defaultVal: 40,
  },
  {
    id: 2,
    title: '🛣️ Skybridge Straight Boulevard Ramp',
    desc: 'Ramp 1 meets a straight 180° edge at 118°. Choose the pair rule and calculate Ramp 2!',
    fixedAngle: 118,
    targetGoal: 180,
    correctRule: 'Supplementary (180°)',
    defaultVal: 45,
  },
  {
    id: 3,
    title: '🪟 Eco-Skylight Brace Support',
    desc: 'Brace 1 tilts at 47° inside a 90° skylight bracket. Choose the rule and tune Brace 2!',
    fixedAngle: 47,
    targetGoal: 90,
    correctRule: 'Complementary (90°)',
    defaultVal: 30,
  },
];

export default function AnglePartnerMission({ onComplete, playNarration, audioEnabled = true }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [angle2, setAngle2] = useState(40);
  const [ruleChoice, setRuleChoice] = useState(null);
  const [roundPassed, setRoundPassed] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const round = ROUNDS[roundIdx];
  const sum = round.fixedAngle + angle2;
  const missingTarget = round.targetGoal - round.fixedAngle;

  useEffect(() => {
    setAngle2(round.defaultVal);
    setRuleChoice(null);
    setRoundPassed(false);
    setFeedback(null);
  }, [roundIdx, round.defaultVal]);

  const adjustAngle = (delta) => {
    if (roundPassed) return;
    playClickSound();
    setAngle2((v) => Math.max(5, Math.min(175, v + delta)));
    setFeedback(null);
  };

  const handleAudit = () => {
    playClickSound();
    const ruleOk = ruleChoice === round.correctRule;
    const angleOk = sum === round.targetGoal;

    if (ruleOk && angleOk) {
      playCorrectChime();
      setRoundPassed(true);
      setFeedback({
        ok: true,
        text: `✓ Structural Audit Passed! ${round.fixedAngle}° + ${angle2}° = ${round.targetGoal}° (${round.correctRule}).`,
      });
      if (roundIdx === ROUNDS.length - 1 && audioEnabled) {
        playNarration?.(SIM_FEEDBACK_NARRATIONS.stationCComplete);
      }
    } else if (!ruleOk) {
      sounds.wrong();
      setFeedback({
        ok: false,
        text: `Check the frame shape! Is the total goal a 90° square corner (Complementary) or a 180° straight line (Supplementary)?`,
      });
      if (audioEnabled) playNarration?.(SIM_FEEDBACK_NARRATIONS.tryAdjust);
    } else {
      sounds.wrong();
      const diff = round.targetGoal - sum;
      setFeedback({
        ok: false,
        text: `Currently ${round.fixedAngle}° + ${angle2}° = ${sum}°. You need ${round.targetGoal}° (${diff > 0 ? `add ${diff}°` : `subtract ${Math.abs(diff)}°`}).`,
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

  const vx = 280;
  const vy = 160;
  const len = 114;
  const rad1 = (round.fixedAngle * Math.PI) / 180;
  const radSum = (sum * Math.PI) / 180;
  const radGoal = (round.targetGoal * Math.PI) / 180;

  const p1x = vx + len * Math.cos(rad1);
  const p1y = vy - len * Math.sin(rad1);
  const p2x = vx + len * Math.cos(radSum);
  const p2y = vy - len * Math.sin(radSum);
  const goalX = vx + (len + 10) * Math.cos(radGoal);
  const goalY = vy - (len + 10) * Math.sin(radGoal);

  const r1 = 44;
  const r2 = 62;
  const arc1End = { x: vx + r1 * Math.cos(rad1), y: vy - r1 * Math.sin(rad1) };
  const arc2Start = { x: vx + r2 * Math.cos(rad1), y: vy - r2 * Math.sin(rad1) };
  const arc2End = { x: vx + r2 * Math.cos(radSum), y: vy - r2 * Math.sin(radSum) };

  const isExact = sum === round.targetGoal;

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-hidden">
      {/* Top Scenario & Equation Strip */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-xl px-3.5 py-2 flex items-center justify-between gap-3 shrink-0">
        <div className="min-w-0">
          <div className="font-display font-black text-sm sm:text-base text-amber-300">{round.title}</div>
          <p className="text-xs sm:text-sm text-slate-100 font-bold leading-snug">{round.desc}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0 bg-black/40 border border-white/15 rounded-xl px-3 py-1 font-mono text-sm sm:text-base font-black">
          <span className="text-amber-300">{round.fixedAngle}°</span>
          <span className="text-slate-400">+</span>
          <span className="text-cyan-300">{angle2}°</span>
          <span className="text-slate-400">=</span>
          <span className={isExact ? 'text-emerald-400' : 'text-rose-300'}>{sum}°</span>
        </div>
      </div>

      {/* Interactive Eco-City Backdrop + Angle Pair SVG */}
      <div className="relative rounded-2xl overflow-hidden border-2 border-cyan-400/40 flex-1 min-h-[140px] bg-[#090418]">
        <img
          src={solarSceneImg}
          alt="Eco-city rooftop overlook at twilight"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090418]/75 via-[#090418]/20 to-[#090418]/45" />

        <svg viewBox="0 0 560 210" className="relative z-10 w-full h-full">
          <line x1={vx - (round.targetGoal === 180 ? 130 : 20)} y1={vy} x2={vx + 132} y2={vy} stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />

          <line
            x1={vx}
            y1={vy}
            x2={goalX}
            y2={goalY}
            stroke="rgba(74, 222, 128, 0.55)"
            strokeWidth="2.5"
            strokeDasharray="6 5"
          />
          <text
            x={round.targetGoal === 90 ? vx + 10 : goalX}
            y={round.targetGoal === 90 ? goalY + 8 : goalY - 12}
            textAnchor={round.targetGoal === 90 ? 'start' : 'middle'}
            fill="#86efac"
            fontSize="12"
            fontWeight="900"
          >
            Target ({round.targetGoal}°)
          </text>

          {round.targetGoal === 90 && (
            <rect x={vx} y={vy - 16} width="16" height="16" fill="none" stroke="#86efac" strokeWidth="2" />
          )}

          <line x1={vx} y1={vy} x2={p1x} y2={p1y} stroke="#fbbf24" strokeWidth="4.5" strokeLinecap="round" />
          <path
            d={`M ${vx + r1} ${vy} A ${r1} ${r1} 0 0 0 ${arc1End.x} ${arc1End.y}`}
            fill="none"
            stroke="#fbbf24"
            strokeWidth="3"
          />

          <line
            x1={vx}
            y1={vy}
            x2={p2x}
            y2={p2y}
            stroke={isExact ? '#4ade80' : '#38bdf8'}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d={`M ${arc2Start.x} ${arc2Start.y} A ${r2} ${r2} 0 ${angle2 > 180 ? 1 : 0} 0 ${arc2End.x} ${arc2End.y}`}
            fill="none"
            stroke={isExact ? '#4ade80' : '#38bdf8'}
            strokeWidth="3"
          />

          <text
            x={vx + 68 * Math.cos(rad1 / 2)}
            y={vy - 68 * Math.sin(rad1 / 2) + 4}
            textAnchor="middle"
            fill="#fef08a"
            fontSize="14"
            fontWeight="900"
          >
            {round.fixedAngle}°
          </text>
          <text
            x={vx + 86 * Math.cos(((round.fixedAngle + angle2 / 2) * Math.PI) / 180)}
            y={vy - 86 * Math.sin(((round.fixedAngle + angle2 / 2) * Math.PI) / 180) + 4}
            textAnchor="middle"
            fill={isExact ? '#86efac' : '#7dd3fc'}
            fontSize="14"
            fontWeight="900"
          >
            {angle2}°
          </text>

          <circle cx={vx} cy={vy} r="6" fill="#facc15" stroke="#0c0424" strokeWidth="2" />

          <rect x="12" y="10" width="176" height="46" rx="10" fill="rgba(12,4,36,0.88)" stroke="rgba(168,85,247,0.5)" />
          <text x="22" y="28" fill="#cbd5e1" fontSize="11" fontWeight="800">TASK {roundIdx + 1} OF {ROUNDS.length}</text>
          <text x="22" y="47" fill={isExact ? '#4ade80' : '#facc15'} fontSize="15" fontWeight="900">
            Sum: {sum}° / {round.targetGoal}°
          </text>
        </svg>
      </div>

      {/* Bottom Interactive Controls — larger text sizes, zero scroll */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 flex flex-col gap-2 shrink-0">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs sm:text-sm font-display font-black text-cyan-300">1. Pair Rule:</span>
            {['Complementary (90°)', 'Supplementary (180°)'].map((rule) => (
              <button
                key={rule}
                disabled={roundPassed}
                onClick={() => {
                  playClickSound();
                  setRuleChoice(rule);
                  setFeedback(null);
                }}
                className={`px-3 py-1 rounded-full text-xs sm:text-sm font-display font-black border transition cursor-pointer ${
                  ruleChoice === rule
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md'
                    : 'bg-white/5 border-white/15 text-slate-200 hover:border-cyan-400/60'
                }`}
              >
                {rule}
              </button>
            ))}
          </div>

          <span className="text-xs sm:text-sm font-mono font-bold text-slate-200">
            {round.targetGoal}° − {round.fixedAngle}° = ?
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs sm:text-sm font-display font-black text-cyan-300 shrink-0">2. Angle 2:</span>
          <button onClick={() => adjustAngle(-5)} disabled={roundPassed} className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-black cursor-pointer">-5°</button>
          <button onClick={() => adjustAngle(-1)} disabled={roundPassed} className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-black cursor-pointer">-1°</button>
          <input
            type="range"
            min={5}
            max={175}
            value={angle2}
            disabled={roundPassed}
            onChange={(e) => {
              setAngle2(Number(e.target.value));
              setFeedback(null);
            }}
            className="flex-1 min-w-[110px] accent-cyan-400 cursor-pointer"
            aria-label="Partner angle in degrees"
          />
          <button onClick={() => adjustAngle(1)} disabled={roundPassed} className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-black cursor-pointer">+1°</button>
          <button onClick={() => adjustAngle(5)} disabled={roundPassed} className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-black cursor-pointer">+5°</button>
          <span className="font-mono font-black text-base text-cyan-300 min-w-[46px] text-right">{angle2}°</span>

          {!roundPassed ? (
            <button
              onClick={handleAudit}
              disabled={!ruleChoice}
              className="btn-gold text-xs sm:text-sm font-black py-1.5 px-5 rounded-full cursor-pointer disabled:opacity-40 ml-auto"
            >
              Audit Structure ✓
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="btn-gold text-xs sm:text-sm font-black py-1.5 px-5 rounded-full cursor-pointer ml-auto"
            >
              {roundIdx + 1 >= ROUNDS.length ? `Finish Station C ✓` : `Next (${missingTarget}° solved!) →`}
            </button>
          )}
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
