// src/features/story/storyScripts/slides.js
// Strictly 3 Sections (A, B, C) aligned 1-to-1 with Simulation Stations A, B, and C,
// with 1:1 text parity to Alice's pre-generated narration in audioMap.js.
import storyA from '../../../assets/story/story_a.jpg';
import storyB from '../../../assets/story/story_b.jpg';
import storyC from '../../../assets/story/story_c.jpg';

export const STORY_SLIDES = [
  {
    section: 'A',
    panel: 1,
    badge: 'Section A · Shape Code',
    title: 'Points, Lines, Rays & Line Segments',
    text: "Theta the owl swooped down with the squad's first tool: the Shape Code. A POINT is just an exact spot, with no length at all. A LINE goes on forever in both directions, like an endless piece of string. A RAY starts at one point and shoots off forever in only one direction, like a beam of sunlight. And a LINE SEGMENT has two definite endpoints, like the kite string tied between your two hands — it's the only one you can actually measure!",
    highlight: '📏 Point = exact spot · Line = endless both ways · Ray = endless one way · Segment = measurable, 2 ends',
    character: 'Theta the Owl',
    characterEmoji: '🦉',
    bubble: 'Our kite string stops at both hands — so it is a measurable line segment, not a ray!',
    image: storyA,
    imageAlt: 'Aria, Kabir, and Theta exploring a kite string segment, lantern ray, and straight horizon railway line',
  },
  {
    section: 'B',
    panel: 2,
    badge: 'Section B · Angle Types & Pairs',
    title: 'Angles & Angle Pairs in Degrees',
    text: "When two rays meet at a shared point, said Theta, they form an ANGLE, measured in degrees. A tiny angle is ACUTE (less than 90°), a perfect corner is RIGHT (90°), a wide angle is OBTUSE (90°–180°), a flat straight line is STRAIGHT (180°), and one that bends all the way around is REFLEX (over 180°). Two angles that add up to 90° are COMPLEMENTARY; two that add up to 180° are SUPPLEMENTARY — find the missing one by subtracting from 90° or 180°!",
    highlight: '📐 Acute < 90° · Right = 90° · Obtuse: 90°–180° · Straight = 180° · Reflex > 180°',
    character: 'Kabir',
    characterEmoji: '🧑‍🔧',
    bubble: 'Watch the lighthouse beam curl past 180° — that wide sweep is a reflex angle!',
    image: storyB,
    imageAlt: 'Theta with a golden protractor showing acute, right, obtuse, straight, and reflex angles across the harbor',
  },
  {
    section: 'C',
    panel: 3,
    badge: 'Section C · Real-World Mission',
    title: 'Angle Pairs & Real-World Investigation',
    text: "With the Shape Code cracked, Aria and Kabir grabbed their notebooks and Theta perched on Kabir's shoulder. Points, lines, rays, segments, and angles were hiding everywhere — from park kite strings and harbor cranes to eco-city solar roofs and straight street ramps. Time to go investigate your three lab stations!",
    highlight: '🧩 Complementary add to 90° (90° − a) · Supplementary add to 180° (180° − a)',
    character: 'Aria',
    characterEmoji: '🕵️‍♀️',
    bubble: 'If one solar roof angle is 32°, its complementary partner must be 90° − 32° = 58°!',
    image: storyC,
    imageAlt: 'Aria, Kabir, and Theta inspecting complementary 90-degree solar panels and supplementary 180-degree railing angles',
  },
];
