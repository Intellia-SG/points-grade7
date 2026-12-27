// src/features/practice/BossBattle.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QuestionCard from './QuestionCard.jsx';
import FeedbackOverlay from '../../components/FeedbackOverlay.jsx';
import { XPPopup } from '../../components/CoinCounter.jsx';
import { XP_REWARDS } from '../../config/worlds.config.js';
import { sounds, playClickSound } from '../../utils/audio.js';
import {
  bossBattleNarration,
  bossWinNarration,
  CORRECT_NARRATIONS,
  WRONG_NARRATIONS,
} from '../../utils/narration.js';

export default function BossBattle({
  questions,
  world,
  worldAccent,
  onComplete,
  onAnswerUpdate,
  playNarration,
  audioEnabled = true,
}) {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [lives, setLives] = useState(3);
  const [xp, setXp] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [won, setWon] = useState(false);
  const [lost, setLost] = useState(false);
  const [popups, setPopups] = useState([]);

  const boss = world?.boss ?? { name: 'Angle Boss', emoji: '👑', reward: 'Boss Badge 👑' };
  const question = questions[index];
  const isLast = index >= questions.length - 1;

  const handleConfirm = () => {
    if (!selected || confirmed || !question) return;
    const isCorrect = selected === question.correctAnswer;
    setConfirmed(true);
    setShowFeedback(true);

    if (isCorrect) {
      sounds.correct();
      const gained = XP_REWARDS.CORRECT;
      setXp((x) => x + gained);
      setCorrect((c) => c + 1);
      onAnswerUpdate?.({ xpDelta: gained, isCorrect: true });
      setPopups((p) => [...p, { id: Date.now(), amount: gained, x: '50%', y: '35%' }]);
      setTimeout(() => setPopups((p) => p.slice(1)), 1200);
      if (audioEnabled) playNarration?.([CORRECT_NARRATIONS[index % CORRECT_NARRATIONS.length]]);
    } else {
      sounds.wrong();
      setLives((l) => Math.max(0, l - 1));
      onAnswerUpdate?.({ xpDelta: 0, isCorrect: false });
      if (audioEnabled) playNarration?.([WRONG_NARRATIONS[index % WRONG_NARRATIONS.length]]);
    }
  };

  // NOTE: `lives` was already decremented inside handleConfirm when wrong — do NOT subtract again!
  const handleDismiss = () => {
    setShowFeedback(false);
    const isCorrect = selected === question?.correctAnswer;

    if (!isCorrect && lives <= 0) {
      setLost(true);
      return;
    }

    if (isLast) {
      if (correct >= Math.ceil(questions.length * 0.6)) {
        sounds.badge();
        setWon(true);
        if (audioEnabled) playNarration?.(bossWinNarration());
        onAnswerUpdate?.({ xpDelta: XP_REWARDS.BOSS_WIN, bossWon: true });
        onComplete?.({
          xp: xp + XP_REWARDS.BOSS_WIN,
          correct,
          total: questions.length,
          boss: true,
          lost: false,
        });
      } else {
        setLost(true);
      }
      return;
    }

    setIndex((i) => i + 1);
    setSelected(null);
    setConfirmed(false);
  };

  if (!started) {
    return (
      <div className="w-full max-w-lg mx-auto bg-[#200b3b]/95 border-2 border-rose-500/60 rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center my-auto">
        <motion.div
          className="text-5xl mb-2"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
        >
          {boss.emoji}
        </motion.div>
        <span className="bg-rose-950/80 border border-rose-400/50 text-rose-300 text-xs font-bold px-3 py-0.5 rounded-full mb-1.5 uppercase">
          👑 Boss Battle Challenge
        </span>
        <h2 className="font-display font-black text-2xl text-white mb-2">{boss.name}</h2>
        <p className="text-slate-200 text-sm font-semibold mb-4">
          Answer {questions.length} geometry questions with 3 detective lives ❤️❤️❤️ to win{' '}
          <span className="text-amber-300 font-bold">{boss.reward}</span>!
        </p>
        <div className="w-full bg-amber-950/40 border border-amber-400/40 rounded-2xl p-3 text-xs sm:text-sm font-bold text-amber-200 mb-5">
          🔑 Acute &lt; 90° · Right = 90° · Obtuse: 90°–180° · Straight = 180° · Reflex &gt; 180°
        </div>
        <button
          onClick={() => {
            playClickSound();
            if (audioEnabled) playNarration?.(bossBattleNarration());
            setStarted(true);
          }}
          className="btn-gold text-sm sm:text-base font-black px-8 py-3 rounded-full cursor-pointer shadow-lg hover:scale-105 transition"
        >
          Begin Boss Battle! ⚔️
        </button>
      </div>
    );
  }

  if (won) {
    return (
      <div className="w-full max-w-md mx-auto bg-[#180c3c]/95 border-2 border-amber-400/60 rounded-3xl p-6 text-center my-auto">
        <div className="text-5xl mb-2">🏆</div>
        <h2 className="font-display font-black text-2xl text-amber-300 mb-1">Boss Defeated!</h2>
        <p className="text-sm text-slate-200 mb-2">Earned: {boss.reward}</p>
        <p className="text-amber-300 font-black">+{XP_REWARDS.BOSS_WIN} XP Bonus!</p>
      </div>
    );
  }

  if (lost) {
    return (
      <div className="w-full max-w-md mx-auto bg-[#250b24]/95 border-2 border-rose-400/60 rounded-3xl p-6 text-center my-auto">
        <div className="text-5xl mb-2">💔</div>
        <h3 className="font-display font-black text-xl text-rose-300 mb-2">Out of Lives!</h3>
        <p className="text-slate-200 text-sm mb-4">
          You answered {correct} / {questions.length} correctly. Regroup and challenge {boss.name} again!
        </p>
        <button
          onClick={() => onComplete?.({ xp, correct, total: questions.length, boss: true, lost: true })}
          className="btn-gold text-sm font-black px-6 py-2 rounded-full cursor-pointer"
        >
          View Summary →
        </button>
      </div>
    );
  }

  if (!question) return null;

  return (
    <div className="w-full max-w-2xl flex flex-col gap-2.5 mx-auto">
      {/* HUD */}
      <div className="flex items-center justify-center gap-2.5 flex-wrap shrink-0">
        <span className="bg-rose-950/70 border border-rose-400/40 rounded-full px-3 py-1 text-xs font-black text-rose-200">
          {'❤️'.repeat(lives)}{'🖤'.repeat(3 - lives)}
        </span>
        <span className="bg-[#14082c]/90 border border-amber-400/40 rounded-full px-3 py-1 text-xs font-black text-amber-300">
          ⭐ {xp} XP
        </span>
        <span className="bg-[#14082c]/90 border border-white/15 rounded-full px-3 py-1 text-xs font-black text-slate-200">
          📝 {index + 1} / {questions.length}
        </span>
      </div>

      {/* Boss HP Bar */}
      <div className="w-full shrink-0">
        <div className="flex items-center justify-between text-xs font-bold text-slate-200 mb-1">
          <span>{boss.emoji} {boss.name}</span>
          <span>HP: {questions.length - correct} / {questions.length}</span>
        </div>
        <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-rose-500 to-orange-400 transition-all duration-300"
            style={{ width: `${((questions.length - correct) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <QuestionCard
            question={question}
            selected={selected}
            confirmed={confirmed}
            onSelect={setSelected}
            showHint={false}
            worldAccent={worldAccent}
          />
        </motion.div>
      </AnimatePresence>

      {!confirmed && (
        <div className="text-center pt-1">
          <button
            onClick={handleConfirm}
            disabled={!selected}
            className="btn-gold text-sm font-black px-8 py-2.5 rounded-full cursor-pointer disabled:opacity-40"
          >
            Answer! ⚔️
          </button>
        </div>
      )}

      <FeedbackOverlay
        visible={showFeedback}
        correct={selected === question.correctAnswer}
        message={selected === question.correctAnswer ? "Direct hit! That's right!" : 'Ouch! Review the angle clue.'}
        explanation={question.explanation}
        xpGained={selected === question.correctAnswer ? XP_REWARDS.CORRECT : 0}
        onDismiss={handleDismiss}
        nextLabel={isLast || (!selected === question.correctAnswer && lives <= 0) ? 'See Outcome →' : 'Next Question →'}
        autoAdvanceMs={selected === question.correctAnswer ? 2000 : undefined}
      />

      <XPPopup popups={popups} />
    </div>
  );
}
