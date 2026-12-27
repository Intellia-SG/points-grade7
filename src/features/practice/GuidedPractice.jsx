// src/features/practice/GuidedPractice.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QuestionCard from './QuestionCard.jsx';
import FeedbackOverlay from '../../components/FeedbackOverlay.jsx';
import { XPPopup } from '../../components/CoinCounter.jsx';
import { XP_REWARDS } from '../../config/worlds.config.js';
import { sounds } from '../../utils/audio.js';
import { CORRECT_NARRATIONS, WRONG_NARRATIONS } from '../../utils/narration.js';

export default function GuidedPractice({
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
  const [showFeedback, setShowFeedback] = useState(false);
  const [popups, setPopups] = useState([]);

  const question = questions[index];
  const isLast = index >= questions.length - 1;

  const handleConfirm = () => {
    if (!selected || confirmed || !question) return;
    const ok = selected === question.correctAnswer;
    setConfirmed(true);
    setShowFeedback(true);

    if (ok) {
      sounds.correct();
      const gained = XP_REWARDS.CORRECT;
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
      onAnswerUpdate?.({ xpDelta: 0, isCorrect: false });
      if (audioEnabled) {
        playNarration?.([WRONG_NARRATIONS[index % WRONG_NARRATIONS.length]]);
      }
    }
  };

  const handleDismiss = () => {
    setShowFeedback(false);
    if (isLast) {
      onComplete?.({ xp, correct, total: questions.length });
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setConfirmed(false);
  };

  if (!question) return null;

  return (
    <div className="w-full max-w-2xl flex flex-col gap-2.5 mx-auto">
      {/* HUD */}
      <div className="flex items-center justify-center gap-2.5 flex-wrap shrink-0">
        <span className="bg-[#14082c]/90 border border-white/15 rounded-full px-3 py-1 text-xs font-black text-slate-200">
          📝 {index + 1} / {questions.length}
        </span>
        <span className="bg-[#14082c]/90 border border-amber-400/40 rounded-full px-3 py-1 text-xs font-black text-amber-300">
          ⭐ {xp} XP
        </span>
        <span className="bg-[#14082c]/90 border border-emerald-400/40 rounded-full px-3 py-1 text-xs font-black text-emerald-300">
          ✅ {correct} Correct
        </span>
      </div>

      {/* Progress */}
      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden shrink-0">
        <div
          className="h-full bg-gradient-to-r from-amber-400 to-orange-400 transition-all duration-300"
          style={{ width: `${(index / questions.length) * 100}%` }}
        />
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
            showHint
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
        message={selected === question.correctAnswer ? "Sharp eyes! You've got it!" : 'Not quite — check the explanation!'}
        explanation={question.explanation}
        xpGained={selected === question.correctAnswer ? XP_REWARDS.CORRECT : 0}
        onDismiss={handleDismiss}
        nextLabel={isLast ? 'Finish World ✓' : 'Next Question →'}
        autoAdvanceMs={selected === question.correctAnswer ? 2000 : undefined}
      />
      <XPPopup popups={popups} />
    </div>
  );
}
