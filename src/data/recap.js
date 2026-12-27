// src/data/recap.js — Reflect Phase 3-question conceptual debrief quiz (Grade 7)

export const RECAP_QUESTIONS = [
  {
    id: 'recap-1',
    prompt: 'Which straight geometric figure has a starting endpoint and continues forever in ONLY ONE direction?',
    options: [
      { text: 'A Ray — like a lighthouse beam starting at the lamp and shining outward.', correct: true },
      { text: 'A Line Segment — because it stops at two fixed endpoints.', correct: false },
      { text: 'A Line — because it stops at one point and turns around.', correct: false },
      { text: 'A Point — because it has measurable length.', correct: false },
    ],
    explanation: 'A ray starts at a single endpoint and extends endlessly in one direction. A line segment has two endpoints, and a line goes forever in both directions.',
  },
  {
    id: 'recap-2',
    prompt: 'A harbor spotlight sweeps through an angle of 225°. What type of angle is 225°?',
    options: [
      { text: 'Reflex Angle (greater than 180° and less than 360°)', correct: true },
      { text: 'Obtuse Angle (between 90° and 180°)', correct: false },
      { text: 'Straight Angle (exactly 180°)', correct: false },
      { text: 'Acute Angle (less than 90°)', correct: false },
    ],
    explanation: 'Any angle larger than a straight line (180°) and less than a full turn (360°) is a reflex angle.',
  },
  {
    id: 'recap-3',
    prompt: 'Two roof solar panels meet along a straight 180° wall edge. If Panel 1 is tilted at 118°, what is the supplementary angle of Panel 2?',
    options: [
      { text: '62° (since 180° − 118° = 62°)', correct: true },
      { text: '28° (since 90° − 62° = 28°)', correct: false },
      { text: '72° (since 180° − 108° = 72°)', correct: false },
      { text: '180° (both panels stay equal)', correct: false },
    ],
    explanation: 'Supplementary angles lie on a straight line and add up to 180°. Subtracting 118° from 180° gives 62°.',
  },
];
