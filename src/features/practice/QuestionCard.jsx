// src/features/practice/QuestionCard.jsx
import React from 'react';
import HintBubble from '../../components/HintBubble.jsx';
import GeoFigureDiagram from '../../components/GeoFigureDiagram.jsx';
import AngleDiagram from '../../components/AngleDiagram.jsx';
import FigureSceneDiagram from '../../components/FigureSceneDiagram.jsx';

/**
 * Renders a single question card with topic badge, visual aid,
 * question text, option grid, optional hint, and mascot row.
 *
 * Every generator in questionBank.js attaches its own fully-formed
 * diagram-props object (figure / angle / anglePair / compare / scene) —
 * this component just hands those straight to the matching diagram.
 * Plain text question types (true/false, word problems) use
 * visual: 'sentence' and render no diagram at all.
 */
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
  worldAccent,
}) {
  const { type, questionText, visual, options, correctAnswer, explanation } = question;

  const topicLabel = TYPE_LABELS[type] || type.replace(/_/g, ' ');

  return (
    <div className="question-card glass-card">
      {/* Topic badge */}
      <div className="topic-badge" style={{ borderColor: `${worldAccent}66`, color: worldAccent }}>
        {topicLabel}
      </div>

      {/* Question text */}
      <p className="question-text">{questionText}</p>

      {/* Visual aid */}
      {visual === 'geo_figure' && (
        <div className="question-visual">
          <GeoFigureDiagram {...question.figure} />
        </div>
      )}
      {visual === 'angle_single' && (
        <div className="question-visual">
          <AngleDiagram mode="single" {...question.angle} />
        </div>
      )}
      {visual === 'angle_pair' && (
        <div className="question-visual">
          <AngleDiagram mode="pair" {...question.anglePair} />
        </div>
      )}
      {visual === 'angle_compare' && (
        <div className="question-visual angle-compare-row">
          <AngleDiagram mode="single" measure={question.compare.measureA > 168 ? 168 : question.compare.measureA} label={`${question.compare.measureA}°`} vertexLabel="A" />
          <AngleDiagram mode="single" measure={question.compare.measureB > 168 ? 168 : question.compare.measureB} label={`${question.compare.measureB}°`} vertexLabel="B" />
        </div>
      )}
      {visual === 'figure_scene' && (
        <div className="question-visual">
          <FigureSceneDiagram {...question.scene} />
        </div>
      )}

      {/* Hint */}
      {showHint && !confirmed && (
        <HintBubble>{question.hint1}</HintBubble>
      )}

      {/* Options */}
      <div className="options-grid">
        {options.map((opt) => {
          let cls = 'option-btn';
          if (confirmed) {
            if (opt === correctAnswer) cls += ' correct';
            else if (opt === selected) cls += ' wrong';
            else cls += ' disabled';
          } else if (selected === opt) {
            cls += ' selected';
          }
          return (
            <button key={opt} className={cls} onClick={() => onSelect(opt)} disabled={confirmed}>
              {opt}
            </button>
          );
        })}
      </div>

      {/* Explanation shown after confirmation */}
      {confirmed && explanation && (
        <div style={{
          marginTop: 14,
          padding: '10px 14px',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: 'var(--radius-md)',
          fontSize: '1rem',
          color: 'rgba(255,255,255,0.8)',
        }}>
          💡 {explanation}
        </div>
      )}

      {/* Mascot */}
      <div className="mascot-container" style={{ marginTop: 16 }}>
        <span className="mascot" aria-hidden="true">🦉</span>
        <div className="speech-bubble">
          {confirmed
            ? selected === correctAnswer
              ? "Sharp eyes! You've got it! 🎉"
              : "Keep looking! You'll spot it! 💪"
            : "Look closely at the shape or angle…"}
        </div>
      </div>
    </div>
  );
}
