// src/features/wonder/WonderPhase.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { FloatingSymbols } from '../../components/shared/FloatingSymbols.jsx';
import { WONDER_QUESTIONS, WONDER_REACTIONS } from './wonder.constants.js';
import { wonderHookNarration } from '../../utils/narration.js';
import { playClickSound } from '../../utils/audio.js';

export default function WonderPhase({ onComplete, playNarration, stop, audioEnabled = true }) {
  const [reaction, setReaction] = useState(null);
  const [qIndex, setQIndex] = useState(() => Math.floor(Math.random() * WONDER_QUESTIONS.length));

  const wonder = useMemo(() => WONDER_QUESTIONS[qIndex], [qIndex]);

  useEffect(() => {
    if (audioEnabled) {
      const segs = wonderHookNarration(wonder);
      if (segs.length > 0) playNarration?.(segs);
    }
    return () => stop?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wonder, audioEnabled]);

  const handleListen = () => {
    playClickSound();
    const segs = wonderHookNarration(wonder);
    if (segs.length > 0) playNarration?.(segs);
  };

  const handleNextMystery = () => {
    playClickSound();
    stop?.();
    setReaction(null);
    setQIndex((prev) => (prev + 1) % WONDER_QUESTIONS.length);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      <div className="w-full max-w-3xl glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-4 sm:py-5 px-4 sm:px-7 border-2 border-purple-400/40 rounded-3xl shadow-2xl bg-[#160b38]/95 max-h-[calc(100dvh-var(--header-h,56px)-16px)] overflow-y-auto overflow-x-hidden justify-between gap-2.5">
        {/* Glowing Phase Band */}
        <div className="phase-band phase-band--wonder shrink-0" />

        <div className="flex items-center justify-between w-full shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl">🤔</span>
            <span className="text-purple-300 font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase">
              Phase 1: Wonder &amp; Curiosity
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleListen}
              className="text-xs font-bold bg-purple-900/70 hover:bg-purple-800 border border-purple-400/40 text-purple-100 px-3 py-1 rounded-full cursor-pointer transition"
              title="Hear Alice narrate this wonder question"
            >
              🔊 Listen
            </button>
            <button
              onClick={handleNextMystery}
              className="text-xs font-bold bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 px-3 py-1 rounded-full cursor-pointer transition"
              title="See another curiosity mystery"
            >
              🔄 Another Question
            </button>
          </div>
        </div>

        {/* Question Card */}
        <div className="w-full bg-[#1e143c]/90 border border-purple-400/30 rounded-2xl p-4 sm:p-5 flex flex-col items-center shadow-xl shrink-0">
          <div className="text-4xl sm:text-5xl mb-2">{wonder.emoji}</div>
          <h2 className="font-display font-black text-lg sm:text-xl md:text-2xl text-purple-100 leading-snug max-w-2xl mb-2">
            {wonder.question}
          </h2>
          <p className="text-amber-300 text-xs sm:text-sm font-bold italic max-w-xl leading-relaxed">
            {wonder.subtext}
          </p>

          {/* Student Curiosity Reaction Pills */}
          <div className="grid grid-cols-3 gap-2.5 w-full max-w-md mt-3.5" role="group" aria-label="Your reaction">
            {WONDER_REACTIONS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  playClickSound();
                  setReaction(r.id);
                }}
                aria-pressed={reaction === r.id}
                className={`flex flex-col items-center gap-1 py-2.5 px-2 rounded-xl border-2 transition cursor-pointer font-display ${
                  reaction === r.id
                    ? 'border-amber-400 bg-amber-400/20 text-amber-200 shadow-[0_0_16px_rgba(250,204,21,0.35)] scale-[1.02]'
                    : 'border-white/15 bg-white/5 text-slate-200 hover:border-amber-400/50'
                }`}
              >
                <span className="text-xl sm:text-2xl">{r.icon}</span>
                <span className="text-xs font-extrabold">{r.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Mascot Thinking Bubble */}
        <div className="flex items-center gap-3 bg-[#14082c]/90 border border-purple-500/40 rounded-2xl px-4 py-2 shrink-0 max-w-xl shadow-md">
          <div className="w-9 h-9 rounded-xl bg-purple-500/30 text-purple-200 flex items-center justify-center font-bold text-lg shrink-0">
            🦉
          </div>
          <p className="text-slate-100 text-xs sm:text-sm font-bold text-left leading-snug">
            "Hmm, I wonder… what do you think? Let's investigate with Aria &amp; Kabir!"
          </p>
        </div>

        <button
          onClick={() => {
            playClickSound();
            stop?.();
            onComplete?.();
          }}
          className="btn-gold text-sm sm:text-base font-black px-8 py-2.5 rounded-full flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 transition shrink-0"
        >
          <span>Discover the Shape Code (3 Sections)</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
