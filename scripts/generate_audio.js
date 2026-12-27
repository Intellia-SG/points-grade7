// scripts/generate_audio.js
//
// Pre-generates all narration phrases with Alice's ElevenLabs voice into
// public/assets/audio/ and writes src/utils/audioMap.js.
// Preserves existing valid .mp3 mappings for unchanged phrases and generates
// any new or modified phrases cleanly.
//
// Usage: npm run generate-audio

import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function loadEnv() {
  const envPath = path.join(__dirname, '..', '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf-8').split('\n');
  for (const line of lines) {
    const [key, ...vals] = line.split('=');
    if (key && !process.env[key.trim()]) {
      process.env[key.trim()] = vals.join('=').trim();
    }
  }
}
loadEnv();

const API_KEY = process.env.VITE_ELEVENLABS_API_KEY;
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice
const VOICE_MODEL = 'eleven_multilingual_v2';
const AUDIO_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');
const MAP_PATH  = path.join(__dirname, '..', 'src', 'utils', 'audioMap.js');

const VOICE_SETTINGS = {
  statement:     { stability: 0.65, similarity_boost: 0.80, style: 0.30 },
  question:      { stability: 0.55, similarity_boost: 0.75, style: 0.50 },
  encouragement: { stability: 0.50, similarity_boost: 0.85, style: 0.60 },
  emphasis:      { stability: 0.75, similarity_boost: 0.90, style: 0.20 },
  thinking:      { stability: 0.70, similarity_boost: 0.78, style: 0.40 },
  celebration:   { stability: 0.45, similarity_boost: 0.85, style: 0.80 },
  instruction:   { stability: 0.65, similarity_boost: 0.80, style: 0.30 },
};

const phrases = [
  // INTRO
  { text: "Let's join the Geometry Detectives and crack the case of the missing angle!", style: 'encouragement' },

  // WONDER
  { text: "Hmm, I wonder! Aria's kite string has a knot, a taut straight bit between her hands, and a loose end trailing off into the wind. Are these three things the same kind of shape, or different?", style: 'encouragement' },
  { text: 'A point, a line segment, and a ray all look "straight" — but each one is defined by how far it goes!', style: 'thinking' },
  { text: 'Hmm, I wonder! Two rays meet at a point and form an angle of 40 degrees. If the two angles together make a perfect corner, what is the size of the other angle?', style: 'encouragement' },
  { text: 'Complementary angles always add up to exactly 90 degrees — find the missing one by subtracting!', style: 'thinking' },
  { text: 'Hmm, I wonder! If you connect three stars in the sky with straight lines, how many different angles do you create at the corners?', style: 'encouragement' },
  { text: 'Every time two line segments meet at a point, a brand-new angle is born!', style: 'thinking' },
  { text: 'Hmm, I wonder! A Ferris wheel spoke and the ground form a straight line when the wheel is flat. If one angle at the base is 180 degrees, what do we call that kind of angle?', style: 'encouragement' },
  { text: 'An angle that forms a perfectly straight line is called a straight angle — always 180 degrees!', style: 'thinking' },
  { text: 'Hmm, I wonder! Why do detectives and mathematicians need to know the exact names for points, lines, rays, segments, and angles?', style: 'encouragement' },
  { text: 'From kite strings to constellations, naming shapes precisely is how you describe the world exactly!', style: 'thinking' },

  // STORY — 3 Sections (A, B, C)
  { text: "Section A: Points, Lines, Rays, and Line Segments. At twilight in the park, Aria and Kabir stretched a glowing kite string tight between their hands while a lantern beamed into the sky and a straight railway track crossed the valley. Theta the owl explained the Shape Code: a point is an exact spot with zero length; a line segment has two fixed endpoints so you can measure it; a ray starts at one point and shoots endlessly in one direction; and a line goes on forever in both directions!", style: 'statement' },
  { text: "Section B: Measuring and Classifying All 5 Angles. Down at the harbor, Theta floated a glowing protractor above the pier. Whenever two rays meet at a shared vertex, they form an angle measured in degrees. A sharp turn under 90 degrees is acute; a square crane corner is right at 90 degrees; a wide drawbridge opening between 90 and 180 degrees is obtuse; a flat pier horizon is straight at 180 degrees; and a lighthouse sweep bending past 180 degrees is reflex!", style: 'statement' },
  { text: "Section C: Complementary and Supplementary Angle Pairs. On the eco-city rooftop, Aria and Kabir inspected how engineers fit angles together cleanly. Two angles sharing a corner that add up to exactly 90 degrees are complementary, like two solar braces inside a right-angle frame. Two angles along a straight rail that add up to exactly 180 degrees are supplementary. Knowing one angle lets you subtract from 90 or 180 degrees to solve the missing partner!", style: 'statement' },

  // SIMULATE — 3 Stations (A, B, C)
  { text: "Welcome to Station A: Park Geometry Scanner! Click each glowing real-world object in the park image to inspect its endpoints and classify whether it is a point, a line, a ray, or a line segment.", style: 'statement' },
  { text: "Welcome to Station B: Harbor Angle Lab! Rotate the real-world harbor beam on the protractor to match the target degrees, and classify the angle type before locking it in.", style: 'statement' },
  { text: "Welcome to Station C: Eco-City Solar and Ramp Engineer! Identify whether the pair is complementary or supplementary, then solve the exact missing angle.", style: 'statement' },
  { text: "Station A complete! You mastered points, lines, rays, and line segments in the real world.", style: 'celebration' },
  { text: "Spot on! That Hilltop Star Beacon was classified accurately!", style: 'encouragement' },
  { text: "Spot on! That Kite String Between Posts was classified accurately!", style: 'encouragement' },
  { text: "Spot on! That Lighthouse Searchlight Beam was classified accurately!", style: 'encouragement' },
  { text: "Spot on! That Horizon Railway Track was classified accurately!", style: 'encouragement' },
  { text: "Station B complete! You calibrated every harbor angle and classified all angle types.", style: 'celebration' },
  { text: "Station C complete! Every complementary and supplementary structure passed inspection.", style: 'celebration' },
  { text: "Not quite yet! Check the endpoints, direction, or degree rule carefully and try again.", style: 'thinking' },

  // PRACTICE
  { text: "Entering Candy Land! Inspect each geometry clue carefully.", style: 'encouragement' },
  { text: "Entering Starlight Sky! Inspect each geometry clue carefully.", style: 'encouragement' },
  { text: "Entering Kite Festival! Inspect each geometry clue carefully.", style: 'encouragement' },
  { text: "Entering City Streets! Inspect each geometry clue carefully.", style: 'encouragement' },
  { text: "Entering Art Studio! Inspect each geometry clue carefully.", style: 'encouragement' },
  { text: "Entering Sports Field! Inspect each geometry clue carefully.", style: 'encouragement' },
  { text: "Entering Robot Workshop! Inspect each geometry clue carefully.", style: 'encouragement' },
  { text: "Entering Amusement Park! Inspect each geometry clue carefully.", style: 'encouragement' },
  { text: "Entering Treehouse Adventure! Inspect each geometry clue carefully.", style: 'encouragement' },
  { text: "Entering Space Station! Inspect each geometry clue carefully.", style: 'encouragement' },
  { text: "Excellent! You found it!", style: 'encouragement' },
  { text: "Brilliant! Keep going!", style: 'encouragement' },
  { text: "That's exactly right! Well done!", style: 'encouragement' },
  { text: "Not quite, but good try! Remember to look carefully at the shape or angle.", style: 'thinking' },
  { text: "Almost! Double-check whether it’s acute, right, obtuse, straight, or reflex and try again.", style: 'thinking' },
  { text: "The Boss Battle begins! Answer the questions correctly to defeat the boss and claim your Angle Master trophy!", style: 'emphasis' },
  { text: "You defeated the boss! The Golden Protractor Trophy is yours!", style: 'celebration' },

  // REFLECT
  { text: "Reflect Phase! Answer three quick detective questions with Theta the owl to earn your Master Angle Detective certificate.", style: 'statement' },
  { text: "Congratulations! You completed the Geometry Detectives quest and mastered points, lines, rays, segments, and angles!", style: 'celebration' },
];

function hashedFilename(text) {
  const hash = crypto.createHash('md5').update(text).digest('hex').slice(0, 10);
  const slug = text
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 42);
  return `audio_${slug}_${hash}.mp3`;
}

async function generateAudio(text, style) {
  const settings = VOICE_SETTINGS[style] ?? VOICE_SETTINGS.statement;
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'xi-api-key': API_KEY },
      body: JSON.stringify({ text, model_id: VOICE_MODEL, voice_settings: settings }),
    }
  );
  if (!res.ok) throw new Error(`ElevenLabs error ${res.status}: ${await res.text()}`);
  const buf = await res.arrayBuffer();
  return Buffer.from(buf);
}

(async () => {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });

  // Load existing audioMap so unchanged phrases keep their existing .mp3
  let existingMap = {};
  if (fs.existsSync(MAP_PATH)) {
    try {
      const modUrl = `file://${MAP_PATH.replace(/\\/g, '/')}?t=${Date.now()}`;
      const mod = await import(modUrl);
      existingMap = mod.audioMap || {};
    } catch {
      existingMap = {};
    }
  }

  const audioMapEntries = [];
  let generated = 0;

  for (let i = 0; i < phrases.length; i++) {
    const { text, style } = phrases[i];
    const existingRel = existingMap[text];
    if (existingRel) {
      const existingAbs = path.join(__dirname, '..', 'public', existingRel.replace(/^\//, ''));
      if (fs.existsSync(existingAbs) && fs.statSync(existingAbs).size > 500) {
        audioMapEntries.push([text, existingRel]);
        console.log(`⏭  Reusing existing: ${path.basename(existingAbs)}`);
        continue;
      }
    }

    const filename = hashedFilename(text);
    const filePath = path.join(AUDIO_DIR, filename);
    const assetPath = `assets/audio/${filename}`;

    if (fs.existsSync(filePath) && fs.statSync(filePath).size > 500) {
      audioMapEntries.push([text, assetPath]);
      console.log(`⏭  Cached on disk: ${filename}`);
      continue;
    }

    if (!API_KEY) {
      console.warn(`⚠️  Missing VITE_ELEVENLABS_API_KEY; skipped generating: "${text.slice(0, 48)}…"`);
      continue;
    }

    try {
      process.stdout.write(`🎙  Generating [${i + 1}/${phrases.length}] ${style}: "${text.slice(0, 48)}…" `);
      const buf = await generateAudio(text, style);
      fs.writeFileSync(filePath, buf);
      audioMapEntries.push([text, assetPath]);
      console.log(`✓ ${filename}`);
      generated++;
      await new Promise((r) => setTimeout(r, 350));
    } catch (err) {
      console.error(`\n❌  Failed: ${err.message}`);
    }
  }

  const mapContent = `// src/utils/audioMap.js
// AUTO-GENERATED by scripts/generate_audio.js — do not edit by hand.
// Run \`npm run generate-audio\` to regenerate.

export const audioMap = {
${audioMapEntries.map(([text, p]) => `  ${JSON.stringify(text)}: ${JSON.stringify(p)},`).join('\n')}
};
`;
  fs.writeFileSync(MAP_PATH, mapContent);
  console.log(`\n✅  Done. Generated ${generated} new files. audioMap.js updated (${audioMapEntries.length} entries).`);
})();
