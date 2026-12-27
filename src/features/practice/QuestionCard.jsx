// src/features/practice/QuestionCard.jsx
// Compact, scroll-free question card sized so diagrams + hints + 4 options fit inside 100dvh.
import React from 'react';
import HintBubble from '../../components/HintBubble.jsx';
import GeoFigureDiagram from '../../components/GeoFigureDiagram.jsx';
import AngleDiagram from '../../components/AngleDiagram.jsx';
import FigureSceneDiagram from '../../components/FigureSceneDiagram.jsx';
import { playClickSound } from '../../utils/audio.js';

const TYPE_LABELS = {
  identify_figure: 'Identify the Figure',
  name_notation: 'Name It Correctly',
  angle_type: 'Classify the Angle',
  missing_angle_complementary: 'Missing Complementary Angle',
  missing_angle_supplementary: 'Missing Supplementary Angle',
  compare_angles: 'Compare the Angles',
  true_false_geometry: 'True or False',
  word_problem_geometry: 'Word Problem',
  count_in_figure: 'Count in the Figure',
  interpret_diagram: 'Interpret the Diagram',
};

export default function QuestionCard({
  question,
  selected,
  confirmed,
  onSelect,
  showHint,
  worldAccent = '#facc15',
}) {
  const { type, questionText, visual, options, correctAnswer } = question;
  const topicLabel = TYPE_LABELS[type] || type.replace(/_/g, ' ');

  return (
    <div className="w-full bg-[#160b36]/90 border-2 border-purple-400/35 rounded-3xl p-3 sm:p-4 shadow-xl flex flex-col gap-2 overflow-hidden">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span
          className="font-display font-black text-xs uppercase tracking-wider px-3 py-0.5 rounded-full border"
          style={{ borderColor: `${worldAccent}77`, color: worldAccent, background: `${worldAccent}18` }}
        >
          {topicLabel}
        </span>
      </div>

      <p className="font-display font-black text-base sm:text-lg text-white leading-snug">
        {questionText}
      </p>

      {/* Visual Aid — constrained height so Play phase never scrolls */}
      {visual && visual !== 'sentence' && (
        <div className="w-full bg-[#110728]/90 border border-purple-400/30 rounded-2xl p-2 flex items-center justify-center max-h-[145px] overflow-hidden">
          {visual === 'geo_figure' && <GeoFigureDiagram {...question.figure} />}
          {visual === 'angle_single' && <AngleDiagram mode="single" {...question.angle} />}
          {visual === 'angle_pair' && <AngleDiagram mode="pair" {...question.anglePair} />}
          {visual === 'angle_compare' && (
            <div className="angle-compare-row">
              <AngleDiagram
                mode="single"
                measure={question.compare.measureA}
                label={`${question.compare.measureA}°`}
                vertexLabel="A"
              />
              <AngleDiagram
                mode="single"
                measure={question.compare.measureB}
                label={`${question.compare.measureB}°`}
                vertexLabel="B"
              />
            </div>
          )}
          {visual === 'figure_scene' && <FigureSceneDiagram {...question.scene} />}
        </div>
      )}

      {showHint && !confirmed && question.hint1 && (
        <HintBubble>{question.hint1}</HintBubble>
      )}

      {/* Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
        {options.map((opt, idx) => {
          const isSelected = selected === opt;
          const isCorrectOpt = opt === correctAnswer;

          let cardClass = 'border-white/15 bg-[#1b0e3d]/90 text-slate-100 hover:border-amber-400/60';
          if (confirmed) {
            if (isCorrectOpt) {
              cardClass = 'border-emerald-400 bg-emerald-950/85 text-emerald-200 shadow-[0_0_16px_rgba(74,222,128,0.35)]';
            } else if (isSelected) {
              cardClass = 'border-rose-400 bg-rose-950/85 text-rose-200';
            } else {
              cardClass = 'border-white/10 bg-white/5 text-slate-400 opacity-55';
            }
          } else if (isSelected) {
            cardClass = 'border-amber-400 bg-[#351b68] text-amber-200 shadow-[0_0_16px_rgba(250,204,21,0.4)]';
          }

          return (
            <button
              key={opt}
              disabled={confirmed}
              onClick={() => {
                playClickSound();
                onSelect(opt);
              }}
              className={`py-2 px-3.5 rounded-2xl border-2 font-display font-black text-sm sm:text-base flex items-center justify-between text-left transition cursor-pointer disabled:cursor-default ${cardClass}`}
            >
              <span className="flex-1">{opt}</span>
              <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-xs text-slate-200 ml-2 shrink-0">
                {String.fromCharCode(65 + idx)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
