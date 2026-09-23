// scripts/generate_audio.js
//
// Pre-generates all known narration phrases as .mp3 files into
// public/assets/audio/ and writes src/utils/audioMap.js.
//
// Usage: npm run generate-audio
// Requires: VITE_ELEVENLABS_API_KEY in .env.local

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ── Load .env.local ────────────────────────────────────────────────────────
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
if (!API_KEY) {
  console.error('❌  VITE_ELEVENLABS_API_KEY not set in .env.local');
  process.exit(1);
}

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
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

// ── Phrases to pre-generate ────────────────────────────────────────────────
// Every string here must exactly match the text passed to playNarration()
// in src/utils/narration.js, so audioMap.js lookups succeed at runtime.
// Generated from the segments actually fired by the app — keep this in
// sync whenever narration.js changes. Units and symbols are always
// spelled out in full ("degrees", "centimeters") — never "°" or "cm" —
// so narration reads naturally instead of stumbling over symbols.
const phrases = [
  // WONDER — narrated text is built from each WONDER_QUESTIONS entry
  // (question + subtext), with symbols and units spelled out in full for speech.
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
  // STORY — Aria & Kabir's Geometry Detectives
  { text: "Aria and Kabir's kite string came tumbling down in a tangle! Looking at the mess on the grass, they noticed knots that were just tiny dots, paths that seemed to go on forever, and short straight bits tied between two hands. Kabir wondered — do all these straight shapes even have different names?", style: 'statement' },
  { text: "Theta the owl swooped down with the squad's first tool: the Shape Code. A point is just an exact spot, with no length at all. A line goes on forever in both directions, like an endless piece of string. A ray starts at one point and shoots off forever in only one direction, like a beam of sunlight. And a line segment has two definite endpoints, like the kite string tied between your two hands — it's the only one you can actually measure!", style: 'statement' },
  { text: "When two rays meet at a shared point, said Theta, they form an angle, measured in degrees. A tiny angle is acute, a perfect corner is right, a wide angle is obtuse, a flat straight line is a straight angle, and one that bends all the way around is reflex. Two angles that add up to exactly 90 degrees are complementary, and two that add up to exactly 180 degrees are supplementary — find the missing one by subtracting from 90 or from 180!", style: 'statement' },
  { text: "With the Shape Code cracked, Aria and Kabir grabbed their notebooks and Theta perched on Kabir's shoulder. Points, lines, rays, segments, and angles were hiding everywhere — from candy canes to constellations. Time to go investigate! Your turn now!", style: 'celebration' },
  // SIMULATE
  { text: 'Mission one — Shape Sort Mission! Look at each real-life object and sort it as a point, a line, a ray, or a line segment. Let\u2019s go!', style: 'statement' },
  { text: 'Mission two — Angle Builder Mission! Pick a rotation to build the exact type of angle Theta asks for, and watch it appear live.', style: 'statement' },
  { text: "Final mission — Angle Partner Mission! Pick a partner angle so the two angles add up exactly to the target. You've got this!", style: 'statement' },
  // PRACTICE — correct / wrong feedback
  { text: 'Excellent! You found it!', style: 'encouragement' },
  { text: 'Brilliant! Keep going!', style: 'encouragement' },
  { text: "That's exactly right! Well done!", style: 'encouragement' },
  { text: 'Not quite, but good try! Remember to look carefully at the shape or angle.', style: 'thinking' },
  { text: 'Almost! Double-check whether it\u2019s acute, right, obtuse, straight, or reflex and try again.', style: 'thinking' },
  // PRACTICE — Boss Battle
  { text: 'The Boss Battle begins! Answer the questions correctly to defeat the boss and claim your Angle Master trophy!', style: 'emphasis' },
  { text: 'You defeated the boss! The Golden Protractor Trophy is yours!', style: 'celebration' },
  // INTRO / reserved — not currently narrated on-screen, but pre-generated
  // for future use (e.g. if IntroScreen narration is wired in later).
  { text: "Let's join the Geometry Detectives and crack the case of the missing angle!", style: 'encouragement' },
];


// ── Helpers ───────────────────────────────────────────────────────────────
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 55);
}

// ── CLI args ──────────────────────────────────────────────────────────────
// node scripts/generate_audio.js --index 4
// node scripts/generate_audio.js --text "Hello there!" --style celebration
// node scripts/generate_audio.js --list                (show all phrases + indices)
function parseArgs() {
  const args = process.argv.slice(2);
  const out = {};
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--index') out.index = parseInt(args[++i], 10);
    if (args[i] === '--text') out.text = args[++i];
    if (args[i] === '--style') out.style = args[++i];
    if (args[i] === '--list') out.list = true;
  }
  return out;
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

// ── Main ──────────────────────────────────────────────────────────────────
(async () => {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
  const { index, text: cliText, style: cliStyle, list } = parseArgs();

  if (list) {
    phrases.forEach((p, i) => console.log(`[${i}] (${p.style}) ${p.text.slice(0, 70)}…`));
    return;
  }

  if (cliText) {
    const style = cliStyle || 'statement';
    const filename = `audio_${slugify(cliText)}.mp3`;
    const filePath = path.join(AUDIO_DIR, filename);
    console.log(`🎙  Generating single statement (${style}): "${cliText.slice(0, 60)}…"`);
    const buf = await generateAudio(cliText, style);
    fs.writeFileSync(filePath, buf);
    console.log(`✅  Saved: public/assets/audio/${filename}`);
    return;
  }

  if (Number.isInteger(index)) {
    const phrase = phrases[index];
    if (!phrase) {
      console.error(`❌  No phrase at index ${index}. Run with --list to see valid indices.`);
      return;
    }
    const filename = `audio_${slugify(phrase.text)}_${index}.mp3`;
    const filePath = path.join(AUDIO_DIR, filename);
    console.log(`🎙  Generating [${index}] ${phrase.style}: "${phrase.text.slice(0, 60)}…"`);
    const buf = await generateAudio(phrase.text, phrase.style);
    fs.writeFileSync(filePath, buf);
    console.log(`✅  Saved: public/assets/audio/${filename}`);
    console.log(`ℹ️   This single run does NOT rewrite audioMap.js — run without flags to regenerate the full map.`);
    return;
  }

  // No flags: full batch generation
  const audioMapEntries = [];
  let generated = 0;

  for (let i = 0; i < phrases.length; i++) {
    const { text, style } = phrases[i];
    const filename = `audio_${slugify(text)}_${i}.mp3`;
    const filePath = path.join(AUDIO_DIR, filename);
    const assetPath = `assets/audio/${filename}`;

    audioMapEntries.push([text, assetPath]);

    if (fs.existsSync(filePath)) {
      console.log(`⏭  Skipping (exists): ${filename}`);
      continue;
    }

    try {
      process.stdout.write(`🎙  Generating [${i + 1}/${phrases.length}] ${style}: "${text.slice(0, 48)}…" `);
      const buf = await generateAudio(text, style);
      fs.writeFileSync(filePath, buf);
      console.log(`✓ ${filename}`);
      generated++;
      await new Promise((r) => setTimeout(r, 400));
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
