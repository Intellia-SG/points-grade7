# Story Slide Images — `src/assets/story/`

These 4 images are the banner artwork shown at the top of each Story-phase
slide card ("Aria & Kabir's Geometry Detectives"). They are placeholders —
replace them with real artwork any time; the app hot-reloads automatically.

## Exact spec (matches the reference module 1:1)

| Property | Value |
|---|---|
| Dimensions | **1600 × 420 px** (landscape banner, ~3.8 : 1) |
| Format | PNG (JPG also works) |
| File names | `1.png`, `2.png`, `3.png`, `4.png` |
| Displayed size | Full card width × ~210px tall (desktop), scales down responsively on mobile — `object-fit: cover`, so keep the important subject matter vertically centered |
| Rounded corners | Top corners only (handled automatically by CSS — don't bake rounding into the image) |

If a file is missing or fails to load, the app automatically shows a
graceful "🖼️ Image coming soon" placeholder instead of breaking — see
`SlideImage` in `StoryPhase.jsx`.

## Suggested AI-image prompts

**1.png — Aria & Kabir's kite string comes down in a tangle**
> A bright, friendly cartoon illustration for a Grade 7 math app: two kids
> (a girl and a boy, ages ~12) kneeling on the grass looking at a tangled
> kite string with a few dots, a straight bit, and a loose trailing end,
> one looking puzzled and one looking curious, flat vector illustration
> style, vibrant indigo-purple palette, wide landscape composition.

**2.png — Theta the owl reveals the Shape Code**
> A friendly cartoon owl character wearing tiny round glasses, perched on
> a branch, pointing a wing at a floating chalkboard showing a dot, an
> arrow, and a double-arrow line labelled "point / ray / line," sparkle
> effects around the diagrams, flat vector illustration style, teal-blue
> palette, wide landscape composition.

**3.png — Five angle types compared side by side**
> A clean flat-vector infographic-style illustration showing five small
> angle diagrams in a row — a narrow acute angle, a perfect right-angle
> corner, a wide obtuse angle, a flat straight line, and a reflex angle
> curling past a straight line — each glowing softly in a different
> accent colour, playful and educational, warm gold palette, wide
> landscape composition.

**4.png — Aria & Kabir racing off to investigate**
> A joyful cartoon illustration of two kids cheering and running with
> notebooks and a magnifying glass, a small owl mascot flying beside
> them, confetti in the air, sunset colours, flat vector illustration
> style, green palette, wide landscape composition, no visible text.

## Replacing an image

Just overwrite `1.png` / `2.png` / `3.png` / `4.png` in this folder with
your new artwork at the same 1600×420px size — `StoryPhase.jsx` imports
them directly, so no other code changes are needed.
