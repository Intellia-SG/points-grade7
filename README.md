# Points, Lines & Angles — Geometry Detectives

Interactive Grade 7 Math module teaching students to **identify and name
points, lines, rays, and line segments**, and to **classify and solve for
missing angles** (acute, right, obtuse, straight, reflex, complementary,
supplementary) — through story, hands-on missions, and gamified practice
across candy canes, starlit skies, kite festivals, city streets, and more.

Built with the same architecture, styling, and 5-phase learning flow as
the reference module: **Wonder → Story → Simulate → Practice → Reflect**.

## Quick start

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
```

## What's inside

- **Wonder** — 5 curiosity-hook questions about points, lines, rays,
  segments, and angles in everyday life (a tangled kite string, a
  complementary-angle puzzle, star constellations, a Ferris-wheel spoke,
  and why exact names matter), plus an "I Wonder! / I Think I Know! /
  Wow!" reaction row before revealing the CTA.
- **Story** — "Aria & Kabir's Geometry Detectives", a 4-slide story
  introducing the **Shape Code** (point / line / ray / line segment) and
  the **angle types + complementary/supplementary rule** — narrated by
  Theta the owl — and it feeds directly into the 3 Simulate missions
  below.
- **Simulate** — 3 hands-on, low-pressure, story-connected **quest
  missions** (build-and-check gameplay with a hint toggle, not plain
  multiple choice, and no hard penalty for a wrong first try):
  1. **🪁 Shape Sort Mission** — look at a real-life object (a kite
     knot, a shooting star's trail, a candy cane stick…) and tap the
     bucket — Point, Line, Ray, or Segment — it belongs in.
  2. **📐 Angle Builder Mission** — pick a rotation from a set of degree
     chips to build the exact angle TYPE requested, with a live SVG
     protractor preview that updates the moment you tap.
  3. **🌗 Angle Partner Mission** — one angle is fixed; pick its partner
     so the two add up exactly to 90° (complementary) or 180°
     (supplementary), with a live running sum that turns green the
     moment it balances.
- **Practice** — 100 procedurally-generated questions (10 types × 10
  themed worlds) across 4 modes (Guided, Independent, Timed, Boss
  Battle). Every world's questions are dressed in that world's own real
  objects — Candy Land is always about candies, Starlight Sky is always
  about stars, Kite Festival is always about kites, and so on — so the
  theme actually matches the world title throughout.
- **Reflect** — recap quiz, key takeaways, and a confidence check-in.

## The 10 practice question types

1. Identify the Figure — Point / Line / Ray / Line Segment, from a
   themed real-world description
2. Name It Correctly — ray notation (why "Ray AB" ≠ "Ray BA")
3. Classify the Angle — Acute / Right / Obtuse / Straight / Reflex
4. Missing Complementary Angle — two angles summing to 90°
5. Missing Supplementary Angle — two angles summing to 180°
6. Compare the Angles — which of two named angles is bigger
7. True or False — geometry definition checks
8. Word Problem — complementary/supplementary reasoning in a themed story
9. Count in the Figure — how many segments/rays share one point
10. Interpret the Diagram — correct angle notation (vertex letter in the
    middle: ∠AVB)

## Accessibility & UX

- Base type scale is bumped well above typical defaults (`html { font-
  size: 118%; }`), with an additional `.game-scale` override layer that
  makes Simulate + Practice screens (the "games") render even larger
  text, bigger buttons, and bigger tap targets than the rest of the app.
- Home and Audio controls are **relocated to independent, fixed screen
  corners** (top-left / top-right) rather than crowding a single centre
  row, so the phase-navigation pill stays uncluttered on narrow phones
  and both controls stay one-thumb reachable.
- Fully responsive down to 360px width, with `prefers-reduced-motion`
  and safe-area-inset support for notched phones.
- A `.dyslexia-theme` body class (see `src/styles/themes/dyslexia.css`)
  swaps question/story text to a more dyslexia-friendly font stack.

## Story image spec

See `src/assets/story/README.md` for the exact 1600×420px banner spec
and suggested AI-image prompts for replacing the 4 placeholder images.

## Project structure

Same architecture as the reference module — `src/config` (worlds,
characters, audio), `src/core` (audio engine, question generation),
`src/features/{wonder,story,simulate,practice,reflect}`, `src/components`
(shared UI + SVG diagrams), `src/styles` (design tokens + global CSS).
