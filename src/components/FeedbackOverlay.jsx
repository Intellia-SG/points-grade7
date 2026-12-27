// src/components/FeedbackOverlay.jsx
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FeedbackOverlay({
  visible,
  correct,
  message,
  explanation,
  xpGained = 0,
  onDismiss,
  nextLabel,
  autoAdvanceMs,
}) {
  useEffect(() => {
    if (visible && correct && autoAdvanceMs && onDismiss) {
      const t = setTimeout(onDismiss, autoAdvanceMs);
      return () => clearTimeout(t);
    }
  }, [visible, correct, autoAdvanceMs, onDismiss]);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onDismiss?.();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible, onDismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className={`w-full max-w-md border-2 rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center ${
              correct
                ? 'border-emerald-400 bg-[#122828]/95 text-emerald-100'
                : 'border-rose-400 bg-[#2b1022]/95 text-rose-100'
            }`}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <span className="text-5xl mb-2" role="img" aria-hidden="true">
              {correct ? '🎉' : '💡'}
            </span>
            <h3 className="font-display font-black text-xl sm:text-2xl text-white mb-2">
              {message}
            </h3>

            {correct && xpGained > 0 && (
              <div className="inline-flex items-center gap-1.5 bg-amber-400/20 border border-amber-400/50 px-4 py-1 rounded-full text-amber-300 font-black text-sm mb-3">
                <span>✨</span>
                <span>+{xpGained} XP</span>
              </div>
            )}

            {explanation && (
              <div className="w-full bg-black/40 border border-white/10 rounded-2xl p-3.5 mb-4 text-left overflow-hidden">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Detective Explanation:
                </p>
                <p className="text-sm font-bold text-white leading-relaxed">{explanation}</p>
              </div>
            )}

            {onDismiss && (
              <button
                onClick={onDismiss}
                className="btn-gold font-display font-black text-sm sm:text-base px-8 py-2.5 rounded-full shadow-lg hover:scale-105 transition cursor-pointer"
              >
                {nextLabel || (correct ? 'Continue →' : 'Got It →')}
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
