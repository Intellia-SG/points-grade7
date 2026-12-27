// src/features/practice/PracticePhase.jsx
// Play Phase — Strictly scroll-free 5x2 Worlds grid + active game session.
import React, { useState, useCallback } from 'react';
import GuidedPractice from './GuidedPractice.jsx';
import IndependentPractice from './IndependentPractice.jsx';
import TimedChallenge from './TimedChallenge.jsx';
import BossBattle from './BossBattle.jsx';
import BadgesModal from '../../components/BadgesModal.jsx';
import { FloatingSymbols } from '../../components/shared/FloatingSymbols.jsx';
import { WORLDS, PRACTICE_MODES, XP_REWARDS } from '../../config/worlds.config.js';
import { generateModeQuestions } from '../../core/questions/questionFactory.js';
import { calcStars } from '../../core/questions/questionBank.js';
import { playClickSound } from '../../utils/audio.js';
import { worldStartNarration } from '../../utils/narration.js';

function StarRow({ stars = 0, size = 'sm' }) {
  const cls = size === 'lg' ? 'text-2xl gap-1' : 'text-xs gap-0.5';
  return (
    <div className={`inline-flex items-center ${cls}`}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={i < stars ? 'text-amber-400' : 'text-white/20'}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function PracticePhase({
  onComplete,
  playNarration,
  stop,
  audioEnabled = true,
  xp = 0,
  streak = 0,
  badges = [],
  worldResults = Array(10).fill(null),
  onUpdateScore,
}) {
  const [selectedMode, setSelectedMode] = useState(PRACTICE_MODES[0]);
  const [activeWorld, setActiveWorld] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [lastResult, setLastResult] = useState(null);
  const [showBadgesModal, setShowBadgesModal] = useState(false);

  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);

  const startWorld = (world, mode = selectedMode) => {
    playClickSound();
    setActiveWorld(world);
    setSelectedMode(mode);
    setLastResult(null);
    setQuestions(
      generateModeQuestions(world.id, mode.questionCount, { excludeHard: mode.id === 'guided' })
    );
    if (audioEnabled && mode.id !== 'boss') {
      playNarration?.(worldStartNarration(world.name));
    }
  };

  const handleGameComplete = useCallback(
    (result) => {
      const stars = calcStars(result.correct, result.total);
      setLastResult({ ...result, stars });
      onUpdateScore?.({
        worldIdx: activeWorld?.id,
        stars,
      });
    },
    [activeWorld, onUpdateScore]
  );

  const handleExitToMap = () => {
    playClickSound();
    stop?.();
    setActiveWorld(null);
    setLastResult(null);
  };

  const renderMode = () => {
    const commonProps = {
      questions,
      worldAccent: activeWorld?.accent,
      onComplete: handleGameComplete,
      onAnswerUpdate: onUpdateScore,
      playNarration,
      audioEnabled,
    };

    switch (selectedMode.id) {
      case 'guided':
        return <GuidedPractice {...commonProps} />;
      case 'independent':
        return <IndependentPractice {...commonProps} />;
      case 'timed':
        return <TimedChallenge {...commonProps} />;
      case 'boss':
        return <BossBattle {...commonProps} world={activeWorld} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-3 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      <div className="w-full max-w-6xl max-h-[calc(100dvh-var(--header-h,56px)-14px)] h-full glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-3 px-4 sm:px-6 overflow-hidden bg-[#160b38]/95 border-2 border-purple-400/40 rounded-3xl shadow-2xl">
        <div className="phase-band phase-band--play shrink-0" />

        {/* VIEW 1: WORLD MAP + MODE TABS (Zero scrolling) */}
        {!activeWorld && (
          <div className="w-full flex flex-col items-center flex-1 min-h-0 overflow-hidden">
            <div className="w-full flex items-center justify-between mb-2 shrink-0 flex-wrap gap-2">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl sm:text-3xl">🎮</span>
                <div className="text-left">
                  <h2 className="font-display font-black text-emerald-200 text-lg sm:text-2xl leading-tight">
                    Play Geometry Worlds
                  </h2>
                  <span className="text-xs sm:text-sm font-bold text-emerald-300">
                    10 Worlds × 4 Modes · Pick any mode &amp; world to play
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => {
                    playClickSound();
                    setShowBadgesModal(true);
                  }}
                  className="bg-[#14082c]/90 border border-purple-400/40 rounded-full px-3 py-1 flex items-center gap-1.5 shadow-md cursor-pointer hover:border-amber-400 transition text-xs font-black text-white"
                >
                  <span>🎖️</span>
                  <span>{badges.length} Badges</span>
                </button>

                <div className="bg-[#14082c]/90 border border-amber-400/40 rounded-full px-3 py-1 flex items-center gap-1.5 shadow-md text-xs font-black text-amber-300">
                  <span>⭐</span>
                  <span>{totalStars} / 30</span>
                </div>

                <div className="bg-[#14082c]/90 border border-cyan-400/40 rounded-full px-3 py-1 flex items-center gap-1.5 shadow-md text-xs font-black text-cyan-200">
                  <span>✨</span>
                  <span>{xp} XP</span>
                </div>

                <button
                  onClick={() => {
                    playClickSound();
                    stop?.();
                    onComplete?.();
                  }}
                  className="btn-gold text-xs sm:text-sm font-black px-4 py-1.5 shadow-lg cursor-pointer"
                >
                  Go to Reflect 📝 →
                </button>
              </div>
            </div>

            {/* Mode Selector Tabs */}
            <div className="w-full max-w-3xl bg-[#120726]/85 border border-white/10 rounded-2xl p-1 mb-2 grid grid-cols-2 sm:grid-cols-4 gap-1.5 shrink-0">
              {PRACTICE_MODES.map((m) => {
                const isActive = selectedMode.id === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => {
                      playClickSound();
                      setSelectedMode(m);
                    }}
                    className={`py-1.5 px-2.5 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      isActive
                        ? 'bg-emerald-400 text-slate-950 shadow-md font-black'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{m.icon}</span>
                    <span className="truncate">{m.name}</span>
                  </button>
                );
              })}
            </div>

            {/* 5x2 Worlds Grid — fits cleanly inside viewport with ZERO scrolling */}
            <div className="grid grid-cols-2 sm:grid-cols-5 sm:grid-rows-2 gap-2 w-full flex-1 min-h-0 overflow-hidden p-0.5">
              {WORLDS.map((w, idx) => {
                const stars = worldResults[w.id] || 0;
                const hasPlayed = worldResults[w.id] != null;

                return (
                  <button
                    key={w.id}
                    onClick={() => startWorld(w, selectedMode)}
                    style={{ borderColor: `${w.accent}80` }}
                    className="p-2 rounded-2xl border-2 bg-[#14082c]/95 hover:scale-[1.02] cursor-pointer shadow-xl flex flex-col items-center justify-between text-center transition-all duration-200 min-h-0 overflow-hidden"
                  >
                    <div className="w-full flex items-center justify-between text-[11px] font-bold text-slate-300 shrink-0">
                      <span className="bg-white/10 px-2 py-0.5 rounded-md font-mono">W{idx + 1}</span>
                      <span style={{ color: w.accent }} className="font-extrabold">
                        {hasPlayed ? `${stars}★` : 'OPEN'}
                      </span>
                    </div>

                    <span className="text-2xl sm:text-3xl drop-shadow-md shrink-0">{w.emoji}</span>

                    <div className="w-full min-w-0">
                      <span className="font-display font-extrabold text-white text-xs sm:text-sm leading-tight truncate block">
                        {w.name}
                      </span>
                      <span className="text-[11px] text-slate-300 block truncate">
                        {w.boss.name}
                      </span>
                    </div>

                    <div className="shrink-0">
                      {hasPlayed ? (
                        <StarRow stars={stars} />
                      ) : (
                        <span className="text-emerald-400 text-xs font-bold">Play {selectedMode.icon}</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* VIEW 2: ACTIVE GAME SESSION (Zero scrolling) */}
        {activeWorld && !lastResult && (
          <div className="w-full flex flex-col items-center flex-1 min-h-0 overflow-hidden justify-between">
            <div className="w-full max-w-4xl flex items-center justify-between border-b border-white/10 pb-1.5 mb-2 shrink-0 gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleExitToMap}
                  className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full transition cursor-pointer"
                >
                  ← Worlds
                </button>
                <span className="font-display font-black text-sm sm:text-base text-white">
                  {activeWorld.emoji} {activeWorld.name}
                </span>
                <span className="text-xs font-bold text-slate-300">
                  ({selectedMode.icon} {selectedMode.name})
                </span>
              </div>

              <div className="flex items-center gap-2">
                {streak >= 2 && (
                  <span className="bg-amber-950/70 border border-amber-400/40 px-2.5 py-0.5 rounded-full text-xs font-black text-amber-300">
                    🔥 {streak}
                  </span>
                )}
                <span className="bg-purple-950/80 border border-purple-400/40 px-2.5 py-0.5 rounded-full text-xs font-black text-purple-200">
                  ✨ {xp} XP
                </span>
              </div>
            </div>

            <div className="w-full flex-1 min-h-0 flex flex-col justify-center overflow-hidden">
              {renderMode()}
            </div>
          </div>
        )}

        {/* VIEW 3: WORLD COMPLETE SUMMARY */}
        {activeWorld && lastResult && (
          <div className="w-full max-w-md my-auto bg-[#1b0f42]/95 border-2 border-amber-400/50 rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center fade-in-up">
            <div className="text-5xl mb-2">{activeWorld.emoji}</div>
            <h2 className="font-display font-black text-2xl text-amber-300 mb-1">
              {activeWorld.name} Complete!
            </h2>
            <StarRow stars={lastResult.stars} size="lg" />
            <p className="text-slate-100 text-base font-extrabold mt-2 mb-1">
              {lastResult.correct} / {lastResult.total} Correct · +{lastResult.xp} XP
            </p>
            {lastResult.boss && !lastResult.lost && (
              <p className="text-amber-300 font-display font-black text-sm mb-2">
                👑 Boss Defeated! +{XP_REWARDS.BOSS_WIN} XP Bonus!
              </p>
            )}
            <div className="flex items-center justify-center gap-2.5 flex-wrap mt-4">
              <button
                onClick={() => startWorld(activeWorld, selectedMode)}
                className="btn-secondary text-xs sm:text-sm py-2 px-4 rounded-full cursor-pointer"
              >
                🔄 Play Again
              </button>
              <button
                onClick={handleExitToMap}
                className="btn-secondary text-xs sm:text-sm py-2 px-4 rounded-full cursor-pointer"
              >
                🌍 All Worlds
              </button>
              <button
                onClick={() => {
                  playClickSound();
                  stop?.();
                  onComplete?.();
                }}
                className="btn-gold text-xs sm:text-sm py-2 px-5 rounded-full cursor-pointer"
              >
                📓 Reflect →
              </button>
            </div>
          </div>
        )}
      </div>

      {showBadgesModal && (
        <BadgesModal unlockedBadges={badges} onClose={() => setShowBadgesModal(false)} />
      )}
    </div>
  );
}
