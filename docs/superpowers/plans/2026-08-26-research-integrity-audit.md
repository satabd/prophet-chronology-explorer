# Research Integrity Audit Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove unauditable precision from source linkage, civil-date labels, and hypothesis scores.

**Architecture:** Keep the calendar conversion engine deterministic, but make provenance and uncertainty explicit at its boundaries. Validate the standalone JSON registers against one another, and represent hypothesis criteria as match/conflict/unknown records whose score is unavailable until documented evidence coverage is sufficient.

**Tech Stack:** TypeScript, React, Vitest, Next.js, JSON research registers

---

### Task 1: Validate the standalone research registers

**Files:**
- Create: `src/lib/research-registers.test.ts`
- Modify: `data/events.json`

- [ ] Add a failing Vitest test that imports `data/events.json` and `data/sources.json`, verifies every event source ID resolves, and rejects `source-fact` status on records with a civil date.
- [ ] Run `npm test -- src/lib/research-registers.test.ts --run` and confirm failure on `uu-early-islam` / `bukhari-arafat-friday`.
- [ ] Replace obsolete IDs with `van-gent` and `bukhari-hajj`; relabel the Farewell Hajj civil date as a calculated reconstruction with strong weekday fit.
- [ ] Rerun the focused test and confirm it passes.

### Task 2: Reject impossible tabular dates

**Files:**
- Modify: `src/engine/calendar/simulator.test.ts`
- Modify: `src/engine/calendar/simulator.ts`
- Modify: `src/components/CalendarLab.tsx`

- [ ] Add failing tests for invalid month/day combinations, including 30 Safar and 30 Dhu al-Hijjah in a non-leap tabular year.
- [ ] Run the focused simulator test and confirm the invalid inputs currently produce dates.
- [ ] Add tabular month-length validation and return a non-precise invalid-input result with a bilingual UI warning path.
- [ ] Rerun the focused test and confirm it passes.

### Task 3: Replace hard-coded hypothesis precision with auditable criteria

**Files:**
- Modify: `src/engine/scoring/evaluate-hypothesis.test.ts`
- Modify: `src/engine/scoring/evaluate-hypothesis.ts`
- Modify: `src/components/ModelsLab.tsx`
- Modify: `src/lib/research.ts`
- Modify: `src/components/Explorer.tsx`
- Modify: `src/components/EvidenceLibrary.tsx`

- [ ] Add failing tests requiring every criterion to expose status, source claim, model output, and justification; require unknown criteria to contribute no positive fit and insufficient evidence coverage to return `score: null`.
- [ ] Run the focused scoring test and confirm the current numeric profiles fail the audit contract.
- [ ] Implement explicit Monday and model-specificity criteria; mark unimplemented age, seasonal, and Hijrah calculations unknown; suppress numeric event scores that have no criterion record.
- [ ] Update English and Arabic UI to show “not yet scored / لم تُحسب بعد” and criterion statuses rather than invented percentages.
- [ ] Rerun scoring and component tests and confirm they pass.

### Task 4: Verify and commit the phase

**Files:**
- Modify: `docs/research-decisions/DEC-002-scoring-model.md`

- [ ] Document the minimum evidence-coverage rule and the prohibition on static profile values.
- [ ] Run `npm test -- --run`, `npm run lint`, and `npm run build`; require zero failures.
- [ ] Inspect `git diff --check` and `git status --short`; exclude incidental `package-lock.json` churn from the commit.
- [ ] Commit the audited changes with `fix: remove unauditable chronology precision`.
