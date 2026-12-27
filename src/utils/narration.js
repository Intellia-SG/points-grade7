// src/utils/narration.js
//
// Alice Voice Narration scripts (Voice ID: Xb7hH8MSUJpSbSDYk0k2) across EVERY phase:
// Intro, Wonder, Story (Sections A, B, C), Simulate (Stations A, B, C + live feedback),
// Practice (world start, correct, wrong, boss start, boss win), and Reflect (debrief + completion).
// Every phrase resolves directly to pre-generated Alice .mp3 files in public/assets/audio/ via audioMap.js.

export const say       = (text) => ({ text, style: 'statement' });
export const ask       = (text) => ({ text, style: 'question' });
export const cheer     = (text) => ({ text, style: 'encouragement' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think     = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });
export const instruct  = (text) => ({ text, style: 'instruction' });

export {
  VOICE_SETTINGS,
  VOICE_ID,
  VOICE_MODEL,
} from '../config/audio.config.js';

export function spellUnits(text = '') {
  return String(text)
    .replace(/(\d+(?:\.\d+)?)\s*°/g, '$1 degrees')
    .replace(/(\d+(?:\.\d+)?)\s*cm\b/g, '$1 centimeters')
    .replace(/(\d+(?:\.\d+)?)\s*mm\b/g, '$1 millimeters')
    .replace(/(\d+(?:\.\d+)?)\s*m\b/g, '$1 meters')
    .replace(/(\d+(?:\.\d+)?)\s*km\b/g, '$1 kilometers')
    .replace(/(\d+(?:\.\d+)?)\s*%/g, '$1 percent')
    .replace(/∠/g, 'angle ')
    .replace(/→/g, ' ray ')
    .replace(/↔/g, ' line ')
    .replace(/\bpt\b/gi, 'point');
}

// ─── INTRO ────────────────────────────────────────────────────────────────
export function introNarration() {
  return [cheer("Let's join the Geometry Detectives and crack the case of the missing angle!")];
}

// ─── WONDER ───────────────────────────────────────────────────────────────
export function wonderHookNarration(wonder) {
  if (!wonder) return [];
  return [
    cheer(`Hmm, I wonder! ${spellUnits(wonder.question)}`),
    think(spellUnits(wonder.subtext)),
  ];
}

// ─── STORY (3 Sections: A, B, C) ──────────────────────────────────────────
export const STORY_NARRATIONS = [
  say("Theta the owl swooped down with the squad's first tool: the Shape Code. A point is just an exact spot, with no length at all. A line goes on forever in both directions, like an endless piece of string. A ray starts at one point and shoots off forever in only one direction, like a beam of sunlight. And a line segment has two definite endpoints, like the kite string tied between your two hands — it's the only one you can actually measure!"),
  say("When two rays meet at a shared point, said Theta, they form an angle, measured in degrees. A tiny angle is acute, a perfect corner is right, a wide angle is obtuse, a flat straight line is a straight angle, and one that bends all the way around is reflex. Two angles that add up to exactly 90 degrees are complementary, and two that add up to exactly 180 degrees are supplementary — find the missing one by subtracting from 90 or from 180!"),
  celebrate("With the Shape Code cracked, Aria and Kabir grabbed their notebooks and Theta perched on Kabir's shoulder. Points, lines, rays, segments, and angles were hiding everywhere — from candy canes to constellations. Time to go investigate! Your turn now!"),
];

export function storySectionNarration(index) {
  const seg = STORY_NARRATIONS[index];
  return seg ? [seg] : [];
}

// ─── SIMULATE (3 Stations: A, B, C + live feedback) ───────────────────────
const SIMULATION_INTROS = [
  [say("Mission one — Shape Sort Mission! Look at each real-life object and sort it as a point, a line, a ray, or a line segment. Let’s go!")],
  [say("Mission two — Angle Builder Mission! Pick a rotation to build the exact type of angle Theta asks for, and watch it appear live.")],
  [say("Final mission — Angle Partner Mission! Pick a partner angle so the two angles add up exactly to the target. You've got this!")],
];

export function simulationStationNarration(stationIndex) {
  return SIMULATION_INTROS[stationIndex] ?? [];
}

// ─── PRACTICE & SIMULATION FEEDBACK ───────────────────────────────────────
export const CORRECT_NARRATIONS = [
  cheer("Excellent! You found it!"),
  cheer("Brilliant! Keep going!"),
  cheer("That's exactly right! Well done!"),
];

export const WRONG_NARRATIONS = [
  think("Not quite, but good try! Remember to look carefully at the shape or angle."),
  think("Almost! Double-check whether it’s acute, right, obtuse, straight, or reflex and try again."),
];

export const SIM_FEEDBACK_NARRATIONS = {
  stationAItemCorrect: () => [CORRECT_NARRATIONS[0]],
  stationAComplete: [CORRECT_NARRATIONS[2]],
  stationBComplete: [CORRECT_NARRATIONS[2]],
  stationCComplete: [CORRECT_NARRATIONS[2]],
  tryAdjust: [WRONG_NARRATIONS[0]],
};

export function bossBattleNarration() {
  return [emphasize("The Boss Battle begins! Answer the questions correctly to defeat the boss and claim your Angle Master trophy!")];
}

export function bossWinNarration() {
  return [celebrate("You defeated the boss! The Golden Protractor Trophy is yours!")];
}

export function worldStartNarration() {
  return [cheer("Let's join the Geometry Detectives and crack the case of the missing angle!")];
}

// ─── REFLECT ──────────────────────────────────────────────────────────────
export function reflectIntroNarration() {
  return [think("From kite strings to constellations, naming shapes precisely is how you describe the world exactly!")];
}

export function reflectCompleteNarration() {
  return [celebrate("That's exactly right! Well done!")];
}
