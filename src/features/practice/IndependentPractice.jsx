// src/features/practice/IndependentPractice.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QuestionCard from './QuestionCard.jsx';
import FeedbackOverlay from '../../components/FeedbackOverlay.jsx';
import { XPPopup } from '../../components/CoinCounter.jsx';
import { XP_REWARDS } from '../../config/worlds.config.js';
import { sounds } from '../../utils/audio.js';
import { CORRECT_NARRATIONS, WRONG_NARRATIONS } from '../../utils/narration.js';

export default function IndependentPractice({
  questions,
  worldAccent,
  onComplete,
  onAnswerUpdate,
  playNarration,
  audioEnabled = true,
}) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [xp, setXp] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lives, setLives] = useState(3);
  const [showFeedback, setShowFeedback] = useState(false);
  const [popups, setPopups] = useState([]);

  const question = questions[index];
  const isLast = index >= questions.length - 1;

  const handleConfirm = () => {
    if (!selected || confirmed || !question) return;
    const isCorrect = selected === question.correctAnswer;
    setConfirmed(true);
    setShowFeedback(true);

    if (isCorrect) {
      sounds.correct();
      const newStreak = streak + 1;
      setStreak(newStreak);
      const gained = newStreak >= 5 ? XP_REWARDS.STREAK_BONUS : XP_REWARDS.CORRECT;
      setXp((x) => x + gained);
      setCorrect((c) => c + 1);
      onAnswerUpdate?.({ xpDelta: gained, isCorrect: true });
      setPopups((p) => [...p, { id: Date.now(), amount: gained, x: '50%', y: '35%' }]);
      setTimeout(() => setPopups((p) => p.slice(1)), 1200);
      if (audioEnabled) {
        playNarration?.([CORRECT_NARRATIONS[index % CORRECT_NARRATIONS.length]]);
      }
    } else {
      sounds.wrong();
      setStreak(0);
      setLives((l) => Math.max(0, l - 1));
      onAnswerUpdate?.({ xpDelta: 0, isCorrect: false });
      if (audioEnabled) {
        playNarration?.([WRONG_NARRATIONS[index % WRONG_NARRATIONS.length]]);
      }
    }
  };

  const handleDismiss = () => {
    setShowFeedback(false);
    if (isLast || lives <= 0) {
      onComplete?.({ xp, correct, total: questions.length, streak, outOfLives: lives <= 0 });
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
      setConfirmed(false);
    }
  };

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
        {streak >= 2 && (
          <span className="bg-amber-950/70 border border-amber-400/40 rounded-full px-3 py-1 text-xs font-black text-amber-300">
            🔥 {streak} Streak
          </span>
        )}
        <span className="bg-[#14082c]/90 border border-white/15 rounded-full px-3 py-1 text-xs font-black text-slate-200">
          📝 {index + 1} / {questions.length}
        </span>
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
            Check Answer ✓
          </button>
        </div>
      )}

      <FeedbackOverlay
        visible={showFeedback}
        correct={selected === question.correctAnswer}
        message={selected === question.correctAnswer ? 'Brilliant! Keep going!' : 'Almost! Check the angle or figure rule.'}
        explanation={question.explanation}
        xpGained={selected === question.correctAnswer ? (streak >= 5 ? XP_REWARDS.STREAK_BONUS : XP_REWARDS.CORRECT) : 0}
        onDismiss={handleDismiss}
        nextLabel={isLast || lives <= 0 ? 'See Results →' : 'Next Question →'}
        autoAdvanceMs={selected === question.correctAnswer ? 2000 : undefined}
      />

      <XPPopup popups={popups} />
    </div>
  );
}
