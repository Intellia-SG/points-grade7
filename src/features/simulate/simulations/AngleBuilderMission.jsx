// src/features/simulate/simulations/AngleBuilderMission.jsx
// 🚀 Station B: Space Mission — Real-world satellite ray beam & angle simulation
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import HintBubble from '../../../components/HintBubble.jsx';
import { sounds } from '../../../utils/audio.js';

const MISSIONS = [
  {
    id: 1,
    title: '🚀 Space Station Laser Beam',
    desc: 'Aim the solar energy ray beam from Earth station at an ACUTE angle of 45° to recharge orbital Satellite Alpha!',
    targetDeg: 45,
    targetType: 'Acute Angle (< 90°)',
    defaultDeg: 20
  },
  {
    id: 2,
    title: '🛰️ Deep Space Telescope Array',
    desc: 'Rotate the optical communication ray to form a RIGHT angle of 90° to lock on deep space Station Beta!',
    targetDeg: 90,
    targetType: 'Right Angle (= 90°)',
    defaultDeg: 45
  },
  {
    id: 3,
    title: '🪐 Solar Sail Beam Alignment',
    desc: 'Adjust the solar reflector ray to an OBTUSE angle of 135° to power up the Jupiter Explorer probe!',
    targetDeg: 135,
    targetType: 'Obtuse Angle (90°–180°)',
    defaultDeg: 90
  }
];

function getAngleType(deg) {
  if (deg < 90) return 'Acute Angle';
  if (deg === 90) return 'Right Angle';
  if (deg < 180) return 'Obtuse Angle';
  if (deg === 180) return 'Straight Line';
  return 'Reflex Angle';
}

export default function AngleBuilderMission({ onComplete }) {
  const [round, setRound] = useState(0);
  const [deg, setDeg] = useState(20);
  const [score, setScore] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const mission = MISSIONS[round];
  const currentType = getAngleType(deg);
  const isMatch = deg === mission.targetDeg;

  useEffect(() => {
    if (mission) {
      setDeg(mission.defaultDeg);
      setIsSuccess(false);
      setFeedback(null);
    }
  }, [round]);

  if (!mission) return null;

  const handleFire = () => {
    sounds.click();
    if (isMatch) {
      sounds.correct();
      setIsSuccess(true);
      setScore(s => s + 1);
      setFeedback(`🎉 Direct hit! Fired energy ray at ${deg}° (${currentType}). Satellite powered up 100%!`);
    } else {
      sounds.wrong();
      setIsSuccess(false);
      const diff = mission.targetDeg - deg;
      if (diff > 0) {
        setFeedback(`⚠️ Beam missed! Current angle is ${deg}° (${currentType}), which is ${diff}° below the ${mission.targetDeg}° target. Increase the ray angle!`);
      } else {
        setFeedback(`⚠️ Beam missed! Current angle is ${deg}° (${currentType}), which is ${Math.abs(diff)}° above the ${mission.targetDeg}° target. Decrease the ray angle!`);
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

  const pct = Math.min(100, Math.max(0, Math.round((deg / mission.targetDeg) * 100)));

  // SVG Ray coordinates math (origin at x=80, y=130)
  const rad = (deg * Math.PI) / 180;
  const rayLength = 160;
  const rayX = 80 + rayLength * Math.cos(rad);
  const rayY = 130 - rayLength * Math.sin(rad);

  // Target satellite coords
  const targetRad = (mission.targetDeg * Math.PI) / 180;
  const targetX = 80 + rayLength * Math.cos(targetRad);
  const targetY = 130 - rayLength * Math.sin(targetRad);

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

      {/* ── Live Math Formula Display Row ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, textAlign: 'center' }}>
        <div style={{ background: 'rgba(33, 150, 243, 0.25)', border: '1.5px solid rgba(100, 181, 246, 0.4)', borderRadius: 'var(--radius-md)', padding: '10px 8px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Ray Origin</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#80D8FF', fontFamily: 'var(--font-display)', marginTop: 2 }}>🌍 Earth Station</div>
        </div>
        <div style={{ background: 'rgba(156, 39, 176, 0.25)', border: '1.5px solid rgba(206, 147, 216, 0.4)', borderRadius: 'var(--radius-md)', padding: '10px 8px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Ray Angle</div>
          <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#EA80FC', fontFamily: 'var(--font-display)', marginTop: 2 }}>{deg}°</div>
        </div>
        <div style={{ background: isMatch ? 'rgba(0, 230, 118, 0.25)' : 'rgba(255, 193, 7, 0.25)', border: `1.5px solid ${isMatch ? '#00e676' : '#FFC107'}`, borderRadius: 'var(--radius-md)', padding: '10px 8px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Type (Goal: {mission.targetDeg}°)</div>
          <div style={{ fontSize: '1.15rem', fontWeight: 800, color: isMatch ? '#00e676' : '#FFD54F', fontFamily: 'var(--font-display)', marginTop: 2 }}>{currentType}</div>
        </div>
      </div>

      {/* ── Progress Bar ── */}
      <div style={{ background: 'rgba(0,0,0,0.25)', borderRadius: 'var(--radius-md)', padding: '10px 14px', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: 6 }}>
          <span>Beam Alignment Progress</span>
          <span style={{ color: isMatch ? '#00e676' : 'var(--gold)' }}>{deg}° / {mission.targetDeg}° target</span>
        </div>
        <div style={{ height: 14, background: 'rgba(255,255,255,0.1)', borderRadius: 7, overflow: 'hidden' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ type: 'spring', stiffness: 120 }}
            style={{
              height: '100%',
              background: isMatch ? 'linear-gradient(90deg, #00e676, #69f0ae)' : 'linear-gradient(90deg, #9C27B0, #E040FB)',
              borderRadius: 7
            }}
          />
        </div>
      </div>

      {/* ── Interactive Space SVG Canvas ── */}
      <div style={{
        background: 'radial-gradient(ellipse at bottom left, #12005e 0%, #04001c 70%, #000000 100%)',
        border: '1.5px solid rgba(255,255,255,0.15)',
        borderRadius: 'var(--radius-lg)',
        height: 165,
        position: 'relative',
        overflow: 'hidden'
      }}>
        <svg width="100%" height="100%" viewBox="0 0 450 165">
          {/* Background Stars */}
          <circle cx="50" cy="30" r="1.5" fill="#FFF" opacity="0.8" />
          <circle cx="180" cy="20" r="1" fill="#FFF" opacity="0.6" />
          <circle cx="320" cy="40" r="2" fill="#FFD54F" opacity="0.9" />
          <circle cx="400" cy="70" r="1.5" fill="#FFF" opacity="0.7" />

          {/* Earth Base Ray Origin (Point) */}
          <circle cx="80" cy="130" r="12" fill="#2196F3" stroke="#90CAF9" strokeWidth="3" />
          <text x="80" y="152" fill="#90CAF9" fontSize="11" fontWeight="bold" textAnchor="middle">Origin (Earth)</text>

          {/* Reference Horizontal Base Line */}
          <line x1="80" y1="130" x2="380" y2="130" stroke="rgba(255,255,255,0.25)" strokeWidth="2" strokeDasharray="4" />

          {/* Target Satellite Node */}
          <circle cx={targetX} cy={targetY} r="14" fill={isMatch ? "#00e676" : "#FFC107"} stroke="#FFF" strokeWidth="2" />
          <text x={targetX} y={targetY - 18} fill={isMatch ? "#00e676" : "#FFC107"} fontSize="12" fontWeight="bold" textAnchor="middle">
            🛰️ Target ({mission.targetDeg}°)
          </text>

          {/* Aimed Energy Ray Beam */}
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill={isMatch ? "#00e676" : "#E040FB"} />
            </marker>
          </defs>
          <line
            x1="80"
            y1="130"
            x2={rayX}
            y2={rayY}
            stroke={isMatch ? "#00e676" : "#E040FB"}
            strokeWidth="5"
            markerEnd="url(#arrow)"
          />

          {/* Angle Arc Indicator */}
          <path
            d={`M ${80 + 35} 130 A 35 35 0 0 0 ${80 + 35 * Math.cos(rad)} ${130 - 35 * Math.sin(rad)}`}
            fill="none"
            stroke="#FFD54F"
            strokeWidth="2"
          />
          <text x="125" y="120" fill="#FFD54F" fontSize="12" fontWeight="bold">{deg}°</text>
        </svg>
      </div>

      {/* ── Steppers & Preset Angle Buttons ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 'var(--radius-md)', padding: '8px 14px' }}>
          <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--gold)' }}>Adjust Laser Ray Angle</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              onClick={() => { sounds.click(); setDeg(d => Math.max(5, d - 5)); }}
              disabled={isSuccess}
              style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', fontSize: '1.4rem', cursor: 'pointer', fontWeight: 'bold' }}
            >-</button>
            <span style={{ fontSize: '1.35rem', fontWeight: 800, minWidth: 55, textAlign: 'center', color: '#FFF' }}>{deg}°</span>
            <button
              onClick={() => { sounds.click(); setDeg(d => Math.min(180, d + 5)); }}
              disabled={isSuccess}
              style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', fontSize: '1.4rem', cursor: 'pointer', fontWeight: 'bold' }}
            >+</button>
          </div>
        </div>

        {/* Preset Angle Quick Chips */}
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
          {[30, 45, 60, 90, 120, 135, 180].map(val => (
            <button
              key={val}
              onClick={() => { sounds.click(); setDeg(val); }}
              disabled={isSuccess}
              style={{
                padding: '6px 12px',
                borderRadius: 'var(--radius-pill)',
                border: deg === val ? '1.5px solid #E040FB' : '1px solid rgba(255,255,255,0.15)',
                background: deg === val ? 'rgba(224, 64, 251, 0.25)' : 'rgba(255,255,255,0.06)',
                color: deg === val ? '#FFF' : 'var(--color-text-muted)',
                fontWeight: 700,
                fontSize: '0.85rem',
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
          <Button variant="primary" size="lg" onClick={handleFire} style={{ flex: 1, fontSize: '1.1rem' }}>
            🚀 Fire Laser Energy Beam
          </Button>
        ) : (
          <Button variant="primary" size="lg" onClick={handleNext} style={{ flex: 1, fontSize: '1.1rem' }}>
            {round + 1 >= MISSIONS.length ? 'Finish Station B ⭐' : 'Next Mission →'}
          </Button>
        )}
      </div>
    </div>
  );
}
