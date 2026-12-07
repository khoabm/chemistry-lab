# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with this repository.

## Project

Frontend-only, visualization-first virtual chemistry lab for introductory teaching (React 19 + TypeScript + Vite, plain CSS/SVG, i18next EN/VI, Vitest + React Testing Library). No backend, no persistence. It is deliberately **not** a general chemistry simulator: only registered reactions R1–R8 exist, and "no reaction" is a valid outcome.

`AGENTS.md` (root) and `src/simulation/AGENTS.md` hold the authoritative project rules (shared with Codex); read them before non-trivial work. They are not repeated here.

## Commands

Node >= 24, npm.

```
npm run dev          # vite dev server
npm run typecheck    # tsc on tsconfig.app.json + tsconfig.node.json
npm run lint         # eslint, --max-warnings 0
npm test             # vitest run (jsdom; setup in tests/setup.ts)
npm run build        # typecheck + vite build
npx vitest run src/store/labWorkspace.test.ts          # single file
npx vitest run -t "name of test"                        # single test by name
```

CI (`.github/workflows/ci.yml`) runs: `npm ci`, typecheck, lint, `npm test -- --maxWorkers=2`, build.

Generated test/build/QA output (logs, browser evidence) must go under `.agent-artifacts/` (see global shared rules).

## Architecture

Strict layering: **Presentation → Application state → Simulation → Domain data**; dependencies only point downward.

- `src/simulation/` — pure TS, no React/DOM/i18n/CSS imports. `chemicals/` (catalog, qualitative `ChemicalPortion`s), `reactions/` (mix/heat reactions as data, `types.ts`), `engine/evaluateReaction.ts` (deterministic matching by stable IDs, order-independent), `thermal/` (nominal Thermometer B+ model and `profiles.ts`; pure-water 100°C plateau). Effects are *semantic* (`{type:"gas", intensity}`), never CSS/timing.
- `src/store/` — application state. `labWorkspace.ts` is the single `useReducer` reducer/state (equipment, containers, lamps, droppers, mounts, thermometer attachments, simulation time/thermal epoch). Helper modules own sub-domains: `mounting`, `dropperTransfer`, `thermalLifecycle` (one 6× thermal clock), `thermometerAttachment`/`thermometerRecording`, `waterBoiling`. Add state changes via existing actions; no second clocks or extra stores.
- `src/features/lab/` — presentation. `components/` (LabPage → LabWorkspace, detail panels, dialogs), `hooks/` (pointer/keyboard interaction, heat-reaction and reaction-dynamics/replay timing), `interactions/` (geometry, support/thermometer placement), `renderers/` (SVG visuals; `reactionDynamics.ts`/`reactionPresentation.ts` map semantic effects to visuals and timing). Presentation never decides chemical validity.
- `src/types/` — shared domain types. `src/i18n/locales/{en,vi}` + `src/localization/` — translations; stable IDs and equations are locale-independent. `tests/` holds shared test helpers (mounting, thermal).

Key invariants (details in `docs/CHEMISTRY.md`, `docs/REACTION_DYNAMICS.md`):
- Heating requires a mounted, lit lamp contact; geometric overlap alone is not heating.
- Water boiling is a physical plateau with separate visual effects — not a reaction (no R9, completion, or Replay).
- `ChemicalPortion.quantity` is qualitative; never present it as mL/g/mol.
- Changes to simulation/thermal logic require unit tests; important UI interaction changes require component/integration tests.

## Docs and plans

`docs/` has PRODUCT, ARCHITECTURE, CHEMISTRY, REACTION_DYNAMICS, UI_UX, LOCALIZATION specs. `docs/MILESTONES.md` is product tracking, not a branch-naming rule. Active feature scope lives in `plans/*.md` ExecPlans (format in `.agent/PLANS.md`, required for significant multi-module/simulation work); completed plans are historical.

## Workflow notes

- User communication is in concise Vietnamese; keep code identifiers, commands and errors verbatim.
- Do not commit, push, open PRs, or add dependencies without explicit authorization.
