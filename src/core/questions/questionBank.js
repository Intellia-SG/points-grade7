// src/core/questions/questionBank.js
// Procedural question generator — 100 questions, 10 types, 10 worlds
// Topic: Points, Lines, Rays, Line Segments & Angles — naming and
// classifying the basic building blocks of geometry, and finding missing
// angles using complementary (sum to 90°) and supplementary (sum to 180°)
// angle pairs (Grade 7 geometry basics).
import { WORLDS, BADGES } from '../../config/worlds.config.js';

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

const NAMES = ['Maya', 'Zayn', 'Priya', 'Dev', 'Aisha', 'Sam', 'Ivy', 'Omar', 'Nora', 'Kai'];

function fmtDeg(n) { return `${n}°`; }
function fmtDegOpts(nums, correct) {
  return { options: nums.map((n) => fmtDeg(n)), correctAnswer: fmtDeg(correct) };
}
function fmtPlainOpts(nums, correct) {
  return { options: nums.map((n) => `${n}`), correctAnswer: `${correct}` };
}

// Distractor spread scales with difficulty, but is always capped to what
// the given [min, max] range can actually support — this matters for
// narrow ranges like figure counts (2–9) as much as it does for wide
// ranges like degree values (1–359). If the stepped offsets still can't
// fill 4 options (a very narrow range), we fall back to simply sampling
// whatever other integers exist in range so a real 4-option set is
// always produced.
function numOptsAround(correct, diff, { min = 1, max = 359 } = {}) {
  const range = Math.max(1, max - min);
  const base = diff === 1 ? 3 : diff === 2 ? 5 : 8;
  const step = Math.max(1, Math.min(base, Math.floor(range / 5)));
  const opts = new Set([correct]);
  const offsets = shuffleArray([step, -step, 2 * step, -2 * step, 3 * step, -3 * step]);
  for (const off of offsets) {
    if (opts.size >= 4) break;
    const c = correct + off;
    if (c >= min && c <= max) opts.add(c);
  }
  if (opts.size < 4) {
    const pool = shuffleArray(
      Array.from({ length: range + 1 }, (_, i) => min + i).filter((n) => !opts.has(n))
    );
    for (const n of pool) {
      if (opts.size >= 4) break;
      opts.add(n);
    }
  }
  return shuffleArray([...opts]).slice(0, 4);
}

// ── Per-world flavour: every world's practice questions are dressed in
// that world's own real-life objects, so Candy Land is always about
// candies, Starlight Sky is always about stars, and so on — the theme
// actually matches the world title throughout. ─────────────────────────────
const WORLD_CONTEXTS = [
  { // 0 Candy Land 🍭
    pointThing: 'a single sprinkle sitting on top of a cupcake',
    lineThing: 'an endless string of twinkling candy lights, stretching forever in both directions',
    rayThing: 'a beam of light shining out of the Lollipop Lighthouse in one direction, forever',
    segmentThing: 'a candy cane stick held tight between two hands',
    angleThing: "the bend at the top of a candy cane hook",
    sceneNoun: 'peppermint sunburst', sceneIcon: '🍬',
    compareNounA: "the peppermint swirl's angle", compareNounB: "the candy cane hook's angle",
    wordGoalNoun: 'a giant gummy bear trophy',
  },
  { // 1 Starlight Sky 🌌
    pointThing: 'a single twinkling star',
    lineThing: 'the endless horizon line where the sky meets the sea',
    rayThing: "a shooting star's trail, blazing off in one direction, forever",
    segmentThing: 'the straight line drawn between two stars in a constellation',
    angleThing: 'the bend where two constellation lines meet',
    sceneNoun: 'starburst constellation', sceneIcon: '⭐',
    compareNounA: "the Big Dipper's handle angle", compareNounB: "the Orion's Belt angle",
    wordGoalNoun: 'a telescope badge',
  },
  { // 2 Kite Festival 🪁
    pointThing: 'the knot tied into the kite string',
    lineThing: 'the endless line of the horizon behind the kites',
    rayThing: 'a beam of sunlight glinting off a kite in one direction, forever',
    segmentThing: 'the kite string tied tight between two hands',
    angleThing: 'the corner where two kite-frame sticks cross',
    sceneNoun: 'kite frame', sceneIcon: '🪁',
    compareNounA: "the red kite's tail angle", compareNounB: "the blue kite's tail angle",
    wordGoalNoun: 'a champion kite ribbon',
  },
  { // 3 City Streets 🏙️
    pointThing: 'the exact spot where two roads cross',
    lineThing: 'a perfectly straight highway that never ends',
    rayThing: "a street lamp's beam shining down in one direction, forever",
    segmentThing: 'the road between two traffic lights',
    angleThing: 'the corner where two streets meet',
    sceneNoun: 'street intersection', sceneIcon: '🚦',
    compareNounA: "Main Street's corner angle", compareNounB: "Oak Street's corner angle",
    wordGoalNoun: 'a city planner badge',
  },
  { // 4 Art Studio 🎨
    pointThing: 'a single dot of paint on the canvas',
    lineThing: 'a ruler line drawn all the way across the page and beyond',
    rayThing: 'a ray of light in a painting, shining from the sun in one direction, forever',
    segmentThing: 'a straight brushstroke drawn between two dots',
    angleThing: 'the bend where two brushstrokes meet in a painting',
    sceneNoun: 'sunburst painting', sceneIcon: '🖌️',
    compareNounA: 'the wing angle in the bird painting', compareNounB: 'the roof angle in the house painting',
    wordGoalNoun: 'a blue ribbon for Best Artwork',
  },
  { // 5 Sports Field ⚽
    pointThing: 'the exact spot marked for a penalty kick',
    lineThing: 'the sideline, stretching on forever in both directions',
    rayThing: 'a floodlight beam shining onto the field in one direction, forever',
    segmentThing: 'the goal line between the two goalposts',
    angleThing: 'the angle of a corner kick',
    sceneNoun: 'goalpost frame', sceneIcon: '🥅',
    compareNounA: 'the corner-kick angle', compareNounB: 'the free-kick angle',
    wordGoalNoun: 'a team MVP medal',
  },
  { // 6 Robot Workshop 🤖
    pointThing: 'a single solder joint on the circuit board',
    lineThing: 'a circuit trace that runs forever in both directions on the diagram',
    rayThing: "a robot's laser sensor beam shooting out in one direction, forever",
    segmentThing: "one segment of the robot's arm between two joints",
    angleThing: "the bend at the robot's elbow joint",
    sceneNoun: 'robot sensor array', sceneIcon: '🔧',
    compareNounA: "the robot's elbow angle", compareNounB: "the robot's wrist angle",
    wordGoalNoun: 'a robotics engineer badge',
  },
  { // 7 Amusement Park 🎡
    pointThing: 'the center hub of the Ferris wheel',
    lineThing: 'the horizon seen from the top of the Ferris wheel, stretching forever',
    rayThing: 'a searchlight beam sweeping from the park gate in one direction, forever',
    segmentThing: 'one spoke of the Ferris wheel, from the hub to the rim',
    angleThing: 'the tilt angle of a swinging ride',
    sceneNoun: 'Ferris wheel', sceneIcon: '🎡',
    compareNounA: "the roller coaster's steepest angle", compareNounB: "the Ferris wheel car's tilt angle",
    wordGoalNoun: 'an unlimited ride pass',
  },
  { // 8 Treehouse Adventure 🌳
    pointThing: 'the exact spot where the rope is tied to the branch',
    lineThing: 'the tree line on the horizon, stretching forever',
    rayThing: 'a rope thrown up into the tree, disappearing upward in one direction, forever',
    segmentThing: 'one rung of the treehouse ladder',
    angleThing: 'the angle where the ladder leans against the tree',
    sceneNoun: 'treehouse ladder', sceneIcon: '🪜',
    compareNounA: "the ladder's leaning angle", compareNounB: "the branch fork's angle",
    wordGoalNoun: 'a treehouse explorer badge',
  },
  { // 9 Space Station 🚀
    pointThing: 'the exact docking point on the space station',
    lineThing: "a satellite's orbit path, circling forever in both directions",
    rayThing: "a satellite's signal beam, transmitting in one direction, forever",
    segmentThing: 'one edge of a solar panel',
    angleThing: 'the tilt angle of a solar panel',
    sceneNoun: 'solar panel array', sceneIcon: '🛰️',
    compareNounA: "the solar panel's tilt angle", compareNounB: "the docking arm's angle",
    wordGoalNoun: 'an astronaut mission patch',
  },
];

const ANGLE_CATEGORIES = ['Acute', 'Right', 'Obtuse', 'Straight', 'Reflex'];
function degreeFor(category) {
  switch (category) {
    case 'Acute':   return randInt(10, 85);
    case 'Right':   return 90;
    case 'Obtuse':  return randInt(95, 175);
    case 'Straight': return 180;
    case 'Reflex':  return randInt(185, 350);
    default: return randInt(10, 170);
  }
}
function categoryFor(deg) {
  if (deg === 90) return 'Right';
  if (deg === 180) return 'Straight';
  if (deg < 90) return 'Acute';
  if (deg < 180) return 'Obtuse';
  return 'Reflex';
}
// Now that AngleDiagram centers the vertex and supports reflex arcs (>180°),
// pass the true degree value so straight (180°) and reflex (>180°) angles
// look visually accurate as well as carrying accurate labels.
function visualDegFor(deg) {
  return deg;
}

// ═══════════════════════════════════════════════════════════════════
// Q1: Identify the Figure (Point / Line / Ray / Line Segment)
// ═══════════════════════════════════════════════════════════════════
function genQ1(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const world = WORLDS[worldId];
  const kind = pick(['point', 'line', 'ray', 'segment']);
  const thing = kind === 'point' ? ctx.pointThing : kind === 'line' ? ctx.lineThing : kind === 'ray' ? ctx.rayThing : ctx.segmentThing;
  const correctAnswer = kind === 'point' ? 'Point' : kind === 'line' ? 'Line' : kind === 'ray' ? 'Ray' : 'Line Segment';
  const explanations = {
    point: 'A point is an exact location with no length, width, or size — just a dot.',
    line: 'A line extends forever in both directions and has no endpoints at all.',
    ray: 'A ray starts at one endpoint and extends forever in only one direction.',
    segment: 'A line segment has two definite endpoints, so unlike a line or a ray, it can be measured.',
  };
  return {
    id, type: 'identify_figure', world: worldId, difficulty: diff,
    questionText: `${ctx.sceneIcon} ${world.name}: Picture ${thing}. What kind of geometric figure is this?`,
    visual: 'geo_figure',
    figure: { kind, labelA: 'A', labelB: 'B' },
    options: shuffleArray(['Point', 'Line', 'Ray', 'Line Segment']),
    correctAnswer,
    hint1: 'Ask yourself: does it stop, or does it keep going forever — and if it keeps going, in how many directions?',
    explanation: explanations[kind],
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q2: Name It Correctly (ray notation — order matters!)
// ═══════════════════════════════════════════════════════════════════
function genQ2(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const world = WORLDS[worldId];
  return {
    id, type: 'name_notation', world: worldId, difficulty: diff,
    questionText: `${ctx.sceneIcon} ${world.name}: This figure starts at point A (the dot) and shoots off forever through point B — like ${ctx.rayThing}. Which name correctly names it?`,
    visual: 'geo_figure',
    figure: { kind: 'ray', labelA: 'A', labelB: 'B' },
    options: shuffleArray(['Ray AB', 'Ray BA', 'Line AB', 'Line Segment AB']),
    correctAnswer: 'Ray AB',
    hint1: "A ray's name always starts with its endpoint — the letter where it begins comes first.",
    explanation: 'A ray is named starting from its endpoint: this ray begins at A and passes through B, so it is Ray AB — Ray BA would name a completely different ray starting at B.',
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q3: Classify the Angle (acute / right / obtuse / straight / reflex)
// ═══════════════════════════════════════════════════════════════════
function genQ3(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const world = WORLDS[worldId];
  const category = pick(ANGLE_CATEGORIES);
  const deg = degreeFor(category);
  const others = shuffleArray(ANGLE_CATEGORIES.filter((c) => c !== category)).slice(0, 3);
  const options = shuffleArray([category, ...others]);
  return {
    id, type: 'angle_type', world: worldId, difficulty: diff,
    questionText: `${ctx.sceneIcon} ${world.name}: ${ctx.angleThing} measures ${deg}°. What type of angle is this?`,
    visual: 'angle_single',
    angle: { measure: visualDegFor(deg), label: fmtDeg(deg), vertexLabel: 'V' },
    options,
    correctAnswer: category,
    hint1: 'Acute < 90° · Right = 90° · Obtuse: 90°–180° · Straight = 180° · Reflex > 180°.',
    explanation: `${deg}° is ${category === 'Right' ? 'exactly 90°, so it is a right angle' : category === 'Straight' ? 'exactly 180°, so it is a straight angle' : category === 'Acute' ? 'less than 90°, so it is acute' : category === 'Obtuse' ? 'between 90° and 180°, so it is obtuse' : 'more than 180°, so it is reflex'}.`,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q4: Missing Complementary Angle (two angles that sum to 90°)
// ═══════════════════════════════════════════════════════════════════
function genQ4(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const world = WORLDS[worldId];
  const cap = diff === 1 ? 70 : diff === 2 ? 78 : 85;
  const a = randInt(10, cap);
  const missing = 90 - a;
  return {
    id, type: 'missing_angle_complementary', world: worldId, difficulty: diff,
    questionText: `${ctx.sceneIcon} ${world.name}: Two angles at ${ctx.angleThing} are complementary. One measures ${a}°. What does the other one measure?`,
    visual: 'angle_pair',
    anglePair: { totalVisual: 90, firstVisual: a, firstLabel: fmtDeg(a), secondLabel: '?', vertexLabel: 'V' },
    hint1: 'Complementary angles always add up to exactly 90°.',
    explanation: `Complementary angles sum to 90°, so 90° − ${a}° = ${missing}°.`,
    ...fmtDegOpts(numOptsAround(missing, diff, { min: 1, max: 89 }), missing),
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q5: Missing Supplementary Angle (two angles that sum to 180°)
// ═══════════════════════════════════════════════════════════════════
function genQ5(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const world = WORLDS[worldId];
  const cap = diff === 1 ? 140 : diff === 2 ? 160 : 170;
  const a = randInt(20, cap);
  const missing = 180 - a;
  return {
    id, type: 'missing_angle_supplementary', world: worldId, difficulty: diff,
    questionText: `${ctx.sceneIcon} ${world.name}: Two angles at ${ctx.angleThing} are supplementary. One measures ${a}°. What does the other one measure?`,
    visual: 'angle_pair',
    anglePair: { totalVisual: 180, firstVisual: a, firstLabel: fmtDeg(a), secondLabel: '?', vertexLabel: 'V' },
    hint1: 'Supplementary angles always add up to exactly 180°.',
    explanation: `Supplementary angles sum to 180°, so 180° − ${a}° = ${missing}°.`,
    ...fmtDegOpts(numOptsAround(missing, diff, { min: 1, max: 179 }), missing),
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q6: Compare the Angles (which is bigger?)
// ═══════════════════════════════════════════════════════════════════
function genQ6(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const world = WORLDS[worldId];
  const spread = diff === 1 ? 40 : diff === 2 ? 25 : 12;
  const measureA = randInt(20, 160);
  let measureB = measureA + (Math.random() < 0.5 ? 1 : -1) * randInt(6, spread + 6);
  measureB = Math.max(10, Math.min(170, measureB));
  if (measureB === measureA) measureB = measureA >= 160 ? measureA - 10 : measureA + 10;
  const correctAnswer = measureA > measureB ? ctx.compareNounA : ctx.compareNounB;
  return {
    id, type: 'compare_angles', world: worldId, difficulty: diff,
    questionText: `${ctx.sceneIcon} ${world.name}: ${ctx.compareNounA} measures ${measureA}°, and ${ctx.compareNounB} measures ${measureB}°. Which angle is bigger?`,
    visual: 'angle_compare',
    compare: { labelA: ctx.compareNounA, measureA, labelB: ctx.compareNounB, measureB },
    options: [ctx.compareNounA, ctx.compareNounB],
    correctAnswer,
    hint1: 'A bigger degree number always means a wider, more "open" angle.',
    explanation: `${measureA}° ${measureA > measureB ? '>' : '<'} ${measureB}°, so ${correctAnswer} is bigger.`,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q7: True or False (geometry facts)
// ═══════════════════════════════════════════════════════════════════
const TF_BANK = [
  { statement: 'A point has no length, width, or size.', answer: 'True' },
  { statement: 'A line has exactly two endpoints.', answer: 'False' },
  { statement: 'A ray extends forever in only one direction.', answer: 'True' },
  { statement: 'A ray extends forever in both directions.', answer: 'False' },
  { statement: 'A line segment has two definite endpoints, so it can be measured.', answer: 'True' },
  { statement: 'An acute angle always measures less than 90°.', answer: 'True' },
  { statement: 'A right angle measures exactly 180°.', answer: 'False' },
  { statement: 'A right angle measures exactly 90°.', answer: 'True' },
  { statement: 'Two complementary angles always add up to 90°.', answer: 'True' },
  { statement: 'Two supplementary angles always add up to 90°.', answer: 'False' },
  { statement: 'Two supplementary angles always add up to 180°.', answer: 'True' },
  { statement: 'A reflex angle is always more than 180°.', answer: 'True' },
  { statement: 'A straight angle looks like a perfectly straight line.', answer: 'True' },
  { statement: 'An obtuse angle can measure exactly 90°.', answer: 'False' },
];
function genQ7(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const world = WORLDS[worldId];
  const item = pick(TF_BANK);
  const speaker = pick(NAMES);
  return {
    id, type: 'true_false_geometry', world: worldId, difficulty: diff,
    questionText: `${ctx.sceneIcon} ${world.name}: ${speaker} says, "${item.statement}" Is ${speaker} right?`,
    visual: 'sentence',
    options: ['True', 'False'],
    correctAnswer: item.answer,
    hint1: 'Picture the definition in your head before you decide.',
    explanation: `"${item.statement}" is ${item.answer}.`,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q8: Word Problem (complementary/supplementary reasoning, story-framed)
// ═══════════════════════════════════════════════════════════════════
function genQ8(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const world = WORLDS[worldId];
  const name = pick(NAMES);
  const useComplementary = Math.random() < 0.5;
  const total = useComplementary ? 90 : 180;
  const cap = useComplementary
    ? (diff === 1 ? 70 : diff === 2 ? 80 : 85)
    : (diff === 1 ? 140 : diff === 2 ? 160 : 170);
  const a = randInt(useComplementary ? 10 : 20, cap);
  const missing = total - a;
  return {
    id, type: 'word_problem_geometry', world: worldId, difficulty: diff,
    questionText: `${ctx.sceneIcon} ${world.name}: ${name} is designing ${ctx.wordGoalNoun}. Two angles in the design are ${useComplementary ? 'complementary' : 'supplementary'}, and one of them measures ${a}°. What must the other angle measure for the design to fit together perfectly?`,
    visual: 'sentence',
    hint1: useComplementary ? 'Complementary angles add up to 90°.' : 'Supplementary angles add up to 180°.',
    explanation: `${useComplementary ? 'Complementary' : 'Supplementary'} angles sum to ${total}°, so ${total}° − ${a}° = ${missing}°.`,
    ...fmtDegOpts(numOptsAround(missing, diff, { min: 1, max: total - 1 }), missing),
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q9: Count in the Figure (how many segments/rays share one point?)
// ═══════════════════════════════════════════════════════════════════
function genQ9(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const world = WORLDS[worldId];
  const spokeCount = diff === 1 ? randInt(3, 4) : diff === 2 ? randInt(4, 5) : randInt(5, 6);
  const spokeType = pick(['segment', 'ray']);
  const extraPoints = randInt(1, 3);
  const spokeWord = spokeType === 'ray' ? 'rays' : 'line segments';
  return {
    id, type: 'count_in_figure', world: worldId, difficulty: diff,
    questionText: `${ctx.sceneIcon} ${world.name}: Look at this ${ctx.sceneNoun} — how many ${spokeWord} meet at the center point O? (Don't count the separate scattered points in the corner.)`,
    visual: 'figure_scene',
    scene: { spokeCount, spokeType, extraPoints, hubLabel: 'O', icon: ctx.sceneIcon },
    hint1: `Count each ${spokeType === 'ray' ? 'ray' : 'segment'} that touches point O — they all share that one starting point.`,
    explanation: `All ${spokeCount} ${spokeWord} share the same point O, so the answer is ${spokeCount}.`,
    ...fmtPlainOpts(numOptsAround(spokeCount, diff, { min: 2, max: 9 }), spokeCount),
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q10: Interpret the Diagram (correct angle notation — vertex in the middle)
// ═══════════════════════════════════════════════════════════════════
function genQ10(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const world = WORLDS[worldId];
  const deg = randInt(20, 160);
  return {
    id, type: 'interpret_diagram', world: worldId, difficulty: diff,
    questionText: `${ctx.sceneIcon} ${world.name}: The diagram shows ray VA and ray VB meeting at point V, forming an angle of ${deg}°. Which is the correct name for this angle?`,
    visual: 'angle_single',
    angle: { measure: visualDegFor(deg), label: fmtDeg(deg), vertexLabel: 'V', arm1Label: 'B', arm2Label: 'A' },
    options: shuffleArray(['∠AVB', '∠VAB', '∠ABV', '∠BAV']),
    correctAnswer: '∠AVB',
    hint1: "In angle notation, the vertex letter always sits in the middle.",
    explanation: 'The vertex (where the two rays meet) is V, and in angle notation the vertex letter always goes in the middle — so the angle is correctly named ∠AVB (or equivalently ∠BVA).',
  };
}

const TYPES = [
  ['identify_figure', genQ1],
  ['name_notation', genQ2],
  ['angle_type', genQ3],
  ['missing_angle_complementary', genQ4],
  ['missing_angle_supplementary', genQ5],
  ['compare_angles', genQ6],
  ['true_false_geometry', genQ7],
  ['word_problem_geometry', genQ8],
  ['count_in_figure', genQ9],
  ['interpret_diagram', genQ10],
];

// Every world gets exactly one of each of the 10 question types, so a
// world's practice pool is always fully themed to that world's title
// (Candy Land → candies, Starlight Sky → stars, etc.) — 10 worlds × 10
// types = 100 questions total.
export function generateSessionQuestions() {
  const all = [];
  let counter = 1;
  for (let w = 0; w < 10; w++) {
    for (let t = 0; t < TYPES.length; t++) {
      const [type, genFn] = TYPES[t];
      const diff = ((w + t) % 3) + 1;
      all.push(genFn(`${type}_${counter++}`, w, diff));
    }
  }
  return shuffleArray(all);
}

export const BADGE_TESTS = {
  first_solve:    (s) => s.totalScore > 0,
  hot_streak:     (s) => s.maxStreak >= 5,
  mission_star:   (s) => s.simulateDone,
  math_master:    (s) => s.totalQuestions > 0 && s.totalScore / s.totalQuestions >= 0.8,
  perfect_score:  (s) => s.worldResults.some((w) => w && w.correct === w.total),
  boss_slayer:    (s) => s.bossWon,
  full_journey:   (s) => s.reflectDone,
};

export function checkBadges(sessionState) {
  return BADGES.filter((b) => (BADGE_TESTS[b.id] ? BADGE_TESTS[b.id](sessionState) : false));
}

export function scoreAnswer({ isCorrect, isFirstTry, streak }) {
  if (!isCorrect) return { xp: 0, newStreak: 0 };
  let xp = isFirstTry ? 10 : 5;
  const newStreak = streak + 1;
  if (newStreak >= 5 && newStreak % 5 === 0) xp += 5;
  return { xp, newStreak };
}

export function calcStars(correctCount, totalCount = 10) {
  const pct = totalCount > 0 ? correctCount / totalCount : 0;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}

export function isWorldUnlocked() {
  return true; // direct phase/world switching is allowed throughout
}
