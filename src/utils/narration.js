// src/utils/narration.js
//
// Semantic helper functions wrap narration text with an ElevenLabs
// "style" tag. Every string here MUST exactly match the on-screen
// text shown in UI components (1:1 parity) and the `phrases` array
// in scripts/generate_audio.js, so audioMap.js lookups succeed.
//
// Units and symbols are always spelled out in full in narrated text —
// "degrees" never "°", "centimeters" never "cm", "grams" never "g" —
// so text-to-speech reads them naturally instead of stumbling over
// symbols or abbreviations.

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

// ─── INTRO ────────────────────────────────────────────────────────────────
export function introNarration() {
  return [cheer("Let's join the Geometry Detectives and crack the case of the missing angle!")];
}

// wonder.constants.js and other on-screen text keep compact, standard
// math notation ("65°", "∠ABC") since it reads naturally on screen. This
// helper spells every symbol and unit out in full — "65 degrees" — right
// before the text reaches text-to-speech. Order matters: the degree
// pattern must run before the generic symbol-name replacement so "°" is
// never left stranded mid-sentence.
function spellUnits(text) {
  return text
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

// ─── WONDER ──────────────────────────────────────────────────────────────
// Narrates the EXACT question + subtext shown on screen (built from the
// WONDER_QUESTIONS entry itself) so audio/visual text can never drift apart.
export function wonderHookNarration(wonder) {
  if (!wonder) return [];
  return [
    cheer(`Hmm, I wonder! ${spellUnits(wonder.question)}`),
    think(spellUnits(wonder.subtext)),
  ];
}

// ─── STORY — "Aria & Kabir's Geometry Detectives" ─────────────────────────
export const storyNarrations = {
  pointsLinesAngles: [
    say("Aria and Kabir's kite string came tumbling down in a tangle! Looking at the mess on the grass, they noticed knots that were just tiny dots, paths that seemed to go on forever, and short straight bits tied between two hands. Kabir wondered — do all these straight shapes even have different names?"),
    say("Theta the owl swooped down with the squad's first tool: the Shape Code. A point is just an exact spot, with no length at all. A line goes on forever in both directions, like an endless piece of string. A ray starts at one point and shoots off forever in only one direction, like a beam of sunlight. And a line segment has two definite endpoints, like the kite string tied between your two hands — it's the only one you can actually measure!"),
    say("When two rays meet at a shared point, said Theta, they form an angle, measured in degrees. A tiny angle is acute, a perfect corner is right, a wide angle is obtuse, a flat straight line is a straight angle, and one that bends all the way around is reflex. Two angles that add up to exactly 90 degrees are complementary, and two that add up to exactly 180 degrees are supplementary — find the missing one by subtracting from 90 or from 180!"),
    celebrate("With the Shape Code cracked, Aria and Kabir grabbed their notebooks and Theta perched on Kabir's shoulder. Points, lines, rays, segments, and angles were hiding everywhere — from candy canes to constellations. Time to go investigate! Your turn now!"),
  ],
};

// ─── SIMULATE ────────────────────────────────────────────────────────────
const SIMULATION_NARRATIONS = [
  [say("Mission one — Shape Sort Mission! Look at each real-life object and sort it as a point, a line, a ray, or a line segment. Let's go!")],
  [say("Mission two — Angle Builder Mission! Pick a rotation to build the exact type of angle Theta asks for, and watch it appear live.")],
  [say("Final mission — Angle Partner Mission! Pick a partner angle so the two angles add up exactly to the target. You've got this!")],
];

export function simulationStationNarration(stationIndex) {
  return SIMULATION_NARRATIONS[stationIndex] ?? [];
}

// ─── PRACTICE ───────────────────────────────────────────────────────────────
export const CORRECT_NARRATIONS = [
  cheer("Excellent! You found it!"),
  cheer("Brilliant! Keep going!"),
  cheer("That's exactly right! Well done!"),
];

export const WRONG_NARRATIONS = [
  think("Not quite, but good try! Remember to look carefully at the shape or angle."),
  think("Almost! Double-check whether it's acute, right, obtuse, straight, or reflex and try again."),
];

export function bossBattleNarration() {
  return [emphasize("The Boss Battle begins! Answer the questions correctly to defeat the boss and claim your Angle Master trophy!")];
}

export function bossWinNarration() {
  return [celebrate("You defeated the boss! The Golden Protractor Trophy is yours!")];
}
