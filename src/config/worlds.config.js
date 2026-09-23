// src/config/worlds.config.js
// Topic: Points, Lines, Rays, Line Segments & Angles — naming and
// classifying the basic building blocks of geometry, and finding missing
// angles using complementary (sum to 90°) and supplementary (sum to 180°)
// angle pairs (Grade 7 geometry basics).
export const WORLDS = [
  { id: 0, name: 'Candy Land', emoji: '🍭', accent: '#ec407a',
    description: 'Spot points, lines, rays & angles in candy canes and lollipops',
    boss: { name: 'Sugar Swirl Boss', emoji: '🍬', reward: 'Candy Angle Badge 🍭' } },
  { id: 1, name: 'Starlight Sky', emoji: '🌌', accent: '#7c5cbf',
    description: 'Chart star points and the angles between shooting stars',
    boss: { name: 'Comet Boss', emoji: '☄️', reward: 'Star Chart Badge 🌌' } },
  { id: 2, name: 'Kite Festival', emoji: '🪁', accent: '#29b6f6',
    description: 'Sort kite strings and measure the angles of the frame',
    boss: { name: 'Wind Gust Boss', emoji: '💨', reward: 'Kite Master Badge 🪁' } },
  { id: 3, name: 'City Streets', emoji: '🏙️', accent: '#78909c',
    description: 'Find points, lines & rays in roads, and angles at corners',
    boss: { name: 'Junction Boss', emoji: '🚦', reward: 'City Planner Badge 🏙️' } },
  { id: 4, name: 'Art Studio', emoji: '🎨', accent: '#ab47bc',
    description: 'Draw and classify the angles inside a painting',
    boss: { name: 'Canvas Boss', emoji: '🖌️', reward: 'Artist Angle Badge 🎨' } },
  { id: 5, name: 'Sports Field', emoji: '⚽', accent: '#4caf50',
    description: 'Spot rays from the floodlights and angles on the field',
    boss: { name: 'Stadium Boss', emoji: '🏟️', reward: 'Field Ace Badge ⚽' } },
  { id: 6, name: 'Robot Workshop', emoji: '🤖', accent: '#26c6da',
    description: 'Measure the angles of a robot arm and its sensor rays',
    boss: { name: 'Circuit Boss', emoji: '🔧', reward: 'Robotics Badge 🤖' } },
  { id: 7, name: 'Amusement Park', emoji: '🎡', accent: '#ffca28',
    description: 'Find the segments and angles of a spinning Ferris wheel',
    boss: { name: 'Big Wheel Boss', emoji: '🎢', reward: 'Park Angle Badge 🎡' } },
  { id: 8, name: 'Treehouse Adventure', emoji: '🌳', accent: '#8d6e63',
    description: 'Sort ladder rungs, ropes & branch angles in the treehouse',
    boss: { name: 'Branch Boss', emoji: '🍃', reward: 'Treehouse Badge 🌳' } },
  { id: 9, name: 'Space Station', emoji: '🚀', accent: '#5c6bc0',
    description: 'Track satellite rays and solar-panel angles in orbit',
    boss: { name: 'Orbit Boss', emoji: '🛰️', reward: 'Space Angle Badge 🚀' } },
];

// ── Practice modes (within each world) ──
export const PRACTICE_MODES = [
  {
    id: 'guided',
    name: 'Guided Practice',
    icon: '🧭',
    desc: '5 questions with hints, no time pressure',
    questionCount: 5,
    hints: true,
    timed: false,
    lives: false,
  },
  {
    id: 'independent',
    name: 'Independent Practice',
    icon: '✍️',
    desc: '10 questions, no hints, full XP',
    questionCount: 10,
    hints: false,
    timed: false,
    lives: false,
  },
  {
    id: 'timed',
    name: 'Timed Challenge',
    icon: '⏱️',
    desc: '8 questions in 60 seconds, bonus XP',
    questionCount: 8,
    hints: false,
    timed: true,
    timeLimit: 60,
    lives: false,
  },
  {
    id: 'boss',
    name: 'Boss Battle',
    icon: '👑',
    desc: '5 questions, 3 lives — defeat the boss!',
    questionCount: 5,
    hints: false,
    timed: false,
    lives: true,
  },
];

// ── Badges ──
export const BADGES = [
  { id: 'first_solve',   name: 'First Solve',       icon: '🏅', desc: 'First correct answer' },
  { id: 'hot_streak',    name: 'Hot Streak',        icon: '🔥', desc: '5 consecutive correct' },
  { id: 'mission_star',  name: 'Mission Star',      icon: '🥈', desc: 'Completed all Simulate missions' },
  { id: 'math_master',   name: 'Angle Master',      icon: '🥇', desc: '80%+ correct overall' },
  { id: 'perfect_score', name: 'Perfect Score',     icon: '💎', desc: 'A perfect world score' },
  { id: 'boss_slayer',   name: 'Boss Slayer',       icon: '👑', desc: 'Defeated a boss battle' },
  { id: 'full_journey',  name: 'Full Journey',      icon: '🌟', desc: 'Completed every phase' },
];

// ── XP economy ──
export const XP_REWARDS = {
  CORRECT: 10,
  STREAK_BONUS: 15, // on 5+ streak (replaces base)
  STATION_COMPLETE: 20,
  WORLD_COMPLETE: 50,
  BOSS_WIN: 100,
};
