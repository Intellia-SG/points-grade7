// src/features/story/StoryPhase.jsx
// Matches the reference zip's 2-column cosmic glass card layout with strictly 3 sections (A, B, C).
import React, { useState, useEffect } from 'react';
import { FloatingSymbols } from '../../components/shared/FloatingSymbols.jsx';
import { STORY_SLIDES } from './storyScripts/slides.js';
import { storySectionNarration } from '../../utils/narration.js';
import { playClickSound } from '../../utils/audio.js';

export default function StoryPhase({
  onComplete,
  playNarration,
  stop,
  audioEnabled = true,
  onSlideChange,
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [imageError, setImageError] = useState(false);
  const slide = STORY_SLIDES[slideIdx];
  const total = STORY_SLIDES.length;

  useEffect(() => {
    onSlideChange?.(slideIdx + 1, total);
    setImageError(false);
  }, [slideIdx, total, onSlideChange]);

  useEffect(() => {
    if (audioEnabled) {
      const segs = storySectionNarration(slideIdx);
      if (segs.length) playNarration?.(segs);
    }
    return () => stop?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slideIdx, audioEnabled]);

  const goTo = (idx) => {
    playClickSound();
    stop?.();
    setSlideIdx(idx);
  };

  const goNext = () => {
    playClickSound();
    if (slideIdx < total - 1) {
      stop?.();
      setSlideIdx((i) => i + 1);
    } else {
      stop?.();
      onComplete?.();
    }
  };

  const goPrev = () => {
    if (slideIdx > 0) {
      playClickSound();
      stop?.();
      setSlideIdx((i) => i - 1);
    }
  };

  const handleReplay = () => {
    playClickSound();
    const segs = storySectionNarration(slideIdx);
    if (segs.length) playNarration?.(segs);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      {/* Main Story Glass Card — scroll-free layout matching reference zip */}
      <div className="w-full max-w-5xl max-h-[calc(100dvh-var(--header-h,56px)-18px)] h-full bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-5 shadow-2xl backdrop-blur-md flex flex-col justify-between fade-in-up z-20 my-auto overflow-hidden">
        {/* Top Header Row: Section A/B/C Counter & Tabs */}
        <div className="w-full flex items-center justify-between border-b border-white/15 pb-2.5 shrink-0 gap-2 flex-wrap">
          <div className="flex items-center gap-2.5">
            <span className="text-amber-400 text-xs sm:text-sm font-black uppercase tracking-wider bg-amber-400/15 border border-amber-400/40 px-3 py-0.5 rounded-full">
              Section {slide.section} ({slide.panel} of {total})
            </span>
            <span className="text-purple-300 text-xs sm:text-sm font-extrabold hidden sm:inline">
              Geometry Detectives Academy
            </span>
          </div>

          <div className="flex items-center gap-2">
            {STORY_SLIDES.map((s, i) => (
              <button
                key={s.section}
                onClick={() => goTo(i)}
                className={`px-3 py-1 rounded-full text-xs font-display font-black transition-all cursor-pointer border ${
                  i === slideIdx
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-[0_0_12px_rgba(250,204,21,0.6)]'
                    : 'bg-white/10 text-slate-300 border-white/15 hover:bg-white/20'
                }`}
                title={`Go to Section ${s.section}`}
              >
                {s.section}
              </button>
            ))}
            <button
              onClick={handleReplay}
              title="Replay Alice narration"
              className="px-2.5 py-1 rounded-full text-xs font-bold bg-purple-900/70 hover:bg-purple-800 border border-purple-400/40 text-purple-100 cursor-pointer"
            >
              🔊
            </button>
          </div>
        </div>

        {/* Middle Two-Column Body Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-stretch flex-1 min-h-0 py-2.5 overflow-hidden">
          {/* Left Column: High-Quality Illustration + Character Dialogue */}
          <div className="md:col-span-5 flex flex-col h-full justify-center gap-3 overflow-hidden">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-white/20 w-full aspect-video bg-[#0d0724] flex items-center justify-center shrink-0">
              {!imageError ? (
                <img
                  key={slide.image}
                  src={slide.image}
                  alt={slide.imageAlt || slide.title}
                  onError={() => setImageError(true)}
                  className="w-full h-full object-fill block"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                  <span className="text-5xl mb-2">🦉</span>
                  <span className="font-display font-black text-lg text-amber-300">{slide.title}</span>
                </div>
              )}
            </div>

            {/* Character Dialogue Bubble */}
            <div className="w-full bg-[#1e0e45]/95 border-2 border-amber-400/50 rounded-2xl px-3.5 py-2 flex items-center gap-3 backdrop-blur-md shadow-lg shrink-0">
              <span className="text-2xl sm:text-3xl shrink-0">{slide.characterEmoji}</span>
              <div className="text-left flex-1 min-w-0">
                <span className="text-[11px] font-mono font-black text-amber-400 block tracking-wider uppercase mb-0.5">
                  {slide.character}:
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-amber-100 leading-snug block">
                  "{slide.bubble}"
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Typography & Takeaway Pill */}
          <div className="md:col-span-7 flex flex-col justify-between h-full gap-2.5 overflow-hidden">
            <div className="flex-1 flex flex-col justify-center min-h-0 overflow-y-auto pr-1">
              <span className="text-xs font-mono font-black uppercase tracking-wider text-cyan-300 mb-1">
                {slide.badge}
              </span>
              <h2 className="font-display font-black text-xl sm:text-2xl md:text-3xl text-amber-300 leading-tight mb-2.5 drop-shadow-[0_2px_12px_rgba(250,204,21,0.3)]">
                {slide.title}
              </h2>

              <p className="text-slate-100 text-sm sm:text-base md:text-[1.08rem] leading-relaxed font-bold">
                {slide.text}
              </p>
            </div>

            {/* Pull-Quote Sparkle Pill */}
            <div className="w-full bg-[#200f48]/90 border-2 border-amber-400/60 rounded-2xl px-3.5 py-2.5 text-center text-amber-300 font-display font-black text-xs sm:text-sm md:text-base flex items-center justify-center gap-2 shadow-xl shrink-0">
              <span>✨</span>
              <span className="leading-snug">{slide.highlight}</span>
              <span>✨</span>
            </div>
          </div>
        </div>

        {/* Bottom Navigation Row */}
        <div className="w-full flex items-center justify-between pt-2.5 border-t border-white/15 shrink-0">
          <button
            onClick={goPrev}
            disabled={slideIdx === 0}
            className="btn-secondary text-xs sm:text-sm font-extrabold px-5 py-2 rounded-full cursor-pointer transition disabled:opacity-30 disabled:cursor-not-allowed shadow-md"
          >
            ← Back
          </button>

          <span className="text-xs sm:text-sm font-extrabold text-slate-300 hidden sm:inline">
            Section {slide.section}: <strong className="text-white">{slide.title}</strong>
          </span>

          <button
            onClick={goNext}
            className="btn-gold font-display font-black text-xs sm:text-sm px-6 py-2 rounded-full shadow-[0_0_20px_rgba(250,204,21,0.6)] hover:scale-105 transition cursor-pointer flex items-center gap-2"
          >
            <span>{slideIdx === total - 1 ? 'Enter Simulation Lab 🧪' : `Next: Section ${STORY_SLIDES[slideIdx + 1].section}`}</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
