# AGENTS.md

This file defines the required implementation contract for the "Code Execution Visualizer" demo in this repository.

## 1) Product Goal

Build a semantic-zoom visualization of merge sort execution with one continuous depth axis (`zDepth: 0 -> 3000`):

1. L1 (`0-999`): macro topology of array split
2. L2 (`1000-1999`): source-code view (merge method)
3. L3 (`2000-3000`): runtime memory snapshot (`i`, `j`, `k`, arrays)

The transition must feel physically continuous, not page-switched.

## 2) Non-Negotiable Rules

1. Disable native vertical scrolling behavior for the experience.
2. Capture wheel input globally and map it to `zDepth` with clamping to `[0, 3000]`.
3. Keep all 3 layers mounted and stacked with absolute positioning.
4. Do not use conditional mount/unmount to swap layers.
5. Use Framer Motion transforms (`useTransform`) for cross-fade and scale transitions.
6. L3 snapshot index must be derived from continuous depth using:
   `activeStepIndex = max(0, floor((zDepth - 2000) / 100))`
7. If step index exceeds snapshot length, pin to the last snapshot.

## 3) Required Stack

- Vite + React
- Framer Motion
- Tailwind CSS
- `@use-gesture/react` (or equivalent wheel gesture handling)
- `lucide-react` (for consistent iconography if icons are used)

## 4) Required File Structure

Use this split to keep concerns isolated:

- `src/App.jsx` - global depth controller and orchestration
- `src/MacroTopology.jsx` - L1 rendering only
- `src/AstCode.jsx` - L2 rendering only
- `src/MemorySnapshot.jsx` - L3 rendering only
- `src/mockData.js` - flattened static/mock data
- `src/index.css` - Tailwind base and global surface styles

Avoid monolithic single-file implementation.

## 5) Canonical State Model

- Core state:
  - `rawZ` (`MotionValue<number>`)
  - `smoothZ` (`useSpring(rawZ, ...)`) for visual continuity
- Derived state:
  - `activeStepIndex` from `smoothZ`
  - `currentSnapshot` from `mockData.l3_memory_snapshots`
  - `activeLine` from snapshot metadata

Keep `zDepth` as the single source of truth for scene progression.

## 6) Canonical Transition Mapping

Use these ranges unless product changes are explicitly requested:

- L1:
  - `scale: [0, 800, 1000] -> [1, 2, 3]`
  - `opacity: [800, 1000] -> [1, 0]`
- L2:
  - `scale: [800, 1000, 1800, 2000] -> [0.8, 1, 1, 2]`
  - `opacity: [800, 1000, 1800, 2000] -> [0, 1, 1, 0.2]`
- L3:
  - `opacity: [1800, 2000] -> [0, 1]`

Maintain overlap in transition windows to guarantee smooth cross-fade.

## 7) Data Contract (Flattened)

`mockData` should remain flat and predictable:

- `viewport_thresholds`
- `l1_topology`
- `l2_source_code`
- `l3_memory_snapshots[]` with:
  - `step`
  - `active_line` or `line`
  - `pointers` (`i`, `j`, `k`)
  - arrays (`left/right/arr` or equivalent)

Do not deeply nest mutable runtime structures.

## 8) Visual Language

- Font priority: `SF Pro Display`, `Inter`, system fallback
- Surface: light mode base (`#FAFAFA`) unless explicitly changed
- Components: large radius (`16px+`), soft shadow, clean whitespace
- L3 panel: translucent material style (`bg-white/70`, blur, subtle border)

Avoid noisy borders, random accent colors, and abrupt visual state jumps.

## 9) UX + Accessibility Requirements

1. Ensure keyboard focus visibility for interactive controls.
2. Preserve readable contrast in light theme.
3. Support responsive behavior at minimum widths: `320`, `768`, `1024`, `1440`.
4. Respect `prefers-reduced-motion` with reduced transition intensity.
5. Keep pointer interactions intentional (`pointer-events-none` only where display-only).

## 10) Performance Requirements

1. Keep wheel listener deduplicated and cleaned up correctly.
2. Avoid unnecessary React re-renders from deeply nested mutable objects.
3. Prefer derived/calculated values over duplicated state.
4. Keep animation on transform/opacity to stay GPU-friendly.
5. Do not introduce expensive synchronous work inside wheel handlers.

## 11) Delivery Checklist

Before considering work complete:

1. `npm run dev` starts cleanly.
2. `npm run build` succeeds.
3. Scroll-driven depth progression works end-to-end (`0 -> 3000`).
4. L1/L2/L3 transitions are continuous, without mount flicker.
5. L3 step mapping and bounds behavior are correct.
6. The app is usable on desktop and mobile viewport sizes.

## 12) Agent Output Expectations

When implementing features:

1. Keep changes modular and scoped by component responsibility.
2. Include all required dependencies in `package.json`.
3. Prefer minimal, production-ready code over placeholder scaffolding.
4. Document any intentional deviation from this contract in the PR/summary.
