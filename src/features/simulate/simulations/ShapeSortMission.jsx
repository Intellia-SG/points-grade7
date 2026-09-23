// src/features/simulate/simulations/ShapeSortMission.jsx
// 🌉 Station A: Bridge Mission — Real-world cable & line segment span simulation
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import HintBubble from '../../../components/HintBubble.jsx';
import { sounds } from '../../../utils/audio.js';

const MISSIONS = [
  {
    id: 1,
    title: '🌉 Suspension Bridge Rescue',
    desc: 'Engineer Aria is designing a suspension bridge! Set Segment 1 and Segment 2 cable lengths to equal the target 24m deck span.',
    target: 24,
    fixedSeg: null,
    defaultVal1: 8,
    defaultVal2: 10,
    unit: 'm'
  },
  {
    id: 2,
    title: '🪁 High-Flyer Kite String Span',
    desc: 'Leo is tying two straight string segments together for a high-flying kite. Adjust both segments to reach exactly 30m total string length.',
    target: 30,
    defaultVal1: 12,
    defaultVal2: 12,
    unit: 'm'
  },
  {
    id: 3,
    title: '🛣️ Highway Barrier Segment Grid',
    desc: 'Connect two steel barrier line segments along the highway to span exactly 40m without leaving any dangerous gap!',
    target: 40,
    defaultVal1: 15,
    defaultVal2: 15,
    unit: 'm'
  }
];

export default function ShapeSortMission({ onComplete }) {
  const [round, setRound] = useState(0);
  const [seg1, setSeg1] = useState(8);
  const [seg2, setSeg2] = useState(10);
  const [score, setScore] = useState(0);
  const [tested, setTested] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const mission = MISSIONS[round];
  const totalSpan = seg1 + seg2;
  const isMatch = totalSpan === mission.target;

  useEffect(() => {
    if (mission) {
      setSeg1(mission.defaultVal1);
      setSeg2(mission.defaultVal2);
      setTested(false);
      setIsSuccess(false);
      setFeedback(null);
    }
  }, [round]);

  if (!mission) return null;

  const handleTest = () => {
    sounds.click();
    setTested(true);
    if (isMatch) {
      sounds.correct();
      setIsSuccess(true);
      setScore(s => s + 1);
      setFeedback(`🎉 Perfect span! ${seg1}${mission.unit} + ${seg2}${mission.unit} = ${mission.target}${mission.unit}! The bridge is rock solid!`);
    } else {
      sounds.wrong();
      setIsSuccess(false);
      const diff = mission.target - totalSpan;
      if (diff > 0) {
        setFeedback(`⚠️ Total span is ${totalSpan}${mission.unit}, which is ${diff}${mission.unit} short of the ${mission.target}${mission.unit} target! Increase the segment lengths.`);
      } else {
        setFeedback(`⚠️ Total span is ${totalSpan}${mission.unit}, which is ${Math.abs(diff)}${mission.unit} over the ${mission.target}${mission.unit} target! Decrease segment lengths.`);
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

  const pct = Math.min(100, Math.max(0, Math.round((totalSpan / mission.target) * 100)));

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
        <div style={{ background: 'rgba(103, 58, 183, 0.25)', border: '1.5px solid rgba(149, 117, 205, 0.4)', borderRadius: 'var(--radius-md)', padding: '10px 8px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Segment 1</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#B388FF', fontFamily: 'var(--font-display)', marginTop: 2 }}>{seg1} {mission.unit}</div>
        </div>
        <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--color-text-muted)' }}>+</div>
        <div style={{ background: 'rgba(33, 150, 243, 0.25)', border: '1.5px solid rgba(100, 181, 246, 0.4)', borderRadius: 'var(--radius-md)', padding: '10px 8px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Segment 2</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#80D8FF', fontFamily: 'var(--font-display)', marginTop: 2 }}>{seg2} {mission.unit}</div>
        </div>
        <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--color-text-muted)' }}>=</div>
        <div style={{ background: isMatch ? 'rgba(0, 230, 118, 0.25)' : 'rgba(255, 152, 0, 0.25)', border: `1.5px solid ${isMatch ? '#00e676' : '#ffb74d'}`, borderRadius: 'var(--radius-md)', padding: '10px 8px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Span (Goal: {mission.target}{mission.unit})</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: isMatch ? '#00e676' : '#FFD54F', fontFamily: 'var(--font-display)', marginTop: 2 }}>{totalSpan} {mission.unit}</div>
        </div>
      </div>

      {/* ── Progress Bar ── */}
      <div style={{ background: 'rgba(0,0,0,0.25)', borderRadius: 'var(--radius-md)', padding: '10px 14px', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: 6 }}>
          <span>Span Progress</span>
          <span style={{ color: isMatch ? '#00e676' : 'var(--gold)' }}>{totalSpan} / {mission.target} {mission.unit} target</span>
        </div>
        <div style={{ height: 14, background: 'rgba(255,255,255,0.1)', borderRadius: 7, overflow: 'hidden' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ type: 'spring', stiffness: 120 }}
            style={{
              height: '100%',
              background: isMatch ? 'linear-gradient(90deg, #00e676, #69f0ae)' : 'linear-gradient(90deg, #FFC107, #FF9800)',
              borderRadius: 7
            }}
          />
        </div>
      </div>

      {/* ── Interactive Live Canvas (Bridge Graphic) ── */}
      <div style={{
        background: 'radial-gradient(ellipse at bottom, #1a237e 0%, #0d47a1 50%, #00102a 100%)',
        border: '1.5px solid rgba(255,255,255,0.15)',
        borderRadius: 'var(--radius-lg)',
        height: 160,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justify: 'center'
      }}>
        <svg width="100%" height="100%" viewBox="0 0 500 160">
          {/* Water */}
          <rect x="0" y="120" width="500" height="40" fill="#0d47a1" opacity="0.6" />
          <path d="M0 135 Q 125 125 250 135 T 500 135 L 500 160 L 0 160 Z" fill="#1565c0" opacity="0.4" />

          {/* Left & Right Bridge Towers */}
          <rect x="50" y="30" width="20" height="90" fill="#424242" rx="3" />
          <rect x="430" y="30" width="20" height="90" fill="#424242" rx="3" />
          <line x1="60" y1="30" x2="60" y2="120" stroke="#757575" strokeWidth="2" />
          <line x1="440" y1="30" x2="440" y2="120" stroke="#757575" strokeWidth="2" />

          {/* Bridge Deck Line Segment */}
          <line x1="40" y1="110" x2="460" y2="110" stroke="#bdbdbd" strokeWidth="6" strokeLinecap="round" />

          {/* Anchor Points */}
          <circle cx="60" cy="110" r="7" fill="#FFC107" stroke="#FFF" strokeWidth="2" />
          <text x="60" y="130" fill="#FFC107" fontSize="12" fontWeight="bold" textAnchor="middle">Point A</text>

          {/* Mid point determined by seg1 ratio */}
          {(() => {
            const midX = 60 + Math.min(380, (seg1 / mission.target) * 380);
            return (
              <>
                {/* Cable Segment 1 (Purple) */}
                <line x1="60" y1="35" x2={midX} y2="110" stroke="#B388FF" strokeWidth="4" strokeDasharray={isMatch ? "none" : "4"} />
                <line x1="60" y1="110" x2={midX} y2="110" stroke="#B388FF" strokeWidth="6" />

                {/* Point B */}
                <circle cx={midX} cy="110" r="7" fill="#80D8FF" stroke="#FFF" strokeWidth="2" />
                <text x={midX} y="130" fill="#80D8FF" fontSize="12" fontWeight="bold" textAnchor="middle">Point B</text>

                {/* Cable Segment 2 (Blue) */}
                <line x1="440" y1="35" x2={midX} y2="110" stroke="#80D8FF" strokeWidth="4" strokeDasharray={isMatch ? "none" : "4"} />
                <line x1={midX} y1="110" x2="440" y2="110" stroke="#80D8FF" strokeWidth="6" />

                {/* Point C */}
                <circle cx="440" cy="110" r="7" fill="#FFC107" stroke="#FFF" strokeWidth="2" />
                <text x="440" y="130" fill="#FFC107" fontSize="12" fontWeight="bold" textAnchor="middle">Point C</text>
              </>
            );
          })()}
        </svg>
      </div>

      {/* ── Interactive Stepper Controls ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {/* Stepper 1 */}
        <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 'var(--radius-md)', padding: '8px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#B388FF' }}>Segment 1</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              onClick={() => { sounds.click(); setSeg1(s => Math.max(1, s - 1)); setTested(false); }}
              disabled={isSuccess}
              style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', fontSize: '1.4rem', cursor: 'pointer', fontWeight: 'bold' }}
            >-</button>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, minWidth: 40, textAlign: 'center', color: '#FFF' }}>{seg1}{mission.unit}</span>
            <button
              onClick={() => { sounds.click(); setSeg1(s => Math.min(mission.target, s + 1)); setTested(false); }}
              disabled={isSuccess}
              style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', fontSize: '1.4rem', cursor: 'pointer', fontWeight: 'bold' }}
            >+</button>
          </div>
        </div>

        {/* Stepper 2 */}
        <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 'var(--radius-md)', padding: '8px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#80D8FF' }}>Segment 2</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              onClick={() => { sounds.click(); setSeg2(s => Math.max(1, s - 1)); setTested(false); }}
              disabled={isSuccess}
              style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', fontSize: '1.4rem', cursor: 'pointer', fontWeight: 'bold' }}
            >-</button>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, minWidth: 40, textAlign: 'center', color: '#FFF' }}>{seg2}{mission.unit}</span>
            <button
              onClick={() => { sounds.click(); setSeg2(s => Math.min(mission.target, s + 1)); setTested(false); }}
              disabled={isSuccess}
              style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', fontSize: '1.4rem', cursor: 'pointer', fontWeight: 'bold' }}
            >+</button>
          </div>
        </div>
      </div>

      {/* ── Feedback banner ── */}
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
          <Button variant="primary" size="lg" onClick={handleTest} style={{ flex: 1, fontSize: '1.1rem' }}>
            🌉 Test Bridge Cable Span
          </Button>
        ) : (
          <Button variant="primary" size="lg" onClick={handleNext} style={{ flex: 1, fontSize: '1.1rem' }}>
            {round + 1 >= MISSIONS.length ? 'Finish Station A ⭐' : 'Next Mission →'}
          </Button>
        )}
      </div>
    </div>
  );
}
