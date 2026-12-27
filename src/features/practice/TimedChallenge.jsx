// src/features/practice/TimedChallenge.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QuestionCard from './QuestionCard.jsx';
import { XPPopup } from '../../components/CoinCounter.jsx';
import { XP_REWARDS } from '../../config/worlds.config.js';
import { sounds } from '../../utils/audio.js';
import { CORRECT_NARRATIONS, WRONG_NARRATIONS } from '../../utils/narration.js';

const TIME_LIMIT = 60;

export default function TimedChallenge({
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
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [finished, setFinished] = useState(false);
  const [popups, setPopups] = useState([]);

  const timerRef = useRef(null);
  const advanceTimeoutRef = useRef(null);
  const completedRef = useRef(false);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          setFinished(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => {
      clearInterval(timerRef.current);
      if (advanceTimeoutRef.current) clearTimeout(advanceTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (finished && !completedRef.current) {
      completedRef.current = true;
      clearInterval(timerRef.current);
      if (advanceTimeoutRef.current) clearTimeout(advanceTimeoutRef.current);
      onComplete?.({ xp, correct, total: questions.length, timed: true });
    }
  }, [finished, xp, correct, questions.length, onComplete]);

  const question = questions[index];
  const timerColor = timeLeft <= 10 ? '#f43f5e' : timeLeft <= 20 ? '#facc15' : '#4ade80';
  const timerPct = (timeLeft / TIME_LIMIT) * 100;

  const handleConfirm = () => {
    if (!selected || confirmed || finished || !question) return;
    const isCorrect = selected === question.correctAnswer;
    setConfirmed(true);

    if (isCorrect) {
      sounds.correct();
      const gained = XP_REWARDS.CORRECT + 5;
      setXp((x) => x + gained);
      setCorrect((c) => c + 1);
      onAnswerUpdate?.({ xpDelta: gained, isCorrect: true });
      setPopups((p) => [...p, { id: Date.now(), amount: gained, x: '50%', y: '35%' }]);
      setTimeout(() => setPopups((p) => p.slice(1)), 1200);
      if (audioEnabled) playNarration?.([CORRECT_NARRATIONS[index % CORRECT_NARRATIONS.length]]);
    } else {
      sounds.wrong();
      onAnswerUpdate?.({ xpDelta: 0, isCorrect: false });
      if (audioEnabled) playNarration?.([WRONG_NARRATIONS[index % WRONG_NARRATIONS.length]]);
    }

    advanceTimeoutRef.current = setTimeout(() => {
      if (index + 1 >= questions.length) {
        setFinished(true);
      } else {
        setIndex((i) => i + 1);
        setSelected(null);
        setConfirmed(false);
      }
    }, 1050);
  };

  if (!question) return null;

  return (
    <div className="w-full max-w-2xl flex flex-col gap-2.5 mx-auto">
      {/* HUD */}
      <div className="flex items-center justify-center gap-2.5 flex-wrap shrink-0">
        <span
          className="bg-[#14082c]/90 border rounded-full px-3 py-1 text-xs font-black"
          style={{ color: timerColor, borderColor: `${timerColor}66` }}
        >
          ⏱️ {timeLeft}s
        </span>
        <span className="bg-[#14082c]/90 border border-amber-400/40 rounded-full px-3 py-1 text-xs font-black text-amber-300">
          ⭐ {xp} XP
        </span>
        <span className="bg-[#14082c]/90 border border-white/15 rounded-full px-3 py-1 text-xs font-black text-slate-200">
          📝 {index + 1} / {questions.length}
        </span>
      </div>

      {/* Timer bar */}
      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden shrink-0">
        <div
          className="h-full rounded-full transition-all duration-1000 linear"
          style={{ width: `${timerPct}%`, backgroundColor: timerColor }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.18 }}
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
            disabled={!selected || finished}
            className="btn-gold text-sm font-black px-8 py-2.5 rounded-full cursor-pointer disabled:opacity-40"
          >
            Answer! ⚡
          </button>
        </div>
      )}

      <XPPopup popups={popups} />
    </div>
  );
}
