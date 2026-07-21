# SCT_WD_2 — Take: a scene timer for filmmakers (Stopwatch)
**Live demo:** https://sct-wd-2-take.vercel.app

Task 2 of the Web Development internship at SkillCraft Technology.

## The idea

A stopwatch framed around filmmaking: "laps" are **Takes**, tracked and
displayed as you go — the actual requirement for this task.

## Core requirements

- Start, Pause, Reset
- Track and display each take's time and the running total (split)
- Accurate, drift-free timing

## How the timing stays accurate

`src/hooks/useStopwatch.js` never counts ticks. Elapsed time is always
computed as `(now - startTimestamp) + accumulatedTime`, using
`performance.now()`. This means it can't silently drift if a tick is
delayed — the next read always recomputes the correct value from real
timestamps.

## Why the ticking display doesn't cause lag

The elapsed time is deliberately **not** stored as shared React state.
It's exposed as a function, `getElapsedMs()`. Only `Timer.jsx` calls this
inside its own `requestAnimationFrame` loop and keeps its own local state —
so only the digits and ring re-render every frame. The buttons and takes
list only re-render when something actually changes (a take is added, or
you start/pause/reset).

## A couple of extra touches, kept deliberately small

- Once there are 3+ takes, the fastest is highlighted green and the
  slowest red, plus a running average — a small, low-risk addition on top
  of the core requirement, not a separate feature.
- Keyboard shortcuts: `Space` (start/pause), `L` (take), `R` (reset).

## Tech stack

React 18, Vite, Tailwind CSS, a small amount of Framer Motion (button
label transition, takes list entrance animation only — nothing tied to
per-frame updates).

## Run locally

```bash
npm install
npm run dev
```

## What I learned

- Why storing a frequently-updating value in a shared/parent state
  causes the whole component tree to re-render, and how isolating it
  inside the one component that actually needs it fixes that.
- A `setInterval`-based timer drifts because ticks can be delayed or
  skipped; recomputing elapsed time from a fixed start timestamp avoids
  that entirely.
