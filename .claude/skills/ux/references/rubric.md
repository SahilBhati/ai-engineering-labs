# UX rubric

This is the **visual** half. The **cognitive** half is the C1–C10 benchmark
in `cognition.md`. A page passes only when both pass.

Score each criterion 1–5 from a desktop screenshot (and the page source if
needed). **Pass:** average ≥ 4 and no criterion below 3.

**Measure before you look.** Run `node scripts/contrast.mjs <page or css>` first.
If any check fails, Color scores at most 2, whatever the screenshot shows.
A downscaled screenshot hides 1px borders and small lightness steps, so judge
separation (cards, sidebar, controls) from a crop at 100% zoom, never from the
full-page thumbnail.

| # | Criterion | 5 looks like | 1 looks like |
| --- | --- | --- | --- |
| 1 | Hierarchy | Squint test: headline and primary action lead immediately | Everything competes at the same weight |
| 2 | Spacing rhythm | Values from one scale; groups clearly separated; generous section gaps | Arbitrary gaps; cramped; groups blur together |
| 3 | Alignment | Few strong vertical lines; consistent edges | Ragged edges; elements float |
| 4 | Typography | One scale, comfortable line length, clear heading/body contrast | Many sizes; long lines; weak heading contrast |
| 5 | Color | One accent used with restraint; regions and controls clearly separated; `contrast.mjs` passes in both themes; prose in ink, not muted | Gray on gray: layers, cards and controls blend; long text in muted color; any measured failure |
| 6 | Affordance | Interactive things look interactive; one obvious primary action | Can't tell what's clickable; several "primary" buttons |
| 7 | Wayfinding | You know where you are, what's here and what's next (nav state, breadcrumbs, progress) | No current-location cue; dead ends |
| 8 | Density | Right amount per screen for the task; nothing important below a fold for no reason | Wall of content, or a sparse page with no substance |
| 9 | Motion | Purposeful, fast, respects reduced motion (or none needed) | Decorative, slow, or janky motion |
| 10 | Identity | A detail only this subject would have; doesn't read as a template | Generic template look |

## Report format

```
Visual: 1 H 4 · 2 S 3 · 3 A 4 · … · avg 3.7 (fail: Spacing 3, Identity 2)
Cognitive: 41/50 = 82% (fail: C2 words ×4 steps, C3 terms ×3, C8 orientation ×2)
Top fixes (highest impact first):
1. <what> → <concrete change, e.g. "section padding 48px → 96px; tokens --space-12">
2. …
3. …
```

Fixes name the element, the change, and the token or value. "Make it pop" is
not a fix.
