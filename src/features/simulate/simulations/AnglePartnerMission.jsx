// src/features/simulate/simulations/AnglePartnerMission.jsx
// ☀️ Station C: Solar Mission — Real-world roof angle pairs (Complementary & Supplementary) simulation
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import HintBubble from '../../../components/HintBubble.jsx';
import { sounds } from '../../../utils/audio.js';

const MISSIONS = [
  {
    id: 1,
    title: '🏠 Corner Roof Solar Installation',
    desc: 'Panel 1 is set at 35°. Adjust Panel 2 so together they form a 90° COMPLEMENTARY corner angle to capture morning sun!',
    fixedAngle: 35,
    targetGoal: 90,
    pairType: 'Complementary (90°)',
    defaultPanel2: 40
  },
  {
    id: 2,
    title: '☀️ Flat Roof Solar Extension',
    desc: 'Panel 1 is set at 110°. Adjust Panel 2 so together they form a 180° SUPPLEMENTARY flat line angle to maximize solar intake!',
    fixedAngle: 110,
    targetGoal: 180,
    pairType: 'Supplementary (180°)',
    defaultPanel2: 50
  },
  {
    id: 3,
    title: '🏭 Factory Roof Solar Array',
    desc: 'Panel 1 is set at 55°. Adjust Panel 2 so together they form a 90° COMPLEMENTARY corner angle for peak power generation!',
    fixedAngle: 55,
    targetGoal: 90,
    pairType: 'Complementary (90°)',
    defaultPanel2: 25
  }
];

export default function AnglePartnerMission({ onComplete }) {
  const [round, setRound] = useState(0);
  const [panel2, setPanel2] = useState(40);
  const [score, setScore] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const mission = MISSIONS[round];
  const sum = mission.fixedAngle + panel2;
  const isMatch = sum === mission.targetGoal;

  useEffect(() => {
    if (mission) {
      setPanel2(mission.defaultPanel2);
      setIsSuccess(false);
      setFeedback(null);
    }
  }, [round]);

  if (!mission) return null;

  const handleConnect = () => {
    sounds.click();
    if (isMatch) {
      sounds.correct();
      setIsSuccess(true);
      setScore(s => s + 1);
      setFeedback(`🎉 Solar Grid Powered Up! ${mission.fixedAngle}° + ${panel2}° = ${mission.targetGoal}° (${mission.pairType})! Solar output is 100%!`);
    } else {
      sounds.wrong();
      setIsSuccess(false);
      const diff = mission.targetGoal - sum;
      if (diff > 0) {
        setFeedback(`⚠️ Solar grid offline! Current total is ${sum}°, which is ${diff}° below the ${mission.targetGoal}° target. Increase Panel 2 angle!`);
      } else {
        setFeedback(`⚠️ Solar grid offline! Current total is ${sum}°, which is ${Math.abs(diff)}° above the ${mission.targetGoal}° target. Decrease Panel 2 angle!`);
      }
    }
  };

  const handleNext = () => {
    if (round + 1 >= MISSIONS.length) {
      onComplete?.(score + (isSuccess ? 1 : 0));
    } else {
      setRound(r => r + 1);
    }
  };

  const pct = Math.min(100, Math.max(0, Math.round((sum / mission.targetGoal) * 100)));

  // Angle math for roof visual (Origin at x=200, y=120)
  const rad1 = (mission.fixedAngle * Math.PI) / 180;
  const p1X = 200 - 110 * Math.cos(rad1);
  const p1Y = 120 - 110 * Math.sin(rad1);

  const rad2 = ((mission.fixedAngle + panel2) * Math.PI) / 180;
  const p2X = 200 - 110 * Math.cos(rad2);
  const p2Y = 120 - 110 * Math.sin(rad2);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', flex: 1, gap: 12 }}>
      {/* ── Top Scenario Box ── */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.04)',
        border: '1.5px solid rgba(255, 255, 255, 0.12)',
        borderRadius: 'var(--radius-lg)',
        padding: '12px 16px',
        display: 'flex',
        justify: 'space-between',
        alignItems: 'center',
        gap: 12
      }}>
        <div>
          <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--gold)', fontFamily: 'var(--font-display)', marginBottom: 3 }}>
            {mission.title}
          </div>
          <div style={{ fontSize: '0.98rem', color: 'var(--color-text-muted)', lineHeight: 1.35 }}>
            {mission.desc}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <span style={{ fontSize: '0.9rem', fontWeight: 700, padding: '4px 10px', background: 'rgba(255,193,7,0.15)', border: '1px solid rgba(255,193,7,0.3)', borderRadius: 'var(--radius-pill)', color: 'var(--gold)' }}>
            🎯 {round + 1}/{MISSIONS.length}
          </span>
          <span style={{ fontSize: '0.9rem', fontWeight: 700, padding: '4px 10px', background: 'rgba(0,230,118,0.15)', border: '1px solid rgba(0,230,118,0.3)', borderRadius: 'var(--radius-pill)', color: '#00e676' }}>
            ⭐ {score}
          </span>
        </div>
      </div>

      {/* ── Formula Cards Display Row ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 24px 1fr 24px 1fr', alignItems: 'center', gap: 6, textAlign: 'center' }}>
        <div style={{ background: 'rgba(255, 152, 0, 0.25)', border: '1.5px solid rgba(255, 183, 77, 0.4)', borderRadius: 'var(--radius-md)', padding: '10px 8px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Panel 1</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#FFB74D', fontFamily: 'var(--font-display)', marginTop: 2 }}>{mission.fixedAngle}°</div>
        </div>
        <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--color-text-muted)' }}>+</div>
        <div style={{ background: 'rgba(33, 150, 243, 0.25)', border: '1.5px solid rgba(100, 181, 246, 0.4)', borderRadius: 'var(--radius-md)', padding: '10px 8px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Panel 2</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#80D8FF', fontFamily: 'var(--font-display)', marginTop: 2 }}>{panel2}°</div>
        </div>
        <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--color-text-muted)' }}>=</div>
        <div style={{ background: isMatch ? 'rgba(0, 230, 118, 0.25)' : 'rgba(239, 83, 80, 0.25)', border: `1.5px solid ${isMatch ? '#00e676' : '#ef5350'}`, borderRadius: 'var(--radius-md)', padding: '10px 8px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total (Goal: {mission.targetGoal}°)</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: isMatch ? '#00e676' : '#FF8A80', fontFamily: 'var(--font-display)', marginTop: 2 }}>{sum}°</div>
        </div>
      </div>

      {/* ── Progress Bar ── */}
      <div style={{ background: 'rgba(0,0,0,0.25)', borderRadius: 'var(--radius-md)', padding: '10px 14px', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: 6 }}>
          <span>Solar Power Progress</span>
          <span style={{ color: isMatch ? '#00e676' : 'var(--gold)' }}>{sum}° / {mission.targetGoal}° target</span>
        </div>
        <div style={{ height: 14, background: 'rgba(255,255,255,0.1)', borderRadius: 7, overflow: 'hidden' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ type: 'spring', stiffness: 120 }}
            style={{
              height: '100%',
              background: isMatch ? 'linear-gradient(90deg, #00e676, #69f0ae)' : 'linear-gradient(90deg, #FF9800, #F57C00)',
              borderRadius: 7
            }}
          />
        </div>
      </div>

      {/* ── Interactive Roof & Solar SVG Canvas ── */}
      <div style={{
        background: 'radial-gradient(ellipse at top, #1a237e 0%, #0d47a1 60%, #00102a 100%)',
        border: '1.5px solid rgba(255,255,255,0.15)',
        borderRadius: 'var(--radius-lg)',
        height: 165,
        position: 'relative',
        overflow: 'hidden'
      }}>
        <svg width="100%" height="100%" viewBox="0 0 450 165">
          {/* Sun Graphic */}
          <circle cx="380" cy="35" r="22" fill="#FFD54F" stroke="#FFF" strokeWidth="2" />
          {isMatch && (
            <>
              <line x1="380" y1="5" x2="380" y2="0" stroke="#FFD54F" strokeWidth="3" />
              <line x1="380" y1="65" x2="380" y2="70" stroke="#FFD54F" strokeWidth="3" />
              <line x1="350" y1="35" x2="345" y2="35" stroke="#FFD54F" strokeWidth="3" />
              <line x1="410" y1="35" x2="415" y2="35" stroke="#FFD54F" strokeWidth="3" />
            </>
          )}

          {/* Building & Roof Structure */}
          <rect x="120" y="115" width="160" height="50" fill="#37474F" stroke="#78909C" strokeWidth="2" />
          <line x1="80" y1="120" x2="320" y2="120" stroke="#FFF" strokeWidth="3" />

          {/* Vertex Point */}
          <circle cx="200" cy="120" r="7" fill="#FFC107" stroke="#FFF" strokeWidth="2" />

          {/* Panel 1 Solar Ray (Orange) */}
          <line x1="200" y1="120" x2={p1X} y2={p1Y} stroke="#FFB74D" strokeWidth="6" strokeLinecap="round" />
          <text x={p1X - 10} y={p1Y - 8} fill="#FFB74D" fontSize="12" fontWeight="bold">Panel 1 ({mission.fixedAngle}°)</text>

          {/* Panel 2 Solar Ray (Blue) */}
          <line x1="200" y1="120" x2={p2X} y2={p2Y} stroke="#80D8FF" strokeWidth="6" strokeLinecap="round" />
          <text x={p2X + 8} y={p2Y - 8} fill="#80D8FF" fontSize="12" fontWeight="bold">Panel 2 ({panel2}°)</text>

          {/* Total Arc */}
          <text x="200" y="90" fill={isMatch ? "#00e676" : "#FFC107"} fontSize="14" fontWeight="bold" textAnchor="middle">
            {sum}° {isMatch ? '✅' : ''}
          </text>
        </svg>
      </div>

      {/* ── Stepper & Angle Selector ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 'var(--radius-md)', padding: '8px 14px' }}>
          <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#80D8FF' }}>Adjust Panel 2 Angle</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              onClick={() => { sounds.click(); setPanel2(p => Math.max(5, p - 5)); }}
              disabled={isSuccess}
              style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', fontSize: '1.4rem', cursor: 'pointer', fontWeight: 'bold' }}
            >-</button>
            <span style={{ fontSize: '1.35rem', fontWeight: 800, minWidth: 55, textAlign: 'center', color: '#FFF' }}>{panel2}°</span>
            <button
              onClick={() => { sounds.click(); setPanel2(p => Math.min(180, p + 5)); }}
              disabled={isSuccess}
              style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', fontSize: '1.4rem', cursor: 'pointer', fontWeight: 'bold' }}
            >+</button>
          </div>
        </div>

        {/* Quick Partner Options */}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
          {[
            mission.targetGoal - mission.fixedAngle,
            mission.targetGoal - mission.fixedAngle - 10,
            mission.targetGoal - mission.fixedAngle + 15,
            mission.targetGoal - mission.fixedAngle + 25
          ].filter(v => v > 0).map(val => (
            <button
              key={val}
              onClick={() => { sounds.click(); setPanel2(val); }}
              disabled={isSuccess}
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-pill)',
                border: panel2 === val ? '1.5px solid #80D8FF' : '1px solid rgba(255,255,255,0.15)',
                background: panel2 === val ? 'rgba(128, 216, 255, 0.25)' : 'rgba(255,255,255,0.06)',
                color: panel2 === val ? '#FFF' : 'var(--color-text-muted)',
                fontWeight: 700,
                fontSize: '0.88rem',
                cursor: 'pointer'
              }}
            >
              {val}°
            </button>
          ))}
        </div>
      </div>

      {/* ── Feedback Banner ── */}
      {feedback && (
        <div style={{
          padding: '10px 14px',
          borderRadius: 'var(--radius-md)',
          background: isSuccess ? 'rgba(0,230,118,0.14)' : 'rgba(255,152,0,0.14)',
          border: `1px solid ${isSuccess ? 'rgba(0,230,118,0.4)' : 'rgba(255,152,0,0.4)'}`,
          color: '#FFF',
          fontSize: '0.98rem',
          fontWeight: 600,
          textAlign: 'center'
        }}>
          {feedback}
        </div>
      )}

      {/* ── Bottom Action Button ── */}
      <div style={{ marginTop: 'auto', paddingTop: 6, display: 'flex', gap: 10 }}>
        {!isSuccess ? (
          <Button variant="primary" size="lg" onClick={handleConnect} style={{ flex: 1, fontSize: '1.1rem' }}>
            ☀️ Connect Solar Roof Grid
          </Button>
        ) : (
          <Button variant="primary" size="lg" onClick={handleNext} style={{ flex: 1, fontSize: '1.1rem' }}>
            {round + 1 >= MISSIONS.length ? 'Finish Station C ⭐' : 'Next Mission →'}
          </Button>
        )}
      </div>
    </div>
  );
}
